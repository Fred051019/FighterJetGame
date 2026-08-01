import numpy as np
import math
import random

from terrain import terrain_height_surface

class Particle:
    """Smoke, explosion, flare or trail particle."""
    def __init__(self, pos, vel, life=1.0, size=5.0, color=(255, 200, 100), fade=True):
        self.pos = np.array(pos, dtype=np.float32)
        self.vel = np.array(vel, dtype=np.float32)
        self.life = life
        self.max_life = life
        self.size = size
        self.color = color
        self.fade = fade

    def update(self, dt):
        self.pos += self.vel * dt
        self.life -= dt
        return self.life > 0.0

class CannonBullet:
    """20mm rotary Cannon Tracer Bullet."""
    def __init__(self, pos, forward_dir, muzzle_speed=1200.0, owner_is_player=True):
        self.pos = np.array(pos, dtype=np.float32)
        self.vel = forward_dir * muzzle_speed
        self.life = 2.5  # Seconds before despawn
        self.damage = 18.0
        self.owner_is_player = owner_is_player

    def update(self, dt):
        self.pos += self.vel * dt
        self.life -= dt
        return self.life > 0.0

class Flare:
    """Countermeasure Flare Decoy."""
    def __init__(self, pos, parent_vel):
        self.pos = np.array(pos, dtype=np.float32)
        # Eject backwards and downward with random spread
        eject = np.array([
            random.uniform(-30, 30),
            random.uniform(-40, -10),
            random.uniform(-60, -20)
        ], dtype=np.float32)
        self.vel = parent_vel + eject
        self.life = 4.0
        self.heat_signature = 1.5  # Stronger heat than jet engine

    def update(self, dt, particle_sys):
        self.pos += self.vel * dt
        self.vel[1] -= 9.8 * dt  # Gravity fall
        self.life -= dt

        # Emit burning sparks
        if random.random() < 0.6:
            spark_vel = self.vel * 0.2 + np.random.uniform(-15, 15, 3)
            particle_sys.append(Particle(
                self.pos, spark_vel, life=0.3, size=random.uniform(4, 8),
                color=(255, 220, 150)
            ))
        return self.life > 0.0

