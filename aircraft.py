import numpy as np
import math

from terrain import terrain_height_surface


class FighterJet:
    def __init__(self, x=0.0, y=1500.0, z=0.0, is_player=True):
        self.is_player = is_player

        # Spatial Coordinates (X: Right, Y: Altitude/Up, Z: North/Forward)
        self.pos = np.array([x, y, z], dtype=np.float32)

        # Body Axis Basis Vectors (Right, Up, Forward)
        self.right = np.array([1.0, 0.0, 0.0], dtype=np.float32)
        self.up = np.array([0.0, 1.0, 0.0], dtype=np.float32)
        self.forward = np.array([0.0, 0.0, 1.0], dtype=np.float32)

        # 3x3 Body Orientation Matrix R
        self.R = np.eye(3, dtype=np.float32)

        # Flight-path direction is deliberately separate from nose direction.
        # This lets the aircraft build angle of attack during low-speed 2D-TVC
        # manoeuvres instead of unrealistically forcing velocity to follow the nose.
        self.velocity_dir = self.forward.copy()
        self.angle_of_attack_deg = 0.0
        self.high_alpha_active = False

        # Derived Euler Angles for HUD display
        self.pitch = 0.0
        self.yaw = 0.0
        self.roll = 0.0

        # Angular Velocities (local body rates)
        self.pitch_rate = 0.0
        self.roll_rate = 0.0
        self.yaw_rate = 0.0

        # Dynamics
        self.speed = 350.0
        self.throttle = 60.0
        self.afterburner_command = False
        self.afterburner = False
        self.g_force = 1.0

        # Human G-tolerance and flight-control limiter. Positive G is allowed
        # between roughly +9 and +10 G depending on pilot stamina, while negative
        # G remains limited to about -3 G. Sustained hard manoeuvres can still
        # cause blackout/redout effects.
        self.positive_g_limit = 10.0
        self.negative_g_limit = -3.0
        self.pilot_stamina = 1.0
        self.blackout_level = 0.0
        self.redout_level = 0.0
        self.g_limiter_active = False
        self.control_authority = 1.0
        # VX-27-style two-dimensional thrust-vectoring indication. This fictional system
        # primarily augments pitch, so this simulation does not grant unrealistic
        # sideways vectoring or unlimited post-stall yaw.
        self.thrust_vectoring_active = False
        self.thrust_vectoring_level = 0.0
        # SPACE engages an enhanced manoeuvre schedule. The nozzles remain
        # pitch-only (2D) and the command still passes through the G limiter.
        self.maneuver_mode_command = False
        # True when afterburner and 2D TVC are commanded together.  The combined
        # schedule provides the strongest nose-pointing authority and better energy
        # retention, while the flight-path G limiter still prevents impossible
        # sustained turns.
        self.tvc_boost_active = False
        self.tvc_deflection_deg = 0.0
        self.tvc_target_deg = 0.0

        # Hull integrity and automatic repair system. The player begins repairing
        # only after avoiding all damage for several seconds.
        self.max_health = 100.0
        self.health = self.max_health
        self.health_regen_delay = 8.0       # Seconds without taking damage
        self.health_regen_rate = 5.0        # Hull points restored per second
        self.time_since_damage = 0.0
        self.healing_active = False
        self._previous_health = self.health

        # Incoming-fire protection. Enemy weapons should remain dangerous, but a
        # single missile or a few cannon rounds must not instantly end the mission.
        # Missile protection also prevents several missiles impacting on the same
        # frame from stacking into unavoidable instant death.
        self.missile_damage_cooldown = 0.0
        self.cannon_damage_cooldown = 0.0
        self.last_damage_amount = 0.0
        self.last_damage_type = "NONE"

        # Weaponry. Player loadout follows the requested VX-27 configuration:
        # 2 x SRM-5 for close-range infrared combat and 6 x LRM-15 for BVR.
        self.max_cannon = 500
        self.max_flares = 20
        self.max_srm5 = 2
        self.max_lrm15 = 6 if is_player else 2

        self.cannon_ammo = self.max_cannon
        self.srm5_count = self.max_srm5
        self.lrm15_count = self.max_lrm15
        self.flare_count = self.max_flares

        # Compatibility ammunition used by EnemyAI.
        self.max_missiles = self.max_srm5
        self.missile_count = self.max_missiles

        # Timers / Reload / Warnings
        self.cannon_cooldown = 0.0
        self.srm5_cooldown = 0.0
        self.lrm15_cooldown = 0.0
        self.missile_cooldown = 0.0
        self.flare_cooldown = 0.0

        self.reloading = False
        self.reload_timer = 0.0
        self.reload_duration = 2.0
        self.low_altitude_warning = False
        self.terrain_height = 0.0
        self.radar_altitude = max(0.0, float(self.pos[1]))
        self.time_to_impact = float("inf")
        self.ground_collision = False
        # Tracks why the aircraft was destroyed. This prevents terrain crashes or
        # AI accidents from being credited as player kills.
        self.destroyed_by = "NONE"
        self.last_damage_source = "NONE"
        # Approximate distance from the aircraft reference point to its lowest
        # fuselage/wing point. Collision is checked against this clearance rather
        # than waiting for the aircraft centre to pass below the terrain.
        self.ground_clearance_radius = 3.0

        # High-altitude orientation and recovery aids. At very high altitude the
        # terrain may disappear from view, so the HUD uses these values to show a
        # persistent artificial horizon, vertical speed and a descent cue.
        self.vertical_speed_mps = 0.0
        self.high_altitude_warning = False
        self.combat_altitude_ceiling_m = 9000.0
        self.combat_altitude_target_m = 4500.0
        self.recovery_assist_active = False

    def take_damage(self, amount, damage_type="GENERIC"):
        """Applies balanced incoming damage and returns the actual hull loss.

        Enemy missile damage is capped below one-shot-kill level. A short missile
        impact gate prevents multiple simultaneous hits from deleting the player in
        one frame. Cannon rounds use a separate, shorter gate so sustained accurate
        fire is still dangerous without producing an instant mission failure.
        """
        amount = max(0.0, float(amount))
        damage_type = str(damage_type).upper()

        if self.health <= 0.0 or amount <= 0.0:
            return 0.0

        # Enemy aircraft do not use the player survivability assists.
        if not self.is_player:
            applied = min(amount, self.health)
            self.health -= applied
            self.last_damage_source = damage_type
            return applied

        if damage_type == "LRM15":
            if self.missile_damage_cooldown > 0.0:
                return 0.0
            applied = min(34.0, amount)
            self.missile_damage_cooldown = 0.90
        elif damage_type == "SRM5":
            if self.missile_damage_cooldown > 0.0:
                return 0.0
            applied = min(29.0, amount)
            self.missile_damage_cooldown = 0.75
        elif damage_type == "CANNON":
            if self.cannon_damage_cooldown > 0.0:
                return 0.0
            applied = min(3.5, amount)
            self.cannon_damage_cooldown = 0.055
        else:
            applied = min(25.0, amount)

        applied = min(applied, self.health)
        self.health -= applied
        self.last_damage_amount = applied
        self.last_damage_type = damage_type
        self.time_since_damage = 0.0
        self.healing_active = False
        return applied

    def update_health_regeneration(self, dt):
        """Regenerates player hull after a delay without taking damage."""
        if not self.is_player or self.health <= 0.0:
            self.healing_active = False
            self._previous_health = self.health
            return

        # Any drop in hull integrity immediately resets the repair countdown.
        if self.health < self._previous_health - 1e-4:
            self.time_since_damage = 0.0
            self.healing_active = False
        elif self.health < self.max_health:
            self.time_since_damage += dt
            if self.time_since_damage + 1e-6 >= self.health_regen_delay:
                self.healing_active = True
                self.health = min(
                    self.max_health,
                    self.health + self.health_regen_rate * dt
                )
            else:
                self.healing_active = False
        else:
            self.health = self.max_health
            self.time_since_damage = 0.0
            self.healing_active = False

        self._previous_health = self.health

    @property
    def repair_countdown(self):
        """Seconds remaining before automatic repair begins."""
        if self.health <= 0.0 or self.health >= self.max_health:
            return 0.0
        return max(0.0, self.health_regen_delay - self.time_since_damage)

    def set_afterburner(self, active):
        """Commands the afterburner. It is separate from ordinary throttle."""
        self.afterburner_command = bool(active)

    def set_maneuver_mode(self, active):
        """Engages the enhanced 2D thrust-vectoring control schedule."""
        self.maneuver_mode_command = bool(active)

    def set_orientation_towards(self, direction):
        """Sets a stable aircraft orientation toward a world-space direction."""
        direction = np.asarray(direction, dtype=np.float32)
        norm = float(np.linalg.norm(direction))
        if norm < 1e-6:
            return

        self.forward = direction / norm
        self.velocity_dir = self.forward.copy()
        self.angle_of_attack_deg = 0.0
        self.high_alpha_active = False
        world_up = np.array([0.0, 1.0, 0.0], dtype=np.float32)
        right = np.cross(world_up, self.forward)
        if np.linalg.norm(right) < 1e-5:
            right = np.array([1.0, 0.0, 0.0], dtype=np.float32)
        self.right = right / max(1e-6, np.linalg.norm(right))
        self.up = np.cross(self.forward, self.right)
        self.up /= max(1e-6, np.linalg.norm(self.up))
        self._rebuild_orientation()

    def apply_controls(self, pitch_input, roll_input, yaw_input, throttle_input, dt):
        """Applies smooth controls, a 9-10 G flight-path limiter and high-alpha 2D TVC."""
        # The fictional VX-27 flight model uses thrust vectoring most strongly for
        # low-speed/high-angle-of-attack nose pointing. The normal control schedule
        # remains stable, while holding SPACE enables a much more obvious but
        # energy-costly post-stall pitch schedule.
        pitch_sens = 0.70
        roll_sens = 1.72
        yaw_sens = 0.32

        speed_knots = max(100.0, float(self.speed))
        speed_mps = max(55.0, speed_knots * 0.514444)

        # Fresh pilot: approximately +10 G momentary. Fatigued pilot: about +9.2 G.
        effective_positive_limit = 9.2 + 0.8 * self.pilot_stamina
        conventional_nose_up_rate = max(
            0.035,
            (effective_positive_limit - 1.0) * 9.81 / speed_mps
        )
        conventional_nose_down_rate = max(
            0.025,
            (1.0 - self.negative_g_limit) * 9.81 / speed_mps
        )

        fatigue_authority = 0.38 + 0.62 * self.pilot_stamina
        blackout_penalty = 1.0 - 0.78 * self.blackout_level
        redout_penalty = 1.0 - 0.62 * self.redout_level
        self.control_authority = max(
            0.18,
            fatigue_authority * blackout_penalty * redout_penalty
        )

        # 2D nozzles are strongest at low/medium speed and high engine power.
        # Holding SPACE and X together engages the maximum-authority schedule.  The
        # boost remains useful at a somewhat higher speed than ordinary TVC so the
        # difference is immediately noticeable during combat manoeuvres.
        low_speed_factor = float(np.clip((900.0 - speed_knots) / 720.0, 0.0, 1.0))
        boost_speed_factor = float(np.clip((1120.0 - speed_knots) / 900.0, 0.0, 1.0))
        engine_factor = 0.25 + 0.75 * (self.throttle / 100.0)
        if self.afterburner_command:
            engine_factor = min(1.28, engine_factor + 0.30)

        self.tvc_boost_active = bool(
            self.maneuver_mode_command and self.afterburner_command
        )
        manoeuvre_factor = (
            low_speed_factor * engine_factor
            if self.maneuver_mode_command else 0.0
        )
        boost_factor = (
            boost_speed_factor * engine_factor
            if self.tvc_boost_active else 0.0
        )
        normal_tvc = low_speed_factor * engine_factor * 0.62
        self.thrust_vectoring_level = float(np.clip(
            normal_tvc + manoeuvre_factor * 1.10 + boost_factor * 0.58,
            0.0,
            1.65
        ))

        if self.tvc_boost_active:
            max_nozzle_angle = 32.0
        elif self.maneuver_mode_command:
            max_nozzle_angle = 26.0
        else:
            max_nozzle_angle = 12.0
        nozzle_authority = max(0.30, low_speed_factor)
        if self.tvc_boost_active:
            # Keep a clearly visible/useful nozzle command even after afterburner
            # has accelerated the aircraft out of the ordinary low-speed region.
            nozzle_authority = max(0.55, boost_speed_factor)
        self.tvc_target_deg = float(np.clip(
            -pitch_input * max_nozzle_angle * nozzle_authority,
            -max_nozzle_angle,
            max_nozzle_angle
        ))
        if self.tvc_boost_active:
            nozzle_response = 19.0
        elif self.maneuver_mode_command:
            nozzle_response = 14.5
        else:
            nozzle_response = 6.5
        self.tvc_deflection_deg += (
            self.tvc_target_deg - self.tvc_deflection_deg
        ) * min(1.0, nozzle_response * dt)
        self.thrust_vectoring_active = (
            abs(self.tvc_deflection_deg) > 1.0 and self.thrust_vectoring_level > 0.10
        )

        # In normal flight, body pitch follows the conventional G-limited rate.
        # SPACE allows the nose to rotate faster than the flight path at low speed,
        # creating high alpha without claiming that the pilot is sustaining >10 G.
        pitch_gain = 1.0 + 0.62 * normal_tvc
        if self.maneuver_mode_command:
            pitch_gain += 1.85 * manoeuvre_factor
        if self.tvc_boost_active:
            pitch_gain += 1.15 * boost_factor

        unrestricted_pitch = (
            pitch_input * pitch_sens * pitch_gain * self.control_authority
        )

        # High-alpha protection: as AOA approaches the useful post-stall limit,
        # additional nose-up command is progressively softened. This preserves a
        # dramatic pitch response without allowing endless back-flips.
        if self.maneuver_mode_command and pitch_input < 0.0:
            alpha_margin = float(np.clip(
                (64.0 - self.angle_of_attack_deg) / 24.0,
                0.06,
                1.0
            ))
            unrestricted_pitch *= alpha_margin

        nose_up_cap = conventional_nose_up_rate
        nose_down_cap = conventional_nose_down_rate
        if self.maneuver_mode_command and (low_speed_factor > 0.05 or self.tvc_boost_active):
            post_stall_up_cap = math.radians(
                34.0 + 72.0 * low_speed_factor * min(1.08, engine_factor)
            )
            post_stall_down_cap = math.radians(
                27.0 + 42.0 * low_speed_factor * min(1.08, engine_factor)
            )
            if self.tvc_boost_active:
                post_stall_up_cap += math.radians(34.0 * boost_factor + 8.0)
                post_stall_down_cap += math.radians(17.0 * boost_factor + 4.0)
            nose_up_cap = max(nose_up_cap, post_stall_up_cap)
            nose_down_cap = max(nose_down_cap, post_stall_down_cap)

        target_pitch_rate = float(np.clip(
            unrestricted_pitch,
            -nose_up_cap,
            nose_down_cap
        ))
        self.g_limiter_active = (
            abs(target_pitch_rate - unrestricted_pitch) > 1e-4
            and not (self.maneuver_mode_command and (low_speed_factor > 0.05 or self.tvc_boost_active))
        )

        roll_speed_factor = max(0.46, 1.0 / (1.0 + speed_knots / 1350.0))
        yaw_speed_factor = max(0.30, 1.0 / (1.0 + speed_knots / 850.0))
        manoeuvre_roll_gain = 1.0 + 0.38 * manoeuvre_factor
        if self.tvc_boost_active:
            manoeuvre_roll_gain += 0.18 * boost_factor
        target_roll_rate = (
            roll_input * roll_sens * roll_speed_factor * self.control_authority
            * manoeuvre_roll_gain
        )
        target_yaw_rate = (
            yaw_input * yaw_sens * yaw_speed_factor * self.control_authority
        )

        pitch_response = 5.9 + 2.5 * normal_tvc
        if self.maneuver_mode_command:
            pitch_response += 9.5 * manoeuvre_factor
        if self.tvc_boost_active:
            pitch_response += 6.0 * boost_factor
        roll_response = 6.7 + 2.8 * manoeuvre_factor
        if self.tvc_boost_active:
            roll_response += 1.8 * boost_factor

        self.pitch_rate += (
            target_pitch_rate - self.pitch_rate
        ) * min(1.0, pitch_response * dt)
        self.roll_rate += (
            target_roll_rate - self.roll_rate
        ) * min(1.0, roll_response * dt)
        self.yaw_rate += (
            target_yaw_rate - self.yaw_rate
        ) * min(1.0, 4.0 * dt)

        self.pitch_rate = float(np.clip(
            self.pitch_rate,
            -nose_up_cap,
            nose_down_cap
        ))

        d_pitch = self.pitch_rate * dt
        d_roll = self.roll_rate * dt
        d_yaw = self.yaw_rate * dt

        if abs(d_pitch) > 1e-6:
            R_p = self._axis_angle_rotation(self.right, d_pitch)
            self.forward = R_p @ self.forward
            self.up = R_p @ self.up

        if abs(d_roll) > 1e-6:
            R_r = self._axis_angle_rotation(self.forward, d_roll)
            self.right = R_r @ self.right
            self.up = R_r @ self.up

        if abs(d_yaw) > 1e-6:
            R_y = self._axis_angle_rotation(self.up, d_yaw)
            self.forward = R_y @ self.forward
            self.right = R_y @ self.right

        self.forward /= max(1e-6, np.linalg.norm(self.forward))
        self.right = np.cross(self.up, self.forward)
        self.right /= max(1e-6, np.linalg.norm(self.right))
        self.up = np.cross(self.forward, self.right)
        self.up /= max(1e-6, np.linalg.norm(self.up))
        self._rebuild_orientation()

        if throttle_input != 0:
            self.throttle += throttle_input * 28.0 * dt
            self.throttle = max(0.0, min(100.0, self.throttle))

    def _rebuild_orientation(self):
        self.R = np.column_stack((self.right, self.up, self.forward))
        self.pitch = math.asin(max(-1.0, min(1.0, float(self.forward[1]))))
        self.yaw = math.atan2(float(self.forward[0]), float(self.forward[2]))
        self.roll = math.atan2(-float(self.right[1]), float(self.up[1]))

    def _axis_angle_rotation(self, axis, angle):
        """Rodrigues' rotation formula for arbitrary axis rotation."""
        axis = axis / max(1e-6, np.linalg.norm(axis))
        c = math.cos(angle)
        s = math.sin(angle)
        ux, uy, uz = axis[0], axis[1], axis[2]
        return np.array([
            [c + ux * ux * (1 - c), ux * uy * (1 - c) - uz * s, ux * uz * (1 - c) + uy * s],
            [uy * ux * (1 - c) + uz * s, c + uy * uy * (1 - c), uy * uz * (1 - c) - ux * s],
            [uz * ux * (1 - c) - uy * s, uz * uy * (1 - c) + ux * s, c + uz * uz * (1 - c)]
        ], dtype=np.float32)

    def _rotate_vector_towards(self, current, target, max_angle):
        """Rotates a unit vector toward another by no more than max_angle radians."""
        current = np.asarray(current, dtype=np.float32)
        target = np.asarray(target, dtype=np.float32)
        current /= max(1e-6, np.linalg.norm(current))
        target /= max(1e-6, np.linalg.norm(target))
        dot = float(np.clip(np.dot(current, target), -1.0, 1.0))
        angle = math.acos(dot)
        if angle < 1e-7 or max_angle <= 0.0:
            return current.copy()
        if max_angle >= angle:
            return target.copy()
        axis = np.cross(current, target)
        axis_norm = float(np.linalg.norm(axis))
        if axis_norm < 1e-7:
            return current.copy()
        axis /= axis_norm
        return self._axis_angle_rotation(axis, max_angle) @ current

    def start_reload(self):
        """Triggers weapon reloading sequence."""
        if not self.reloading:
            self.reloading = True
            self.reload_timer = self.reload_duration
            return True
        return False

    def update_physics(self, dt, renderer_3d):
        """Simulates thrust, drag, high-alpha flight-path lag and pilot G tolerance."""
        if self.cannon_cooldown > 0:
            self.cannon_cooldown -= dt
        if self.srm5_cooldown > 0:
            self.srm5_cooldown -= dt
        if self.lrm15_cooldown > 0:
            self.lrm15_cooldown -= dt
        if self.missile_cooldown > 0:
            self.missile_cooldown -= dt
        if self.flare_cooldown > 0:
            self.flare_cooldown -= dt
        if self.missile_damage_cooldown > 0:
            self.missile_damage_cooldown = max(0.0, self.missile_damage_cooldown - dt)
        if self.cannon_damage_cooldown > 0:
            self.cannon_damage_cooldown = max(0.0, self.cannon_damage_cooldown - dt)

        if self.reloading:
            self.reload_timer -= dt
            if self.reload_timer <= 0:
                self.reloading = False
                self.cannon_ammo = self.max_cannon
                self.srm5_count = self.max_srm5
                self.lrm15_count = self.max_lrm15
                self.missile_count = self.max_missiles
                self.flare_count = self.max_flares

        self.afterburner = self.afterburner_command and self.health > 0.0
        if self.afterburner:
            self.throttle = max(self.throttle, 95.0)

        dry_max_thrust = 1250.0
        afterburner_max_thrust = 3300.0
        max_thrust = afterburner_max_thrust if self.afterburner else dry_max_thrust
        thrust_force = (self.throttle / 100.0) * max_thrust

        drag_coeff = 0.0024
        drag_force = drag_coeff * (self.speed ** 2)
        acceleration = (thrust_force - drag_force) * 0.18
        if self.afterburner:
            acceleration += 48.0
            # Deflecting the exhaust while in maximum TVC mode still produces a
            # useful forward component.  This small augmentation helps the aircraft
            # retain energy through aggressive post-stall manoeuvres.
            if self.maneuver_mode_command:
                acceleration += 22.0 * max(0.25, math.cos(math.radians(self.tvc_deflection_deg)))

        self.speed += acceleration * dt
        max_speed = 1500.0 if self.afterburner else 920.0
        self.speed = max(100.0, min(max_speed, self.speed))

        # Flight path can lag behind the body axis. During SPACE high-alpha mode,
        # the nose can point rapidly while actual trajectory curvature stays within
        # the pilot's 9-10 G envelope. This is the key visible difference from the
        # previous version, where velocity was forced to follow the nose instantly.
        if not hasattr(self, "velocity_dir"):
            self.velocity_dir = self.forward.copy()
        old_velocity_dir = np.asarray(self.velocity_dir, dtype=np.float32)
        old_velocity_dir /= max(1e-6, np.linalg.norm(old_velocity_dir))

        speed_knots = max(100.0, float(self.speed))
        speed_mps = max(1.0, speed_knots * 0.514444)
        effective_positive_limit = 9.2 + 0.8 * self.pilot_stamina
        positive_path_rate = max(
            0.03, (effective_positive_limit - 1.0) * 9.81 / speed_mps
        )
        negative_path_rate = max(
            0.025, (1.0 - self.negative_g_limit) * 9.81 / speed_mps
        )

        dot = float(np.clip(np.dot(old_velocity_dir, self.forward), -1.0, 1.0))
        aoa_rad_before = math.acos(dot)
        low_speed_factor = float(np.clip((900.0 - speed_knots) / 720.0, 0.0, 1.0))
        boost_speed_factor = float(np.clip((1120.0 - speed_knots) / 900.0, 0.0, 1.0))

        # Determine whether the desired path bend is primarily positive or negative G.
        path_error = self.forward - old_velocity_dir
        toward_body_up = float(np.dot(path_error, self.up))
        g_path_limit = positive_path_rate if toward_body_up >= 0.0 else negative_path_rate

        if self.maneuver_mode_command and low_speed_factor > 0.05:
            # Slow path alignment lets alpha build.  With afterburner and TVC
            # together, the path receives extra pitch authority and the useful
            # post-stall envelope expands without bypassing the 9-10 G limiter.
            desired_path_rate = aoa_rad_before * (0.50 + 0.42 * (1.0 - low_speed_factor))
            max_alpha_deg = 72.0 if self.tvc_boost_active else 66.0
            max_alpha = math.radians(max_alpha_deg)
            if self.tvc_boost_active:
                desired_path_rate += math.radians(7.0) * boost_speed_factor
            if aoa_rad_before > max_alpha:
                desired_path_rate += (aoa_rad_before - max_alpha) * 4.8
        else:
            # Conventional flight keeps the velocity vector closely aligned with
            # the nose while still respecting available normal acceleration.
            desired_path_rate = aoa_rad_before * 4.2

        # Maximum TVC uses available lift and vectored thrust more efficiently,
        # but remains hard-clamped by the pilot/airframe G envelope.
        if self.tvc_boost_active:
            desired_path_rate *= 1.18
        path_turn_rate = min(g_path_limit, max(0.0, desired_path_rate))
        max_path_angle = path_turn_rate * dt
        self.velocity_dir = self._rotate_vector_towards(
            old_velocity_dir, self.forward, max_path_angle
        )
        self.velocity_dir /= max(1e-6, np.linalg.norm(self.velocity_dir))

        new_dot = float(np.clip(np.dot(self.velocity_dir, self.forward), -1.0, 1.0))
        aoa_rad = math.acos(new_dot)
        self.angle_of_attack_deg = math.degrees(aoa_rad)
        self.high_alpha_active = (
            self.maneuver_mode_command
            and low_speed_factor > 0.08
            and self.angle_of_attack_deg >= 12.0
        )

        # G is calculated from the flight-path change, not simply nose rotation.
        # This permits high-alpha nose pointing at low speed without fake 20-30 G.
        direction_accel = (self.velocity_dir - old_velocity_dir) * (speed_mps / max(dt, 1e-5))
        normal_accel = float(np.dot(direction_accel, self.up))
        self.g_force = 1.0 + normal_accel / 9.81
        self.g_force = max(self.negative_g_limit, min(self.positive_g_limit, self.g_force))

        if self.g_force > 5.5:
            drain = ((self.g_force - 5.5) / 4.5) * 0.20
            self.pilot_stamina -= drain * dt
        elif self.g_force < -1.5:
            drain = ((abs(self.g_force) - 1.5) / 1.5) * 0.28
            self.pilot_stamina -= drain * dt
        elif -0.5 <= self.g_force <= 4.0:
            self.pilot_stamina += 0.13 * dt
        self.pilot_stamina = max(0.0, min(1.0, self.pilot_stamina))

        if self.g_force > 8.2:
            self.blackout_level += (self.g_force - 8.2) * 0.24 * dt
        elif self.pilot_stamina < 0.18 and self.g_force > 5.0:
            self.blackout_level += 0.22 * dt
        else:
            self.blackout_level -= 0.34 * dt

        if self.g_force < -2.0:
            self.redout_level += (-self.g_force - 2.0) * 0.42 * dt
        else:
            self.redout_level -= 0.48 * dt

        self.blackout_level = max(0.0, min(1.0, self.blackout_level))
        self.redout_level = max(0.0, min(1.0, self.redout_level))

        # High-G and high-alpha manoeuvres consume substantial energy. SPACE is
        # therefore powerful for nose pointing but is not a free sustained turn.
        induced_drag = max(0.0, abs(self.g_force) - 1.0) * 3.8
        aoa_drag = (math.sin(aoa_rad) ** 2) * (100.0 + 0.080 * speed_knots)
        if not self.maneuver_mode_command:
            aoa_drag *= 0.55
        elif self.tvc_boost_active:
            # Afterburner partly offsets the energy loss caused by high-alpha TVC.
            # A strong penalty remains, so the manoeuvre is powerful but not free.
            aoa_drag *= 0.74
        self.speed = max(100.0, self.speed - (induced_drag + aoa_drag) * dt)

        gravity = 9.81 * 30.0
        climb_angle = float(self.velocity_dir[1])
        self.speed -= climb_angle * gravity * dt * 0.05

        velocity = self.velocity_dir * self.speed
        previous_pos = self.pos.copy()
        proposed_pos = previous_pos + velocity * dt

        # Swept collision prevents a fast aircraft from skipping through a hill
        # between frames. The physical surface is sampled from the same bilinear
        # terrain model used by the renderer.
        travel_distance = float(np.linalg.norm(proposed_pos - previous_pos))
        sample_count = max(2, min(12, int(math.ceil(travel_distance / 12.0)) + 1))
        collision_point = None
        collision_ground = None
        for sample_index in range(1, sample_count + 1):
            fraction = sample_index / sample_count
            sample_pos = previous_pos + (proposed_pos - previous_pos) * fraction
            ground_y = terrain_height_surface(sample_pos[0], sample_pos[2])
            if sample_pos[1] <= ground_y + self.ground_clearance_radius:
                collision_point = sample_pos
                collision_ground = ground_y
                break

        self.ground_collision = collision_point is not None
        if self.ground_collision:
            if self.is_player:
                # Player terrain contact remains a destructive crash.
                self.pos = collision_point
                self.pos[1] = collision_ground + self.ground_clearance_radius
                self.terrain_height = float(collision_ground)
                self.radar_altitude = 0.0
                self.time_to_impact = 0.0
                self.low_altitude_warning = True
                self.vertical_speed_mps = 0.0
                self.high_altitude_warning = False
                self.destroyed_by = "TERRAIN"
                self.last_damage_source = "TERRAIN"
                self.health = 0.0
                self.speed = 0.0
                return

            # AI safeguard: an occasional steering or frame-step error must not
            # make an enemy disappear by crashing into terrain. Recover it just
            # above the surface and force an immediate climbing flight path. The
            # predictive EnemyAI terrain avoidance should normally prevent this;
            # this is a final safety net rather than routine behaviour.
            safe_ground = float(collision_ground)
            recovery_clearance = 220.0
            self.pos = collision_point.copy()
            self.pos[1] = safe_ground + self.ground_clearance_radius + recovery_clearance
            self.terrain_height = safe_ground
            self.radar_altitude = recovery_clearance
            self.time_to_impact = float("inf")
            self.low_altitude_warning = False
            self.vertical_speed_mps = max(70.0, float(self.vertical_speed_mps))
            self.high_altitude_warning = False
            self.destroyed_by = "NONE"
            self.last_damage_source = "NONE"
            self.ground_collision = False

            climb_direction = (
                np.asarray(self.forward, dtype=np.float32) * 0.58
                + np.array([0.0, 1.0, 0.0], dtype=np.float32) * 0.82
            )
            climb_direction /= max(1e-6, float(np.linalg.norm(climb_direction)))
            self.set_orientation_towards(climb_direction)
            self.velocity_dir = climb_direction.copy()
            self.speed = max(380.0, min(620.0, float(self.speed)))
            self.throttle = max(92.0, float(self.throttle))
            self.set_afterburner(True)
            return

        self.pos = proposed_pos
        self.terrain_height = terrain_height_surface(self.pos[0], self.pos[2])
        self.radar_altitude = max(
            0.0,
            float(self.pos[1] - self.terrain_height - self.ground_clearance_radius),
        )

        vertical_speed = float(self.velocity_dir[1] * self.speed)
        self.vertical_speed_mps = vertical_speed
        self.high_altitude_warning = bool(
            self.is_player and self.pos[1] > self.combat_altitude_ceiling_m
        )
        if vertical_speed < -0.1:
            self.time_to_impact = self.radar_altitude / max(0.1, -vertical_speed)
        else:
            self.time_to_impact = float("inf")

        # Terrain-following look-ahead catches a rising ridge even when the ground
        # immediately below the aircraft is still far away.
        lookahead_seconds = 3.0
        future_pos = self.pos + velocity * lookahead_seconds
        future_ground = terrain_height_surface(future_pos[0], future_pos[2])
        future_clearance = float(
            future_pos[1] - future_ground - self.ground_clearance_radius
        )

        self.low_altitude_warning = (
            (self.radar_altitude < 350.0 and vertical_speed < 20.0)
            or self.time_to_impact < 12.0
            or future_clearance < 220.0
        )