class Missile:
    """Guided air-to-air missile supporting SRM-5 and LRM-15 profiles."""

    def __init__(self, pos, forward_dir, target, launcher_is_player=True, missile_type="SRM5"):
        self.pos = np.array(pos, dtype=np.float32)
        self.forward = np.array(forward_dir, dtype=np.float32)
        self.forward /= max(1e-6, np.linalg.norm(self.forward))
        self.target = target
        self.launcher_is_player = launcher_is_player
        self.missile_type = str(missile_type).upper().replace('-', '')
        self.hit_target = None
        self.age = 0.0
        self.smoke_timer = 0.0
        self.decoy_target = None
        self.decoy_check_timer = 0.0
        self.distance_travelled = 0.0

        if self.missile_type == "LRM15":
            # Active-radar BVR missile: longer endurance, higher speed and no flare response.
            self.speed = 950.0
            self.max_speed = 2500.0
            self.acceleration = 900.0
            self.life = 34.0
            self.motor_time = 11.0
            self.damage = 100.0
            self.proximity_fuse = 34.0
            self.turn_gain = 3.8
            self.flare_susceptible = False
            self.smoke_interval = 0.10
            self.max_range = 15000.0
        else:
            # SRM-5: highly agile, all-aspect infrared dogfight missile.
            self.missile_type = "SRM5"
            self.speed = 720.0
            self.max_speed = 1900.0
            self.acceleration = 760.0
            self.life = 12.0
            self.motor_time = 6.5
            self.damage = 90.0
            self.proximity_fuse = 24.0
            self.turn_gain = 6.2
            self.flare_susceptible = True
            self.smoke_interval = 0.065
            self.max_range = 5000.0

    def update(self, dt, flares, particle_sys):
        self.life -= dt
        self.age += dt
        if self.life <= 0.0:
            return False, False

        active_target = self.target if (
            self.target is not None
            and hasattr(self.target, 'health')
            and self.target.health > 0
        ) else None

        # SRM-5 can be seduced by a flare. LRM-15 uses active radar and ignores flares.
        if self.flare_susceptible:
            self.decoy_check_timer -= dt
            if self.decoy_target is not None and getattr(self.decoy_target, 'life', 0.0) <= 0.0:
                self.decoy_target = None
            if self.decoy_target is None and self.decoy_check_timer <= 0.0:
                self.decoy_check_timer = 0.16
                candidates = []
                for flare in flares:
                    rel = flare.pos - self.pos
                    dist = float(np.linalg.norm(rel))
                    if 1.0 < dist < 520.0:
                        direction = rel / dist
                        if float(np.dot(self.forward, direction)) > 0.15:
                            candidates.append((dist, flare))
                if candidates and random.random() < 0.52:
                    self.decoy_target = min(candidates, key=lambda item: item[0])[1]
            if self.decoy_target is not None:
                active_target = self.decoy_target

        if active_target is not None:
            target_pos = np.array(active_target.pos, dtype=np.float32)
            rel = target_pos - self.pos
            dist = float(np.linalg.norm(rel))

            if dist < self.proximity_fuse:
                if active_target is self.target:
                    self.hit_target = self.target
                return False, True

            if dist > 0.1:
                # LRM-15 predicts target motion and lofts during the long mid-course phase.
                if self.missile_type == "LRM15" and hasattr(active_target, 'forward'):
                    target_velocity = active_target.forward * float(getattr(active_target, 'speed', 0.0))
                    time_to_go = min(9.0, dist / max(900.0, self.speed))
                    target_pos = target_pos + target_velocity * time_to_go * 0.62
                    if dist > 12000.0:
                        target_pos[1] += min(2300.0, (dist - 9000.0) * 0.075)

                desired = target_pos - self.pos
                desired_norm = float(np.linalg.norm(desired))
                if desired_norm > 0.1:
                    desired /= desired_norm
                    blend = min(1.0, self.turn_gain * dt)
                    self.forward += (desired - self.forward) * blend
                    self.forward /= max(1e-6, np.linalg.norm(self.forward))

        if self.age < self.motor_time:
            self.speed = min(self.max_speed, self.speed + self.acceleration * dt)
        else:
            # Mild post-burn drag keeps missiles finite without abrupt slowing.
            self.speed = max(650.0, self.speed - 18.0 * dt)

        remaining_range = max(0.0, self.max_range - self.distance_travelled)
        step_distance = min(self.speed * dt, remaining_range)
        self.pos += self.forward * step_distance
        self.distance_travelled += step_distance
        if self.distance_travelled >= self.max_range - 1e-3:
            return False, False

        # Smoke is rate-limited to avoid the long-range LRM-15 causing FPS degradation.
        self.smoke_timer -= dt
        if self.age < self.motor_time and self.smoke_timer <= 0.0:
            self.smoke_timer = self.smoke_interval
            smoke_color = (205, 210, 220) if self.missile_type == "LRM15" else (225, 225, 230)
            particle_sys.append(Particle(
                self.pos - self.forward * 4.0,
                -self.forward * 45.0 + np.random.uniform(-4, 4, 3),
                life=0.8, size=5.0, color=smoke_color
            ))

        return True, False

class EnemyAI:
    """Energy-aware enemy fighter AI for less artificial dogfights.

    The aircraft no longer points at the player every frame. It performs attack
    passes, overshoots, extension manoeuvres, defensive breaks and repositioning.
    """

    def __init__(self, jet):
        self.jet = jet
        self.state = "PATROL"
        self.state_timer = 0.0
        self.patrol_timer = 0.0
        self.target_waypoint = np.array([0.0, 1500.0, 0.0], dtype=np.float32)

        # Radar / weapon lock state exported to main.py and HUD.
        self.missile_lock_timer = 0.0
        self.radar_lock_timer = 0.0
        self.ir_lock_timer = 0.0
        self.bvr_launch_delay = random.uniform(2.5, 8.0)
        self.is_locking_player = False
        self.has_player_lock = False
        self.lock_hold_timer = 0.0

        # Detection and track memory. Enemy radar/datalink can acquire the player
        # well before visual range, but the AI still uses delayed/noisy position
        # updates so it does not become an omniscient perfect tracker.
        self.sensor_range_m = 60000.0
        self.all_aspect_range_m = 38000.0
        self.track_memory_duration = 14.0
        self.track_memory_timer = 0.0
        self.player_detected = False
        self.jet.tracking_player = False

        # Dogfight behaviour memory.
        self.attack_pass_timer = 0.0
        self.reaction_timer = 0.0
        self.last_known_player_pos = None
        self.last_distance = None
        self.manoeuvre_side = random.choice([-1.0, 1.0])
        self.speed_bias = random.uniform(-80.0, 90.0)
        self.speed_bias_timer = random.uniform(2.0, 5.0)
        self.extend_direction = None

        # Tactical-volume management. An aircraft that keeps opening the range or
        # flies outside the battle area is ordered back by mission control instead
        # of patrolling around its own distant position forever.
        self.combat_leash_m = 32000.0
        self.rejoin_release_m = 17000.0
        self.hard_recovery_m = 65000.0
        self.opening_range_timer = 0.0
        self.rejoin_timer = 0.0

        # Set whenever terrain look-ahead overrides the current manoeuvre. The
        # override is applied in every AI state, including BREAK and EVADE.
        self.terrain_escape_active = False

    def update(self, player_jet, missiles, dt, renderer_3d, audio_mgr):
        if self.jet.health <= 0:
            return None, None

        self.is_locking_player = False
        self.has_player_lock = False
        if self.lock_hold_timer > 0.0:
            self.lock_hold_timer -= dt
            self.has_player_lock = True

        self.state_timer = max(0.0, self.state_timer - dt)
        self.speed_bias_timer -= dt
        self.bvr_launch_delay = max(0.0, self.bvr_launch_delay - dt)
        if self.speed_bias_timer <= 0.0:
            self.speed_bias_timer = random.uniform(3.0, 6.0)
            self.speed_bias = random.uniform(-110.0, 110.0)

        vec_to_player = player_jet.pos - self.jet.pos
        dist_to_player = float(np.linalg.norm(vec_to_player))
        direct_dir = vec_to_player / max(1.0, dist_to_player)
        player_in_front = float(np.dot(self.jet.forward, direct_dir))

        if self.last_distance is None:
            closure_rate = 0.0
        else:
            closure_rate = (self.last_distance - dist_to_player) / max(dt, 1e-4)
        self.last_distance = dist_to_player

        # Detect an aircraft that is unintentionally extending away from the fight.
        # Negative closure means the distance is increasing. The timer prevents a
        # brief defensive turn from immediately cancelling a legitimate manoeuvre.
        if dist_to_player > 18000.0 and closure_rate < -55.0:
            self.opening_range_timer += dt
        else:
            self.opening_range_timer = max(0.0, self.opening_range_timer - 1.5 * dt)

        # Radar sees all aspects inside 38 km and a broad forward sector out to
        # 60 km. Afterburner is detectable throughout the 60 km tactical volume.
        # Once acquired, the track is retained briefly even if geometry is
        # lost. This makes enemies actively detect, intercept and chase the player.
        afterburner_contact = bool(
            getattr(player_jet, "afterburner", False)
            and dist_to_player <= self.sensor_range_m
        )
        radar_contact = (
            dist_to_player <= self.all_aspect_range_m
            or afterburner_contact
            or (
                dist_to_player <= self.sensor_range_m
                and player_in_front > -0.45
            )
        )
        if radar_contact:
            self.track_memory_timer = self.track_memory_duration
            self.player_detected = True
        else:
            self.track_memory_timer = max(0.0, self.track_memory_timer - dt)
            self.player_detected = self.track_memory_timer > 0.0
        self.jet.tracking_player = self.player_detected

        # Limited sensor/reaction update: the AI does not know the player's exact
        # future position every frame, which prevents perfect tail-chasing. Position
        # updates stop when the track is lost, so the jet searches the last contact.
        self.reaction_timer -= dt
        if self.player_detected and (
            self.last_known_player_pos is None or self.reaction_timer <= 0.0
        ):
            self.reaction_timer = random.uniform(0.18, 0.34)
            lead_time = min(2.4, dist_to_player / 1200.0)
            imperfect_lead = random.uniform(0.24, 0.52)
            player_motion = getattr(player_jet, "velocity_dir", player_jet.forward)
            measured_pos = (
                player_jet.pos
                + player_motion * player_jet.speed * lead_time * imperfect_lead
                + np.random.uniform(-35.0, 35.0, 3)
            )
            if self.last_known_player_pos is None:
                self.last_known_player_pos = measured_pos.astype(np.float32)
            else:
                self.last_known_player_pos = (
                    self.last_known_player_pos * 0.55 + measured_pos * 0.45
                ).astype(np.float32)

        # Missile defence has highest priority.
        incoming_missile = False
        for missile in missiles:
            if missile.launcher_is_player and np.linalg.norm(missile.pos - self.jet.pos) < 1700.0:
                incoming_missile = True
                break

        if incoming_missile and self.state != "EVADE":
            self._enter_state("EVADE", random.uniform(2.2, 3.8))
            self.manoeuvre_side = random.choice([-1.0, 1.0])
            if self.jet.flare_cooldown <= 0.0 and random.random() < 0.65:
                self.jet.flare_cooldown = 2.5
                audio_mgr.play('flare')

        # Mission-control rejoin order. It has priority over attack-pass extension,
        # repositioning and patrol, but missile evasion still has highest priority.
        force_rejoin = (
            dist_to_player > self.combat_leash_m
            or self.opening_range_timer > 5.0
        )
        if force_rejoin and self.state != "EVADE":
            if self.state != "REJOIN":
                self._enter_state("REJOIN", 0.0)
                self.rejoin_timer = 0.0
                self.extend_direction = None
            self.rejoin_timer += dt
            # A mission controller can provide a coarse vector without granting a
            # weapon-quality radar lock. Weapons still require normal detection.
            self.jet.tracking_player = True
        elif self.state == "REJOIN":
            self.rejoin_timer += dt

        # Relative position of player in the enemy aircraft's frame.
        player_is_behind = player_in_front < -0.25 and dist_to_player < 1900.0

        # State selection. A newly detected distant contact enters INTERCEPT and
        # uses afterburner to close. Losing the track returns the jet to patrol only
        # after its radar-memory timer expires.
        if self.state not in ("EVADE", "BREAK", "EXTEND", "REPOSITION", "REJOIN"):
            if not self.player_detected:
                self._enter_state("PATROL", 0.0)
            elif dist_to_player > 6500.0:
                self.state = "INTERCEPT"
            elif player_is_behind:
                self.manoeuvre_side = random.choice([-1.0, 1.0])
                self._enter_state("BREAK", random.uniform(2.0, 3.4))
            elif dist_to_player < 480.0 or (closure_rate > 170.0 and dist_to_player < 950.0):
                self.manoeuvre_side = random.choice([-1.0, 1.0])
                self._enter_state("BREAK", random.uniform(1.8, 2.8))
            elif self.attack_pass_timer > random.uniform(7.0, 10.0):
                self._start_extension(player_jet)
            elif player_in_front > 0.72 and dist_to_player < 3000.0:
                self.state = "ATTACK"
            else:
                self.state = "PURSUIT"

        bullet_fired = None
        missile_fired = None
        self.jet.set_afterburner(False)
        self.terrain_escape_active = False

        if self.state == "REJOIN":
            self.attack_pass_timer = 0.0
            self.missile_lock_timer = max(0.0, self.missile_lock_timer - 2.0 * dt)

            # Use a coarse lead vector from mission control. The altitude command
            # follows the player while retaining enough clearance above terrain.
            player_motion = np.asarray(
                getattr(player_jet, "velocity_dir", player_jet.forward),
                dtype=np.float32,
            )
            player_motion /= max(1e-6, np.linalg.norm(player_motion))
            lead_seconds = min(4.0, max(1.0, dist_to_player / 9000.0))
            rejoin_point = (
                player_jet.pos
                + player_motion * player_jet.speed * lead_seconds
            ).astype(np.float32)

            local_ground = terrain_height_surface(rejoin_point[0], rejoin_point[2])
            desired_altitude = max(
                local_ground + 1200.0,
                min(15000.0, float(player_jet.pos[1]) + 350.0),
            )
            rejoin_point[1] = desired_altitude
            rejoin_dir = rejoin_point - self.jet.pos
            rejoin_dir /= max(1e-6, np.linalg.norm(rejoin_dir))
            self._terrain_protect(rejoin_dir)
            rejoin_alignment = float(np.dot(self.jet.forward, rejoin_dir))
            self._steer_towards(rejoin_dir, dt, aggressiveness=0.94)

            # Do not accelerate directly away while the jet is still reversing its
            # heading. First unload and turn, then use afterburner once the nose is
            # generally pointed back toward the tactical area.
            if rejoin_alignment < 0.20:
                self.jet.set_afterburner(False)
                self._set_throttle(68.0, dt)
            else:
                self.jet.set_afterburner(True)
                self._set_throttle(100.0, dt)

            # If an aircraft escaped far beyond the playable volume, reposition it
            # outside the player's normal visual range instead of making the player
            # wait several minutes for it to return.
            if dist_to_player > self.hard_recovery_m and self.rejoin_timer > 6.0:
                self._soft_recover_to_combat_volume(player_jet)
                self.opening_range_timer = 0.0
                self.rejoin_timer = 0.0
                self.state = "INTERCEPT"
            elif dist_to_player <= self.rejoin_release_m and closure_rate > -20.0:
                self.opening_range_timer = 0.0
                self.rejoin_timer = 0.0
                self.state = "INTERCEPT" if dist_to_player > 6200.0 else "PURSUIT"

        elif self.state == "PATROL":
            self.attack_pass_timer = 0.0
            self.missile_lock_timer = max(0.0, self.missile_lock_timer - 2.0 * dt)
            self.patrol_timer -= dt
            if self.patrol_timer <= 0.0:
                self.patrol_timer = random.uniform(4.0, 8.0)
                waypoint_x = float(self.jet.pos[0] + random.uniform(-2400.0, 2400.0))
                waypoint_z = float(self.jet.pos[2] + random.uniform(-2400.0, 2400.0))
                waypoint_ground = terrain_height_surface(waypoint_x, waypoint_z)
                waypoint_y = max(
                    waypoint_ground + random.uniform(850.0, 1250.0),
                    float(self.jet.pos[1]) + random.uniform(-180.0, 420.0),
                )
                waypoint_y = min(6500.0, waypoint_y)
                self.target_waypoint = np.array(
                    [waypoint_x, waypoint_y, waypoint_z], dtype=np.float32
                )

            desired = self.target_waypoint - self.jet.pos
            desired /= max(1e-6, np.linalg.norm(desired))
            self._terrain_protect(desired)
            self._steer_towards(desired, dt, aggressiveness=0.42)
            self._set_throttle(58.0, dt)

        elif self.state == "INTERCEPT":
            self.attack_pass_timer = 0.0
            intercept_point = (
                self.last_known_player_pos
                if self.last_known_player_pos is not None
                else player_jet.pos
            )
            intercept_dir = intercept_point - self.jet.pos

            # Preserve some altitude separation for a descending attack, but still
            # follow a player who climbs high instead of remaining at low altitude.
            desired_altitude = min(
                max(900.0, float(player_jet.pos[1]) + 250.0),
                16000.0,
            )
            intercept_dir[1] += (desired_altitude - self.jet.pos[1]) * 0.45
            intercept_dir /= max(1e-6, np.linalg.norm(intercept_dir))
            self._terrain_protect(intercept_dir)
            self._steer_towards(intercept_dir, dt, aggressiveness=0.50)

            self.jet.set_afterburner(dist_to_player > 9000.0)
            self._set_throttle(100.0 if dist_to_player > 9000.0 else 88.0, dt)
            if dist_to_player <= 6200.0:
                self.state = "PURSUIT"

        elif self.state == "PURSUIT":
            self.attack_pass_timer += dt
            aim_dir = self.last_known_player_pos - self.jet.pos

            # Use a high/low yo-yo offset instead of flying exactly through the
            # player's tail. This creates changing geometry and separation.
            vertical_offset = 230.0 if self.jet.speed > player_jet.speed + 100.0 else -90.0
            aim_dir = aim_dir + np.array([0.0, vertical_offset, 0.0], dtype=np.float32)
            aim_dir /= max(1e-6, np.linalg.norm(aim_dir))
            self._terrain_protect(aim_dir)
            self._steer_towards(aim_dir, dt, aggressiveness=0.55)

            desired_speed = max(340.0, min(780.0, player_jet.speed + self.speed_bias))
            if dist_to_player < 1000.0:
                desired_speed -= 120.0
            self._match_speed(desired_speed, dt)

        elif self.state == "ATTACK":
            self.attack_pass_timer += dt
            aim_vec = self.last_known_player_pos - self.jet.pos
            aim_dir = aim_vec / max(1e-6, np.linalg.norm(aim_vec))
            self._terrain_protect(aim_dir)
            self._steer_towards(aim_dir, dt, aggressiveness=0.68)

            # Reduce throttle in close combat so the AI can overshoot and lose the
            # perfect tail position instead of matching the player indefinitely.
            if dist_to_player < 850.0:
                desired_speed = max(280.0, player_jet.speed - 130.0)
            else:
                desired_speed = min(820.0, player_jet.speed + 40.0)
            self._match_speed(desired_speed, dt)

            dot_align = float(np.dot(self.jet.forward, direct_dir))

            # Short gun bursts only in a narrow firing solution.
            if dot_align > 0.986 and 220.0 < dist_to_player < 1800.0:
                if self.jet.cannon_cooldown <= 0.0 and self.jet.cannon_ammo > 0:
                    self.jet.cannon_cooldown = random.uniform(0.10, 0.16)
                    self.jet.cannon_ammo -= 1
                    bullet_fired = CannonBullet(
                        self.jet.pos + self.jet.forward * 10.0,
                        aim_dir,
                        owner_is_player=False
                    )

            # Missile employment is handled after manoeuvre-state steering so the
            # same BVR/WVR logic is available during pursuit and attack passes.

        elif self.state == "BREAK":
            self.missile_lock_timer = max(0.0, self.missile_lock_timer - 2.5 * dt)
            # A hard climbing break across the attacker's nose. The direction is
            # held for a finite time, so the aircraft cannot remain glued behind.
            break_dir = (
                self.jet.forward * 0.20
                + self.jet.right * self.manoeuvre_side * 1.25
                + self.jet.up * 0.70
            )
            break_dir /= max(1e-6, np.linalg.norm(break_dir))
            self._terrain_protect(break_dir)
            self._steer_towards(break_dir, dt, aggressiveness=0.86)
            self._set_throttle(78.0, dt)

            if self.state_timer <= 0.0:
                self._start_extension(player_jet)

        elif self.state == "EXTEND":
            self.missile_lock_timer = max(0.0, self.missile_lock_timer - 3.0 * dt)
            self.jet.set_afterburner(True)
            self._set_throttle(100.0, dt)

            extend_dir = self.extend_direction
            if extend_dir is None:
                extend_dir = self.jet.forward + self.jet.up * 0.15
            extend_dir = np.asarray(extend_dir, dtype=np.float32).copy()
            extend_dir /= max(1e-6, np.linalg.norm(extend_dir))
            self._terrain_protect(extend_dir)
            self._steer_towards(extend_dir, dt, aggressiveness=0.35)

            # Stay in the extension long enough to create separation, but never
            # keep running away past the tactical fight. Six-aircraft waves remain
            # active around the player rather than disappearing over the horizon.
            if dist_to_player > 7000.0:
                self._enter_state("REPOSITION", random.uniform(1.8, 3.0))
                self.manoeuvre_side = random.choice([-1.0, 1.0])
            elif self.state_timer <= 0.0 or (dist_to_player > 3800.0 and self.state_timer < 2.0):
                self._enter_state("REPOSITION", random.uniform(2.5, 4.2))
                self.manoeuvre_side = random.choice([-1.0, 1.0])

        elif self.state == "REPOSITION":
            self.missile_lock_timer = max(0.0, self.missile_lock_timer - 2.0 * dt)
            # Move to an offset point behind/above the player before beginning a
            # new pass. This replaces the old endless nose-on pursuit.
            offset_point = (
                player_jet.pos
                - player_jet.forward * 1300.0
                + player_jet.up * 380.0
                + player_jet.right * self.manoeuvre_side * 900.0
            )
            reposition_dir = offset_point - self.jet.pos
            reposition_dir /= max(1e-6, np.linalg.norm(reposition_dir))
            self._terrain_protect(reposition_dir)
            self._steer_towards(reposition_dir, dt, aggressiveness=0.48)
            self._match_speed(min(760.0, player_jet.speed + 90.0), dt)

            if self.state_timer <= 0.0:
                self.attack_pass_timer = 0.0
                self.state = "PURSUIT"

        elif self.state == "EVADE":
            self.missile_lock_timer = max(0.0, self.missile_lock_timer - 3.0 * dt)
            self.jet.set_afterburner(True)
            self._set_throttle(100.0, dt)
            evade_dir = (
                self.jet.forward * 0.25
                + self.jet.right * self.manoeuvre_side * 1.35
                + self.jet.up * 0.85
            )
            evade_dir /= max(1e-6, np.linalg.norm(evade_dir))
            self._terrain_protect(evade_dir)
            self._steer_towards(evade_dir, dt, aggressiveness=0.95)

            if self.state_timer <= 0.0 and not incoming_missile:
                self._start_extension(player_jet)

        # Unified enemy missile logic. LRM-15 is used before the merge from
        # 2.5-15 km; SRM-5 is used inside 5 km. Six-aircraft waves are staggered
        # and no more than three hostile LRM-15s may be inbound simultaneously.
        weapon_align = float(np.dot(self.jet.forward, direct_dir))
        hostile_bvr_inbound = sum(
            1 for missile in missiles
            if (not missile.launcher_is_player)
            and missile.target is player_jet
            and missile.missile_type == "LRM15"
        )

        bvr_envelope = 2500.0 < dist_to_player <= 15000.0
        ir_envelope = 350.0 < dist_to_player <= 5000.0

        if (
            self.player_detected
            and bvr_envelope
            and self.jet.lrm15_count > 0
            and self.bvr_launch_delay <= 0.0
            and hostile_bvr_inbound < 3
        ):
            self.ir_lock_timer = max(0.0, self.ir_lock_timer - 2.0 * dt)
            if weapon_align > 0.78:
                self.is_locking_player = True
                self.radar_lock_timer += dt
                self.missile_lock_timer = self.radar_lock_timer
                if self.radar_lock_timer >= 2.2:
                    self.has_player_lock = True
                    if self.jet.lrm15_cooldown <= 0.0:
                        self.jet.lrm15_count -= 1
                        self.jet.lrm15_cooldown = random.uniform(10.0, 14.0)
                        self.radar_lock_timer = 0.0
                        self.missile_lock_timer = 0.0
                        self.lock_hold_timer = 1.0
                        self.bvr_launch_delay = random.uniform(9.0, 14.0)
                        side = random.choice([-1.0, 1.0])
                        missile_fired = Missile(
                            self.jet.pos + self.jet.forward * 3.0
                            + self.jet.right * side * 1.2 - self.jet.up * 1.5,
                            self.jet.forward,
                            player_jet,
                            launcher_is_player=False,
                            missile_type="LRM15"
                        )
            else:
                self.radar_lock_timer = max(0.0, self.radar_lock_timer - 1.5 * dt)
                self.missile_lock_timer = self.radar_lock_timer

        elif self.player_detected and ir_envelope and self.jet.srm5_count > 0:
            self.radar_lock_timer = max(0.0, self.radar_lock_timer - 2.0 * dt)
            if weapon_align > 0.91:
                self.is_locking_player = True
                self.ir_lock_timer += dt
                self.missile_lock_timer = self.ir_lock_timer
                if self.ir_lock_timer >= 1.35:
                    self.has_player_lock = True
                    if self.jet.srm5_cooldown <= 0.0:
                        self.jet.srm5_count -= 1
                        self.jet.srm5_cooldown = random.uniform(5.5, 8.0)
                        self.ir_lock_timer = 0.0
                        self.missile_lock_timer = 0.0
                        self.lock_hold_timer = 0.8
                        side = random.choice([-1.0, 1.0])
                        missile_fired = Missile(
                            self.jet.pos + self.jet.forward * 3.5
                            + self.jet.right * side * 3.8 - self.jet.up * 0.8,
                            self.jet.forward,
                            player_jet,
                            launcher_is_player=False,
                            missile_type="SRM5"
                        )
            else:
                self.ir_lock_timer = max(0.0, self.ir_lock_timer - 1.8 * dt)
                self.missile_lock_timer = self.ir_lock_timer
        else:
            self.radar_lock_timer = max(0.0, self.radar_lock_timer - 2.2 * dt)
            self.ir_lock_timer = max(0.0, self.ir_lock_timer - 2.2 * dt)
            self.missile_lock_timer = max(self.radar_lock_timer, self.ir_lock_timer)

        # A terrain escape has final authority over state-specific throttle
        # commands. This prevents a close-range intercept or break manoeuvre from
        # cancelling the climb command one line later.
        if self.terrain_escape_active:
            self.jet.set_afterburner(True)
            self._set_throttle(96.0, dt)

        self.jet.update_physics(dt, renderer_3d)
        return bullet_fired, missile_fired

    def _enter_state(self, state, duration):
        self.state = state
        self.state_timer = max(0.0, float(duration))

    def _start_extension(self, player_jet):
        away = self.jet.pos - player_jet.pos
        away /= max(1e-6, np.linalg.norm(away))
        self.extend_direction = (
            away * 0.55
            + self.jet.forward * 0.75
            + self.jet.up * 0.18
            + self.jet.right * self.manoeuvre_side * 0.18
        )
        self.extend_direction /= max(1e-6, np.linalg.norm(self.extend_direction))
        self.attack_pass_timer = 0.0
        self._enter_state("EXTEND", random.uniform(3.0, 5.0))

    def _soft_recover_to_combat_volume(self, player_jet):
        """Moves a lost, off-screen AI aircraft back to the tactical volume.

        This is only used beyond 65 km, where the aircraft is outside the player's
        normal radar and visual picture. It prevents a wave from becoming
        impossible to finish because one AI jet kept extending indefinitely.
        """
        angle = random.uniform(-math.pi, math.pi)
        radius = random.uniform(22000.0, 27000.0)
        x = float(player_jet.pos[0] + math.sin(angle) * radius)
        z = float(player_jet.pos[2] + math.cos(angle) * radius)
        ground = terrain_height_surface(x, z)
        y = max(
            ground + random.uniform(1400.0, 2200.0),
            min(14000.0, float(player_jet.pos[1]) + random.uniform(-500.0, 900.0)),
        )
        self.jet.pos = np.array([x, y, z], dtype=np.float32)

        toward_player = player_jet.pos - self.jet.pos
        toward_player /= max(1e-6, np.linalg.norm(toward_player))
        world_up = np.array([0.0, 1.0, 0.0], dtype=np.float32)
        right = np.cross(world_up, toward_player)
        if np.linalg.norm(right) < 1e-5:
            right = np.array([1.0, 0.0, 0.0], dtype=np.float32)
        right /= max(1e-6, np.linalg.norm(right))
        up = np.cross(toward_player, right)
        up /= max(1e-6, np.linalg.norm(up))

        self.jet.forward = toward_player.astype(np.float32)
        self.jet.right = right.astype(np.float32)
        self.jet.up = up.astype(np.float32)
        self.jet.R = np.column_stack((self.jet.right, self.jet.up, self.jet.forward))
        self.jet.velocity_dir = self.jet.forward.copy()
        self.jet.speed = max(520.0, min(760.0, float(self.jet.speed)))
        self.last_known_player_pos = player_jet.pos.copy()
        self.track_memory_timer = self.track_memory_duration
        self.player_detected = True
        self.jet.tracking_player = True

    def _terrain_protect(self, direction):
        """Predictively steers the AI away from terrain.

        The old implementation compared altitude with a fixed 480 m value. It did
        not know whether the aircraft was 450 m above flat land or only 30 m above
        a 420 m ridge. This version uses true AGL, current flight path, commanded
        direction and several seconds of terrain look-ahead.
        """
        direction[:] = np.asarray(direction, dtype=np.float32)
        direction /= max(1e-6, np.linalg.norm(direction))

        ground_now = terrain_height_surface(self.jet.pos[0], self.jet.pos[2])
        clearance_radius = float(getattr(self.jet, "ground_clearance_radius", 3.0))
        agl_now = float(self.jet.pos[1] - ground_now - clearance_radius)

        velocity_dir = np.asarray(
            getattr(self.jet, "velocity_dir", self.jet.forward), dtype=np.float32
        )
        velocity_dir /= max(1e-6, np.linalg.norm(velocity_dir))
        lookahead_seconds = max(3.0, min(5.5, self.jet.speed / 150.0))
        future_pos = self.jet.pos + velocity_dir * self.jet.speed * lookahead_seconds
        future_ground = terrain_height_surface(future_pos[0], future_pos[2])
        future_clearance = float(
            future_pos[1] - future_ground - clearance_radius
        )

        command_distance = max(900.0, min(2600.0, self.jet.speed * 3.0))
        command_pos = self.jet.pos + direction * command_distance
        command_ground = terrain_height_surface(command_pos[0], command_pos[2])
        command_clearance = float(
            command_pos[1] - command_ground - clearance_radius
        )

        vertical_speed = float(velocity_dir[1] * self.jet.speed)
        danger_clearance = min(agl_now, future_clearance, command_clearance)
        danger = (
            agl_now < 900.0
            or future_clearance < 1200.0
            or command_clearance < 1000.0
            or (vertical_speed < -35.0 and agl_now < 1500.0)
        )
        if not danger:
            return False

        severity = max(0.0, min(1.0, (1250.0 - danger_clearance) / 1250.0))
        climb_bias = 1.00 + 1.90 * severity
        if vertical_speed < -35.0:
            climb_bias += min(0.65, abs(vertical_speed) / 180.0)

        # Keep some forward/sideways component so the recovery is a smooth
        # climbing escape rather than an instantaneous vertical snap.
        direction[:] = direction * (0.55 - 0.20 * severity)
        direction[1] += climb_bias
        direction /= max(1e-6, np.linalg.norm(direction))
        self.terrain_escape_active = True
        return True

    def _set_throttle(self, target, dt):
        rate = 32.0
        delta = max(-rate * dt, min(rate * dt, target - self.jet.throttle))
        self.jet.throttle = max(0.0, min(100.0, self.jet.throttle + delta))

    def _match_speed(self, desired_speed, dt):
        error = desired_speed - self.jet.speed
        target_throttle = 63.0 + error * 0.10
        target_throttle = max(30.0, min(100.0, target_throttle))
        self._set_throttle(target_throttle, dt)

        # Use afterburner only when genuinely energy-deficient, not continuously.
        if error > 230.0 and self.state in ("INTERCEPT", "PURSUIT", "REPOSITION"):
            self.jet.set_afterburner(True)

    def _steer_towards(self, target_dir, dt, aggressiveness=0.6):
        """Turns toward a world-space direction with energy/turn-rate limits."""
        target_dir = np.asarray(target_dir, dtype=np.float32)
        target_dir /= max(1e-6, np.linalg.norm(target_dir))

        local_target = np.array([
            np.dot(target_dir, self.jet.right),
            np.dot(target_dir, self.jet.up),
            np.dot(target_dir, self.jet.forward)
        ], dtype=np.float32)

        # Turn authority peaks near corner speed and falls at very low/high speed.
        corner_speed = 500.0
        speed_error = abs(self.jet.speed - corner_speed)
        energy_factor = max(0.34, min(1.0, 1.0 - speed_error / 720.0))
        command_limit = max(0.22, min(1.0, aggressiveness * energy_factor))

        pitch_cmd = -float(local_target[1]) * 2.15
        yaw_cmd = float(local_target[0]) * 1.25
        roll_cmd = float(local_target[0]) * 1.85

        # Yaw is deliberately more limited than roll. This creates visible banked
        # turns and prevents the old impossible flat turn that tracked the player.
        pitch_input = max(-command_limit, min(command_limit, pitch_cmd))
        yaw_limit = command_limit * 0.55
        yaw_input = max(-yaw_limit, min(yaw_limit, yaw_cmd))
        roll_input = max(-command_limit, min(command_limit, roll_cmd))

        self.jet.apply_controls(pitch_input, roll_input, yaw_input, 0.0, dt)
