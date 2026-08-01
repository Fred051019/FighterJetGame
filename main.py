# /// script
# dependencies = [
#     "pygame-ce",
#     "numpy",
# ]
# ///

import numpy as np
import pygame
import asyncio
import math
import sys
import random

WEB_BUILD = sys.platform == "emscripten"

# Import Simulator Modules
from audio import AudioManager
from renderer_3d import Renderer3D
from aircraft import FighterJet
from objects import Particle, CannonBullet, Flare, Missile, EnemyAI
from hud import HUD

RADAR_RANGE_M = 60000.0
LRM15_MAX_RANGE_M = 15000.0
SRM5_MAX_RANGE_M = 5000.0
MAX_WAVES = 1
ENEMIES_PER_WAVE = 4 if WEB_BUILD else 6
CLOUD_COUNT = 10 if WEB_BUILD else 28
WEB_FIXED_DT = 1.0 / 60.0
WEB_MAX_SIM_STEPS = 2

class FighterJetSimulator:
    def __init__(self):
        pygame.init()
        # A slightly smaller internal Web canvas substantially reduces CPU
        # software-rendering cost. The browser can still scale the canvas up.
        self.width = 896 if WEB_BUILD else 1280
        self.height = 504 if WEB_BUILD else 720
        display_flags = pygame.RESIZABLE if not WEB_BUILD else 0
        self.screen = pygame.display.set_mode((self.width, self.height), display_flags)
        pygame.display.set_caption("Vector Dominion")

        self.clock = pygame.time.Clock()
        self.audio_mgr = AudioManager()
        self.quality_mode = "PERFORMANCE" if WEB_BUILD else "BALANCED"
        self.renderer = Renderer3D(self.width, self.height, fov=75, quality=self.quality_mode)
        self.hud = HUD(self.width, self.height)

        self.caption_timer = 0.0
        self.low_fps_timer = 0.0
        self.fx_frame = 0

        # Browser frame pacing. A fixed physics step prevents a delayed browser
        # frame from turning into one large movement jump. Catch-up is capped so
        # the game slows briefly instead of freezing for several simulation steps.
        self.sim_accumulator = 0.0

        # Mouse-flight virtual stick. Moving the pointer away from screen centre
        # commands pitch and roll; the centre dead zone is neutral. Keyboard
        # controls remain available as per-axis overrides.
        self.mouse_flight_enabled = True
        self.mouse_deadzone = 0.07
        self.mouse_expo = 1.45
        pygame.mouse.set_visible(True)

        # Game States: MENU, PLAYING, PAUSED, GAME_OVER, VICTORY
        self.state = "MENU"
        
        # Camera Modes: COCKPIT (F1), CHASE (F2), TARGET (F3), MISSILE_CAM (F4)
        self.camera_modes = ["COCKPIT", "CHASE", "TARGET", "MISSILE_CAM"]
        self.camera_idx = 0
        self.camera_mode = self.camera_modes[self.camera_idx]

        self.score = 0
        self.kills = 0
        self.wave_num = 1
        self.wave_banner_timer = 0.0

        # Generate 3D Volumetric Cloud Field
        self.clouds = []
        self.generate_clouds(CLOUD_COUNT)

        self.reset_game()

    def generate_clouds(self, count=28):
        """Generates 3D cloud clusters scattered across the sky."""
        self.clouds = []
        for _ in range(count):
            c_pos = np.array([
                random.uniform(-15000, 15000),
                random.uniform(1800, 2600),
                random.uniform(-15000, 15000)
            ], dtype=np.float32)
            c_radius = random.uniform(300, 600)
            self.clouds.append((c_pos, c_radius))

    def reset_game(self):
        """Resets or initializes a new flight mission."""
        self.player = FighterJet(x=0.0, y=1500.0, z=0.0, is_player=True)

        self.enemies = []
        self.enemy_ais = []
        self.bullets = []
        self.missiles = []
        self.flares = []
        self.particles = []

        self.target_enemy = None
        self.radar_target = None
        self.ir_target = None
        self.target_solution = "NONE"
        self.lock_state = "NONE"
        self.lock_timer = 0.0
        self.locked_target = None
        self.weapon_message = ""
        self.weapon_message_timer = 0.0

        self.warning_active = False
        self.enemy_lock_state = "NONE"
        self.score = 0
        self.kills = 0
        self.wave_num = 1
        self.wave_banner_timer = 3.0
        self.previous_warning_active = False
        self.previous_low_altitude_warning = False

        self.spawn_enemy_wave(count=ENEMIES_PER_WAVE)
        self.audio_mgr.update_afterburner(False)
        # reset_game() is also called while the title / result screen is visible.
        # Keep the continuous flight wind silent until PLAYING actually begins.
        self.audio_mgr.stop_engine()

    def cycle_camera(self):
        """Cycles through available camera views."""
        self.camera_idx = (self.camera_idx + 1) % len(self.camera_modes)
        self.camera_mode = self.camera_modes[self.camera_idx]

    def set_camera(self, mode):
        if mode in self.camera_modes:
            self.camera_idx = self.camera_modes.index(mode)
            self.camera_mode = mode

    def spawn_enemy_wave(self, count=6):
        """Spawns enemy fighter jets continuously in airspace."""
        for i in range(count):
            angle = random.uniform(-math.pi/3, math.pi/3) + self.player.yaw
            dist = random.uniform(12000, 22000)
            
            spawn_x = self.player.pos[0] + math.sin(angle) * dist
            spawn_y = self.player.pos[1] + random.uniform(-700.0, 1200.0)
            spawn_z = self.player.pos[2] + math.cos(angle) * dist
            
            enemy_jet = FighterJet(x=spawn_x, y=spawn_y, z=spawn_z, is_player=False)
            dir_to_p = self.player.pos - enemy_jet.pos
            enemy_jet.set_orientation_towards(dir_to_p)
            enemy_jet.speed = random.uniform(330.0, 470.0)
            enemy_jet.throttle = random.uniform(55.0, 75.0)
            
            ai = EnemyAI(enemy_jet)
            self.enemies.append(enemy_jet)
            self.enemy_ais.append(ai)

    async def run(self):
        """Main simulator loop with browser-safe fixed-step frame pacing."""
        running = True
        while running:
            frame_dt = self.clock.tick(60) / 1000.0
            # A hidden tab, browser resize or garbage-collection pause can produce
            # a very large delta. Dropping the excess avoids visible teleporting.
            frame_dt = min(0.05 if WEB_BUILD else 0.10, frame_dt)
            self.caption_timer += frame_dt
            if not WEB_BUILD and self.caption_timer >= 1.0:
                self.caption_timer = 0.0
                pygame.display.set_caption(
                    f"Vector Dominion | FPS: {self.clock.get_fps():.0f} | {self.quality_mode} [F10]"
                )

            # Automatic safety fallback: sustained low FPS switches only once to
            # PERFORMANCE mode. The player may still change modes with F10.
            measured_fps = self.clock.get_fps()
            if self.state == "PLAYING" and measured_fps > 5.0 and measured_fps < 42.0:
                self.low_fps_timer += frame_dt
            else:
                self.low_fps_timer = max(0.0, self.low_fps_timer - frame_dt * 0.5)
            if self.low_fps_timer >= 4.0 and self.quality_mode != "PERFORMANCE":
                self.quality_mode = "PERFORMANCE"
                self.renderer.set_quality(self.quality_mode)
                self.low_fps_timer = 0.0

            for event in pygame.event.get():
                if event.type == pygame.QUIT:
                    running = False

                elif event.type == pygame.VIDEORESIZE:
                    self.width, self.height = event.w, event.h
                    resize_flags = pygame.RESIZABLE if not WEB_BUILD else 0
                    self.screen = pygame.display.set_mode((self.width, self.height), resize_flags)
                    self.renderer = Renderer3D(self.width, self.height, fov=75, quality=self.quality_mode)
                    self.hud = HUD(self.width, self.height)
                    if self.state == "PLAYING" and self.mouse_flight_enabled:
                        self._centre_mouse_stick()

                elif event.type == pygame.KEYDOWN:
                    if event.key == pygame.K_ESCAPE:
                        if self.state == "PLAYING":
                            self.state = "PAUSED"
                            self.audio_mgr.update_afterburner(False)
                            pygame.mouse.set_visible(True)
                        elif self.state == "PAUSED":
                            self.state = "PLAYING"
                            self._activate_mouse_flight_mode()

                    elif event.key == pygame.K_c:
                        self.cycle_camera()
                    elif event.key == pygame.K_F1:
                        self.set_camera("COCKPIT")
                    elif event.key == pygame.K_F2:
                        self.set_camera("CHASE")
                    elif event.key == pygame.K_F3:
                        self.set_camera("TARGET")
                    elif event.key == pygame.K_F4:
                        self.set_camera("MISSILE_CAM")
                    elif event.key == pygame.K_F10:
                        self.quality_mode = self.renderer.cycle_quality()
                    elif event.key == pygame.K_m:
                        self.mouse_flight_enabled = not self.mouse_flight_enabled
                        if self.state == "PLAYING":
                            self._activate_mouse_flight_mode()

                    elif event.key == pygame.K_r:
                        if self.state in ["GAME_OVER", "VICTORY"]:
                            self.reset_game()
                            self.state = "PLAYING"
                            self.audio_mgr.start_engine()
                            self._activate_mouse_flight_mode()
                        elif self.state == "PLAYING":
                            if self.player.start_reload():
                                self.audio_mgr.play('reload')

                    elif event.key == pygame.K_RETURN:
                        if self.state in ["MENU", "GAME_OVER", "VICTORY"]:
                            self.reset_game()
                            self.state = "PLAYING"
                            self.audio_mgr.start_engine()
                            self._activate_mouse_flight_mode()

                    elif event.key == pygame.K_f and self.state == "PLAYING":
                        self.deploy_player_flares()
                    elif event.key == pygame.K_1 and self.state == "PLAYING":
                        self.fire_lrm15()
                    elif event.key == pygame.K_2 and self.state == "PLAYING":
                        self.fire_srm5()

                elif event.type == pygame.MOUSEBUTTONDOWN and self.state == "PLAYING":
                    # In browsers a click gives the canvas focus and unlocks audio.
                    if WEB_BUILD:
                        pygame.mouse.set_visible(True)
                    if event.button == 1:      # Left mouse -> LRM-15 active-radar BVR missile
                        self.fire_lrm15()
                    elif event.button == 3:    # Right mouse -> SRM-5 infrared dogfight missile
                        self.fire_srm5()

            if self.state == "PLAYING":
                if WEB_BUILD:
                    self.sim_accumulator = min(
                        self.sim_accumulator + frame_dt,
                        WEB_FIXED_DT * WEB_MAX_SIM_STEPS,
                    )
                    sim_steps = 0
                    while (
                        self.sim_accumulator >= WEB_FIXED_DT
                        and sim_steps < WEB_MAX_SIM_STEPS
                    ):
                        self.update_simulation(WEB_FIXED_DT)
                        self.sim_accumulator -= WEB_FIXED_DT
                        sim_steps += 1
                else:
                    self.update_simulation(frame_dt)
            else:
                # Do not carry old combat time through pause/menu transitions.
                self.sim_accumulator = 0.0

            self.render()
            pygame.display.flip()

            # Mandatory for Pygbag/WebAssembly: return control to the browser.
            await asyncio.sleep(0)

        self.audio_mgr.stop_all()
        pygame.quit()
        return

    def _centre_mouse_stick(self):
        """Returns the virtual stick to neutral on desktop.

        Browser builds keep the pointer visible and use its absolute canvas
        position because programmatic pointer warping is restricted.
        """
        if WEB_BUILD:
            return
        pygame.mouse.set_pos((self.width // 2, self.height // 2))

    def _activate_mouse_flight_mode(self):
        """Applies cursor visibility and neutral position for the current mode."""
        if WEB_BUILD:
            # Pointer lock is permission-gated in browsers. Keep the cursor visible
            # and use its position inside the canvas as the virtual stick.
            pygame.mouse.set_visible(True)
            return
        pygame.mouse.set_visible(not self.mouse_flight_enabled)
        if self.mouse_flight_enabled:
            self._centre_mouse_stick()

    @staticmethod
    def _shape_mouse_axis(value, deadzone, exponent):
        """Dead-zone and exponential curve for precise virtual-stick input."""
        value = max(-1.0, min(1.0, float(value)))
        magnitude = abs(value)
        if magnitude <= deadzone:
            return 0.0
        scaled = (magnitude - deadzone) / max(1e-6, 1.0 - deadzone)
        shaped = scaled ** exponent
        return math.copysign(shaped, value)

    def _mouse_flight_inputs(self):
        """Returns pitch and roll commands from cursor displacement."""
        mouse_x, mouse_y = pygame.mouse.get_pos()
        half_w = max(1.0, self.width * 0.46)
        half_h = max(1.0, self.height * 0.43)
        raw_x = (mouse_x - self.width * 0.5) / half_w
        raw_y = (mouse_y - self.height * 0.5) / half_h

        shaped_x = self._shape_mouse_axis(raw_x, self.mouse_deadzone, self.mouse_expo)
        shaped_y = self._shape_mouse_axis(raw_y, self.mouse_deadzone, self.mouse_expo)

        # Aircraft sign convention: negative pitch is nose-up and negative roll
        # is right-bank. Screen Y is already negative above the centre.
        pitch_input = shaped_y
        roll_input = -shaped_x
        return pitch_input, roll_input

    def update_simulation(self, dt):
        """Updates physics, controls, weapons, AI, and continuous wave spawner."""
        self.fx_frame = (self.fx_frame + 1) % 120
        if self.wave_banner_timer > 0:
            self.wave_banner_timer -= dt
        if self.weapon_message_timer > 0.0:
            self.weapon_message_timer -= dt

        # 1. Process Player Controls
        keys = pygame.key.get_pressed()
        pitch_in = 0.0
        roll_in = 0.0
        yaw_in = 0.0
        th_in = 0.0

        # Absolute mouse position works as a virtual flight stick. Moving upward
        # commands nose-up; moving right commands right bank. A nonlinear response
        # provides precision close to the centre and full authority near the edge.
        if self.mouse_flight_enabled:
            pitch_in, roll_in = self._mouse_flight_inputs()

        # Keyboard pitch/roll remain available and override the corresponding
        # mouse axis while pressed.
        if keys[pygame.K_w] or keys[pygame.K_UP]: pitch_in = -1.0     # Nose Up
        if keys[pygame.K_s] or keys[pygame.K_DOWN]: pitch_in = 1.0   # Nose Down
        # Positive rotation around the forward axis raises the right wing, so the
        # keyboard signs are intentionally inverted for intuitive left/right bank.
        if keys[pygame.K_a] or keys[pygame.K_LEFT]: roll_in = 1.0    # Roll Left
        if keys[pygame.K_d] or keys[pygame.K_RIGHT]: roll_in = -1.0  # Roll Right
        if keys[pygame.K_q]: yaw_in -= 1.0                            # Yaw Left
        if keys[pygame.K_e]: yaw_in += 1.0                            # Yaw Right
        if keys[pygame.K_LSHIFT] or keys[pygame.K_RSHIFT]: th_in += 1.0  # Throttle Up
        if keys[pygame.K_LCTRL] or keys[pygame.K_RCTRL]: th_in -= 1.0   # Throttle Down

        # Hold H for an attitude/altitude recovery assist. It levels the wings and
        # commands a controlled descent toward the normal combat-altitude band.
        # The assist is intentionally gentle and still uses the normal flight model.
        recovery_active = bool(
            keys[pygame.K_h]
            and self.player.pos[1] > self.player.combat_altitude_target_m
        )
        self.player.recovery_assist_active = recovery_active
        if recovery_active:
            if self.player.pos[1] > self.player.combat_altitude_ceiling_m:
                desired_pitch = math.radians(-12.0)
            elif self.player.pos[1] > 6000.0:
                desired_pitch = math.radians(-7.0)
            else:
                desired_pitch = math.radians(-3.0)

            pitch_error = self.player.pitch - desired_pitch
            pitch_in = float(np.clip(
                pitch_error / math.radians(28.0), -0.85, 0.85
            ))
            roll_in = float(np.clip(
                self.player.roll / math.radians(40.0), -0.85, 0.85
            ))
            yaw_in = 0.0

        # X controls afterburner. SPACE engages the enhanced 2D thrust-vectoring
        # manoeuvre schedule; it improves response but still obeys the G limiter.
        self.player.set_afterburner(keys[pygame.K_x])
        self.player.set_maneuver_mode(keys[pygame.K_SPACE] and not recovery_active)

        self.player.apply_controls(pitch_in, roll_in, yaw_in, th_in, dt)
        self.player.update_physics(dt, self.renderer)
        self.audio_mgr.update_engine_pitch(self.player.throttle)
        self.audio_mgr.update_afterburner(self.player.afterburner)

        # Smart low-altitude alert: announce on entry, then only at a long interval.
        if self.player.low_altitude_warning:
            self.audio_mgr.play_altitude_warning(
                force=not self.previous_low_altitude_warning
            )
        else:
            self.audio_mgr.stop_altitude_warning()
        self.previous_low_altitude_warning = self.player.low_altitude_warning

        # Player GX-20 cannon fire (G key)
        if keys[pygame.K_g] and not self.player.reloading and self.player.cannon_cooldown <= 0 and self.player.cannon_ammo > 0:
            self.player.cannon_cooldown = 0.08
            self.player.cannon_ammo -= 1
            self.audio_mgr.play('cannon')

            muzzle_pos = self.player.pos + self.player.forward * 12.0
            self.bullets.append(CannonBullet(muzzle_pos, self.player.forward, owner_is_player=True))

        # 2. Target Acquisition & Missile Lock-On System
        self.update_target_lock(dt)

        # 3. Update Enemy AI Jets, including enemy radar lock and weapon fire.
        enemy_is_locking = False
        enemy_has_lock = False
        for ai in self.enemy_ais:
            bullet_fired, missile_fired = ai.update(
                self.player, self.missiles, dt, self.renderer, self.audio_mgr
            )
            enemy_is_locking = enemy_is_locking or ai.is_locking_player
            enemy_has_lock = enemy_has_lock or ai.has_player_lock

            if bullet_fired:
                self.bullets.append(bullet_fired)
                self.audio_mgr.play('cannon')
            if missile_fired:
                self.missiles.append(missile_fired)
                self.audio_mgr.play('missile_launch')

        # Number of hostile aircraft that currently have a sensor track and are
        # actively intercepting or pursuing the player. This is distinct from a
        # weapon lock and is shown as situational-awareness information on the HUD.
        self.player.enemy_track_count = sum(
            1 for ai in self.enemy_ais
            if ai.jet.health > 0 and getattr(ai, "player_detected", False)
        )

        previous_enemy_lock_state = self.enemy_lock_state
        if enemy_has_lock:
            self.enemy_lock_state = "LOCKED"
            self.audio_mgr.play_enemy_lock_warning(
                force=previous_enemy_lock_state != "LOCKED", locked=True
            )
        elif enemy_is_locking:
            self.enemy_lock_state = "LOCKING"
            self.audio_mgr.play_enemy_lock_warning(
                force=previous_enemy_lock_state == "NONE", locked=False
            )
        else:
            self.enemy_lock_state = "NONE"
            self.audio_mgr.stop_enemy_lock_warning()

        # Keep the combat area populated. Contacts that leave the expanded radar
        # volume re-enter well ahead of the player instead of disappearing forever.
        self.maintain_combat_contacts()

        # 4. Update Flares
        self.flares = [f for f in self.flares if f.update(dt, self.particles)]

        # 5. Update Missiles & Homing Guidance
        new_missiles = []
        self.warning_active = False
        for m in self.missiles:
            alive, hit = m.update(dt, self.flares, self.particles)

            if m.target == self.player and alive:
                self.warning_active = True

            if hit:
                self.audio_mgr.play('explosion')
                self.spawn_explosion(m.pos)

                if m.hit_target is not None and hasattr(m.hit_target, 'health'):
                    if m.hit_target is self.player and hasattr(self.player, 'take_damage'):
                        self.player.take_damage(m.damage, m.missile_type)
                    else:
                        if m.launcher_is_player:
                            m.hit_target.destroyed_by = "PLAYER_MISSILE"
                            m.hit_target.last_damage_source = m.missile_type
                        m.hit_target.health -= m.damage
            elif alive:
                new_missiles.append(m)
        self.missiles = new_missiles

        if self.warning_active:
            self.audio_mgr.play_warning(force=not self.previous_warning_active)
        else:
            self.audio_mgr.stop_missile_warning()
        self.previous_warning_active = self.warning_active

        # 6. Update Cannon Bullets & Hit Detection
        new_bullets = []
        for b in self.bullets:
            if b.update(dt):
                hit = False
                if b.owner_is_player:
                    for enemy in self.enemies:
                        if enemy.health > 0 and np.linalg.norm(b.pos - enemy.pos) < 15.0:
                            enemy.destroyed_by = "PLAYER_CANNON"
                            enemy.last_damage_source = "CANNON"
                            enemy.health -= b.damage
                            hit = True
                            self.particles.append(Particle(b.pos, np.random.uniform(-10, 10, 3), life=0.3, size=4, color=(255, 200, 50)))
                            break
                else:
                    if np.linalg.norm(b.pos - self.player.pos) < 12.0:
                        if hasattr(self.player, 'take_damage'):
                            applied = self.player.take_damage(b.damage, "CANNON")
                        else:
                            applied = min(3.5, b.damage)
                            self.player.health -= applied
                        hit = True
                        if applied > 0.0:
                            self.particles.append(Particle(
                                b.pos, np.random.uniform(-10, 10, 3),
                                life=0.3, size=4, color=(255, 100, 50)
                            ))

                if not hit:
                    new_bullets.append(b)
        self.bullets = new_bullets

        # 7. Update Particles
        self.particles = [p for p in self.particles if p.update(dt)]
        if WEB_BUILD and len(self.particles) > 260:
            # WebAssembly uses CPU surface rendering; retaining only the newest
            # effects gives much more stable frame pacing during long dogfights.
            self.particles = self.particles[-260:]

        nozzle_fx_active = self.player.afterburner or self.player.maneuver_mode_command
        if WEB_BUILD:
            nozzle_fx_step = 3 if self.player.afterburner else 6
        else:
            nozzle_fx_step = 2 if self.player.afterburner else 4
        if nozzle_fx_active and self.fx_frame % nozzle_fx_step == 0:
            # Particle velocity follows the visible 2D nozzle deflection rather
            # than always travelling straight behind the aircraft.
            vector_angle = math.radians(self.player.tvc_deflection_deg)
            plume_dir = (
                -self.player.forward * math.cos(vector_angle)
                + self.player.up * math.sin(vector_angle)
            )
            plume_dir /= max(1e-6, np.linalg.norm(plume_dir))
            for side in (-1.0, 1.0):
                nozzle_pos = (
                    self.player.pos
                    - self.player.forward * 13.0
                    + self.player.right * side * 1.05
                    - self.player.up * 0.10
                )
                speed_lo, speed_hi = ((150.0, 230.0) if self.player.afterburner else (85.0, 130.0))
                plume_vel = plume_dir * random.uniform(speed_lo, speed_hi)
                self.particles.append(Particle(
                    nozzle_pos, plume_vel,
                    life=0.18 if self.player.afterburner else 0.12,
                    size=random.uniform(8.0, 12.0) if self.player.afterburner else random.uniform(4.0, 7.0),
                    color=(255, 125, 25) if self.player.afterburner else (255, 170, 70)
                ))
                if self.player.afterburner:
                    self.particles.append(Particle(
                        nozzle_pos + plume_dir * 1.0,
                        plume_vel * 1.15, life=0.12,
                        size=random.uniform(4.0, 7.0), color=(125, 205, 255)
                    ))

        # Enemy afterburners are mainly used while extending or recovering energy.
        for enemy in self.enemies:
            enemy_fx_step = 5 if WEB_BUILD else 3
            if enemy.afterburner and enemy.health > 0 and self.fx_frame % enemy_fx_step == 0:
                exhaust_pos = enemy.pos - enemy.forward * 12.0
                self.particles.append(Particle(
                    exhaust_pos, -enemy.forward * 150.0,
                    life=0.14, size=7.0, color=(255, 115, 25)
                ))

        # Hard caps prevent long cannon bursts and repeated explosions from degrading FPS.
        particle_hard_cap = 260 if WEB_BUILD else 420
        if len(self.particles) > particle_hard_cap:
            self.particles = self.particles[-particle_hard_cap:]
        if len(self.bullets) > 240:
            self.bullets = self.bullets[-240:]
        if len(self.flares) > 36:
            self.flares = self.flares[-36:]

        # 8. Check enemy destruction and wave completion.
        active_enemies = []
        active_ais = []
        for enemy, ai in zip(self.enemies, self.enemy_ais):
            if enemy.health <= 0:
                self.spawn_explosion(enemy.pos, scale=2.5)
                destruction_cause = getattr(enemy, "destroyed_by", "UNKNOWN")
                if destruction_cause.startswith("PLAYER_"):
                    self.audio_mgr.play('kill_explosion')
                    self.kills += 1
                    self.score += 500
                else:
                    # Terrain collisions and AI accidents still remove the aircraft
                    # from the wave, but are not announced or scored as player kills.
                    self.audio_mgr.play('explosion')
            else:
                active_enemies.append(enemy)
                active_ais.append(ai)
        self.enemies = active_enemies
        self.enemy_ais = active_ais

        # Automatic hull repair: after eight seconds without taking damage,
        # the player regains five hull points per second up to 100%.
        self.player.update_health_regeneration(dt)

        # Destruction takes priority if both aircraft die on the same frame.
        if self.player.health <= 0:
            self.state = "GAME_OVER"
            self.player.set_afterburner(False)
            self.player.set_maneuver_mode(False)
            self.audio_mgr.update_afterburner(False)
            self.audio_mgr.stop_engine()
            self.audio_mgr.stop_all_warnings()
            return

        # Each wave contains a complete group of bandits. Clear the final wave to win.
        if not self.enemies:
            if self.wave_num >= MAX_WAVES:
                self.score += 5000
                self.state = "VICTORY"
                self.player.set_afterburner(False)
                self.player.set_maneuver_mode(False)
                self.audio_mgr.update_afterburner(False)
                self.audio_mgr.stop_engine()
                self.audio_mgr.stop_all_warnings()
                return

            self.wave_num += 1
            self.wave_banner_timer = 3.5
            self.spawn_enemy_wave(count=ENEMIES_PER_WAVE)

    def _best_contact(self, max_range, min_dot):
        """Returns the best forward-sector contact while favouring track continuity."""
        best = None
        best_score = -1e9
        for enemy in self.enemies:
            if enemy.health <= 0:
                continue
            vec = enemy.pos - self.player.pos
            dist = float(np.linalg.norm(vec))
            if dist <= 0.1 or dist > max_range:
                continue
            direction = vec / dist
            dot = float(np.dot(self.player.forward, direction))
            if dot < min_dot:
                continue
            score = dot * 2.4 - (dist / max_range) * 0.55
            if enemy is self.target_enemy:
                score += 0.28
            if score > best_score:
                best_score = score
                best = enemy
        return best

    def update_target_lock(self, dt):
        """Tracks radar/IR solutions with non-repeating smart lock tones."""
        self.radar_target = self._best_contact(RADAR_RANGE_M, -0.05)
        self.ir_target = self._best_contact(SRM5_MAX_RANGE_M, 0.35)

        # A close infrared contact receives display priority; otherwise show BVR radar track.
        new_target = self.ir_target if self.ir_target is not None else self.radar_target
        new_solution = "IR" if self.ir_target is not None else ("RADAR" if self.radar_target is not None else "NONE")

        if new_target is not self.target_enemy or new_solution != self.target_solution:
            self.target_enemy = new_target
            self.target_solution = new_solution
            self.lock_state = "NONE"
            self.lock_timer = 0.0
            self.locked_target = None
            self.audio_mgr.stop_lock_sound()

        if self.target_enemy is None:
            self.lock_state = "NONE"
            self.lock_timer = 0.0
            self.locked_target = None
            self.audio_mgr.stop_lock_sound()
            return

        required_time = 0.55 if self.target_solution == "IR" else 1.15
        if self.lock_state == "NONE":
            self.lock_state = "LOCKING"
            self.lock_timer = 0.0
            self.audio_mgr.play_lock_sound(is_solid=False, force=True)
        elif self.lock_state == "LOCKING":
            self.lock_timer += dt
            self.audio_mgr.play_lock_sound(is_solid=False)
            if self.lock_timer >= required_time:
                self.lock_state = "LOCKED"
                self.locked_target = self.target_enemy
                # One confirmation tone only; no continuous solid-lock beeping.
                self.audio_mgr.play_lock_sound(is_solid=True, force=True)
        elif self.lock_state == "LOCKED":
            pass

    def _set_weapon_message(self, message):
        self.weapon_message = message
        self.weapon_message_timer = 1.6

    def fire_srm5(self):
        """Right mouse: launches one of two SRM-5 all-aspect infrared missiles."""
        target = self.ir_target
        if self.player.reloading:
            self._set_weapon_message("WEAPONS RELOADING")
            return
        if self.player.srm5_count <= 0:
            self._set_weapon_message("SRM-5 EMPTY")
            return
        if self.player.srm5_cooldown > 0.0:
            return
        if target is None or self.target_solution != "IR" or self.lock_state != "LOCKED":
            self._set_weapon_message("NO SRM-5 IR LOCK")
            return

        self.player.srm5_cooldown = 0.9
        self.player.srm5_count -= 1
        self.audio_mgr.play('missile_launch')

        side = -1.0 if self.player.srm5_count % 2 == 0 else 1.0
        spawn_pos = (
            self.player.pos + self.player.forward * 3.5
            + self.player.right * side * 4.6 - self.player.up * 0.8
        )
        self.missiles.append(Missile(
            spawn_pos, self.player.forward, target,
            launcher_is_player=True, missile_type="SRM5"
        ))
        self._set_weapon_message("FOX TWO - SRM-5")

    def fire_lrm15(self):
        """Left mouse: launches an LRM-15 active-radar BVR missile."""
        target = self.radar_target
        if self.player.reloading:
            self._set_weapon_message("WEAPONS RELOADING")
            return
        if self.player.lrm15_count <= 0:
            self._set_weapon_message("LRM-15 EMPTY")
            return
        if self.player.lrm15_cooldown > 0.0:
            return
        if target is None:
            self._set_weapon_message("NO RADAR CONTACT")
            return

        distance = float(np.linalg.norm(target.pos - self.player.pos))
        if distance > LRM15_MAX_RANGE_M:
            self._set_weapon_message("LRM-15 TARGET OUT OF RANGE")
            return
        # A radar track is enough for launch; the missile's onboard active seeker
        # continues guidance after separation (fire-and-forget behaviour).
        self.player.lrm15_cooldown = 1.15
        self.player.lrm15_count -= 1
        self.audio_mgr.play('missile_launch')

        side = -1.0 if self.player.lrm15_count % 2 == 0 else 1.0
        spawn_pos = (
            self.player.pos + self.player.forward * 3.0
            + self.player.right * side * 1.25 - self.player.up * 1.55
        )
        self.missiles.append(Missile(
            spawn_pos, self.player.forward, target,
            launcher_is_player=True, missile_type="LRM15"
        ))
        self._set_weapon_message("FOX THREE - LRM-15 ACTIVE")

    def maintain_combat_contacts(self):
        """Recycles contacts only after they leave the 60 km tactical battlespace."""
        for enemy, ai in zip(self.enemies, self.enemy_ais):
            if enemy.health <= 0:
                continue
            distance = float(np.linalg.norm(enemy.pos - self.player.pos))
            if distance <= RADAR_RANGE_M * 1.10:
                continue
            if any(m.launcher_is_player and m.target is enemy for m in self.missiles):
                continue

            forward_distance = random.uniform(15000.0, 24000.0)
            lateral = random.uniform(-9000.0, 9000.0)
            vertical = random.uniform(-700.0, 1500.0)
            enemy.pos = (
                self.player.pos
                + self.player.forward * forward_distance
                + self.player.right * lateral
                + np.array([0.0, vertical, 0.0], dtype=np.float32)
            ).astype(np.float32)
            enemy.pos[1] = max(700.0, enemy.pos[1])
            enemy.set_orientation_towards(self.player.pos - enemy.pos)
            enemy.speed = random.uniform(380.0, 560.0)
            enemy.throttle = random.uniform(62.0, 82.0)
            ai.state = "INTERCEPT"
            ai.state_timer = 0.0
            ai.last_known_player_pos = self.player.pos.copy()
            ai.last_distance = None
            ai.attack_pass_timer = 0.0
            ai.player_detected = True
            ai.track_memory_timer = ai.track_memory_duration
            enemy.tracking_player = True

    def deploy_player_flares(self):
        """Deploys heat decoy flares to break enemy missile lock."""
        if not self.player.reloading and self.player.flare_cooldown <= 0 and self.player.flare_count > 0:
            self.player.flare_cooldown = 1.0
            self.player.flare_count -= 1
            self.audio_mgr.play('flare')

            for _ in range(3):
                self.flares.append(Flare(self.player.pos, self.player.forward * self.player.speed))

    def spawn_explosion(self, pos, scale=1.0):
        """Generates 3D explosion particle cluster."""
        particle_count = int((12 if WEB_BUILD else 30) * scale)
        for _ in range(particle_count):
            vel = np.random.uniform(-100, 100, 3) * scale
            color = random.choice([(255, 200, 50), (255, 100, 20), (200, 50, 10), (100, 100, 100)])
            self.particles.append(Particle(pos, vel, life=random.uniform(0.5, 1.2), size=random.uniform(6, 14)*scale, color=color))

    def render(self):
        """Main Render routine using body matrix camera for seamless turns."""
        self.screen.fill((0, 0, 0))

        # The title screen has its own fully opaque tactical backdrop. Skipping
        # world/HUD rendering here prevents gameplay graphics from bleeding
        # through the menu and reduces idle GPU/CPU load.
        if self.state == "MENU":
            self.draw_menu_overlay()
            pygame.mouse.set_visible(True)
            return

        # Camera Position & Orientation Matrix derived from body rotation matrix
        if self.camera_mode == "COCKPIT":
            cam_pos = self.player.pos + self.player.R @ np.array([0.0, 1.6, 2.8], dtype=np.float32)
            cam_R = self.player.R

        elif self.camera_mode == "CHASE":
            cam_offset = -self.player.forward * 36.0 + self.player.up * 8.5
            cam_pos = self.player.pos + cam_offset
            cam_R = self.player.R

        elif self.camera_mode == "TARGET":
            if self.target_enemy and self.target_enemy.health > 0:
                target_jet = self.target_enemy
                cam_offset = -target_jet.forward * 35.0 + target_jet.up * 8.0
                cam_pos = target_jet.pos + cam_offset
                cam_R = target_jet.R
            else:
                cam_offset = self.player.forward * 35.0 + self.player.up * 5.0
                cam_pos = self.player.pos + cam_offset
                cam_R = self.player.R

        elif self.camera_mode == "MISSILE_CAM":
            if len(self.missiles) > 0:
                latest_missile = self.missiles[-1]
                m_pitch = math.atan2(latest_missile.forward[1], math.sqrt(latest_missile.forward[0]**2 + latest_missile.forward[2]**2))
                m_yaw = math.atan2(latest_missile.forward[0], latest_missile.forward[2])
                
                cam_pos = latest_missile.pos - latest_missile.forward * 18.0 + np.array([0, 3.0, 0], dtype=np.float32)
                cam_R = self.renderer.get_rotation_matrix(m_pitch, m_yaw, 0.0)
            else:
                cam_offset = -self.player.forward * 36.0 + self.player.up * 8.5
                cam_pos = self.player.pos + cam_offset
                cam_R = self.player.R

        # 1. Sky Horizon, Sun Flare, Mountains, Runway, 3D Clouds
        self.renderer.draw_sky_and_ground(self.screen, cam_pos, cam_R, self.clouds)

        # 2. Render Player Jet (In non-cockpit views)
        if self.camera_mode != "COCKPIT":
            self.renderer.draw_3d_mesh(
                self.screen, self.renderer.jet_vertices, self.renderer.jet_faces,
                self.player.pos, self.player.R, cam_pos, cam_R,
                base_color=(150, 160, 175), afterburner=self.player.afterburner
            )
            self.renderer.draw_vector_nozzle_effect(
                self.screen, self.player.pos, self.player.R, cam_pos, cam_R,
                self.player.tvc_deflection_deg, self.player.afterburner,
                self.player.maneuver_mode_command
            )

        # 3. Render Enemy Fighter Jets
        for enemy in self.enemies:
            if enemy.health > 0:
                self.renderer.draw_3d_mesh(
                    self.screen, self.renderer.jet_vertices, self.renderer.jet_faces,
                    enemy.pos, enemy.R, cam_pos, cam_R,
                    base_color=(210, 60, 60), afterburner=enemy.afterburner
                )

        # 4. Render 3D Missiles
        for m in self.missiles:
            m_pitch = math.atan2(m.forward[1], math.sqrt(m.forward[0]**2 + m.forward[2]**2))
            m_yaw = math.atan2(m.forward[0], m.forward[2])
            m_R = self.renderer.get_rotation_matrix(m_pitch, m_yaw, 0.0)
            
            missile_color = (205, 215, 225) if m.missile_type == "LRM15" else (245, 245, 238)
            self.renderer.draw_3d_mesh(
                self.screen, self.renderer.missile_vertices, self.renderer.missile_faces,
                m.pos, m_R, cam_pos, cam_R, base_color=missile_color
            )

        # 5. Render Cannon Bullet Tracers
        for b in self.bullets:
            cp1 = self.renderer.world_to_camera_R(b.pos, cam_pos, cam_R)
            cp2 = self.renderer.world_to_camera_R(b.pos - b.vel * 0.03, cam_pos, cam_R)
            if cp1[2] > 1.0 and cp2[2] > 1.0:
                sp1 = self.renderer.project_point(cp1)
                sp2 = self.renderer.project_point(cp2)
                if sp1 and sp2:
                    color = (255, 255, 150) if b.owner_is_player else (255, 100, 100)
                    pygame.draw.line(self.screen, color, sp1, sp2, 2)

        # 6. Render Flares & Particles
        for f in self.flares:
            cp = self.renderer.world_to_camera_R(f.pos, cam_pos, cam_R)
            if cp[2] > 1.0:
                sp = self.renderer.project_point(cp)
                if sp:
                    pygame.draw.circle(self.screen, (255, 240, 180), sp, random.randint(4, 7))

        for p in self.particles:
            cp = self.renderer.world_to_camera_R(p.pos, cam_pos, cam_R)
            if cp[2] > 1.0:
                sp = self.renderer.project_point(cp)
                if sp:
                    alpha_size = int(p.size * (p.life / p.max_life))
                    if alpha_size > 0:
                        pygame.draw.circle(self.screen, p.color, sp, alpha_size)

        # 7. Render Cockpit HUD & Radar Overlay
        lock_progress = min(1.0, self.lock_timer / (0.55 if self.target_solution == "IR" else 1.15))
        self.hud.draw(
            self.screen, self.player, self.enemies, self.missiles,
            self.target_enemy, self.lock_state, lock_progress,
            self.camera_mode, self.warning_active, self.enemy_lock_state,
            self.wave_num, self.wave_banner_timer,
            self.target_solution, self.weapon_message if self.weapon_message_timer > 0.0 else ""
        )

        if self.state == "PLAYING" and self.mouse_flight_enabled:
            self.draw_mouse_flight_indicator()

        # Human G effects: peripheral blackout under sustained positive G and a
        # redout tint under excessive negative G.
        if self.state == "PLAYING":
            self.draw_g_effect_overlay()

        # 8. Render UI Overlays for Menus
        if self.state == "MENU":
            self.draw_menu_overlay()
        elif self.state == "PAUSED":
            self.draw_paused_overlay()
        elif self.state == "GAME_OVER":
            self.draw_game_over_overlay()
        elif self.state == "VICTORY":
            self.draw_victory_overlay()

        if self.state != "PLAYING":
            pygame.mouse.set_visible(True)

    def draw_mouse_flight_indicator(self):
        """Draws the virtual-stick neutral zone and current command marker."""
        centre = (self.width // 2, self.height // 2)
        mouse_pos = pygame.mouse.get_pos()
        dead_radius = max(18, int(min(self.width, self.height) * self.mouse_deadzone * 0.45))

        overlay = pygame.Surface((self.width, self.height), pygame.SRCALPHA)
        pygame.draw.circle(overlay, (120, 230, 255, 75), centre, dead_radius, 1)
        pygame.draw.line(overlay, (120, 230, 255, 70), centre, mouse_pos, 1)
        pygame.draw.circle(overlay, (120, 230, 255, 170), mouse_pos, 9, 2)
        pygame.draw.line(
            overlay, (120, 230, 255, 180),
            (mouse_pos[0] - 14, mouse_pos[1]),
            (mouse_pos[0] + 14, mouse_pos[1]), 1
        )
        pygame.draw.line(
            overlay, (120, 230, 255, 180),
            (mouse_pos[0], mouse_pos[1] - 14),
            (mouse_pos[0], mouse_pos[1] + 14), 1
        )
        self.screen.blit(overlay, (0, 0))

    def draw_g_effect_overlay(self):
        """Draws restrained blackout/redout feedback from pilot G loading."""
        blackout = float(getattr(self.player, "blackout_level", 0.0))
        redout = float(getattr(self.player, "redout_level", 0.0))
        if blackout <= 0.01 and redout <= 0.01:
            return

        overlay = pygame.Surface((self.width, self.height), pygame.SRCALPHA)
        if blackout > 0.01:
            # Darken the whole view, then strengthen the edge effect with frames.
            overlay.fill((0, 0, 0, int(150 * blackout)))
            frame_alpha = int(105 * blackout)
            max_border = int(min(self.width, self.height) * 0.22 * blackout)
            if max_border > 0:
                pygame.draw.rect(
                    overlay, (0, 0, 0, frame_alpha),
                    (0, 0, self.width, self.height), max_border
                )

        if redout > 0.01:
            red_layer = pygame.Surface((self.width, self.height), pygame.SRCALPHA)
            red_layer.fill((150, 0, 0, int(125 * redout)))
            overlay.blit(red_layer, (0, 0))

        self.screen.blit(overlay, (0, 0))

    def _draw_menu_nighttalon_silhouette(self, surface, centre, scale=1.0, phase=0.0):
        """Draws the original VX-27 Nighttalon planform used by the title screen."""
        cx, cy = centre
        cyan = (84, 238, 220)
        cyan_dim = (35, 112, 116)

        # Sensor rings and a slow radar sweep make the airframe presentation feel
        # like an active mission-planning display rather than a static clip-art box.
        for radius, alpha in ((122, 90), (92, 65), (62, 45)):
            ring = pygame.Surface((radius * 2 + 6, radius * 2 + 6), pygame.SRCALPHA)
            pygame.draw.circle(ring, (*cyan, alpha), (radius + 3, radius + 3), radius, 1)
            surface.blit(ring, (cx - radius - 3, cy - radius - 3))
        sweep_len = int(118 * scale)
        sweep_end = (
            cx + int(math.cos(phase) * sweep_len),
            cy + int(math.sin(phase) * sweep_len),
        )
        pygame.draw.line(surface, (50, 170, 155), (cx, cy), sweep_end, 1)

        # Original cranked-delta design with small foreplanes and a split tail.
        outer = [
            (0, -126), (13, -91), (24, -63), (42, -46),
            (66, -39), (46, -24), (56, -14), (126, 18),
            (105, 38), (61, 47), (82, 78), (49, 91),
            (28, 69), (21, 105), (0, 119),
            (-21, 105), (-28, 69), (-49, 91), (-82, 78),
            (-61, 47), (-105, 38), (-126, 18), (-56, -14),
            (-46, -24), (-66, -39), (-42, -46), (-24, -63),
            (-13, -91),
        ]
        poly = [(cx + int(x * scale), cy + int(y * scale)) for x, y in outer]
        pygame.draw.polygon(surface, (34, 49, 62), poly)
        pygame.draw.polygon(surface, cyan, poly, 2)

        # Centre fuselage, chine and wing-panel shading.
        body = [
            (0, -119), (17, -63), (25, -21), (22, 59),
            (12, 103), (0, 114), (-12, 103), (-22, 59),
            (-25, -21), (-17, -63),
        ]
        body_poly = [(cx + int(x * scale), cy + int(y * scale)) for x, y in body]
        pygame.draw.polygon(surface, (58, 73, 84), body_poly)
        pygame.draw.polygon(surface, (128, 158, 165), body_poly, 1)

        left_wing = [(-24, -22), (-118, 18), (-98, 34), (-39, 43), (-31, 15)]
        right_wing = [(24, -22), (118, 18), (98, 34), (39, 43), (31, 15)]
        for wing in (left_wing, right_wing):
            wing_poly = [(cx + int(x * scale), cy + int(y * scale)) for x, y in wing]
            pygame.draw.polygon(surface, (45, 62, 75), wing_poly)
            pygame.draw.polygon(surface, cyan_dim, wing_poly, 1)

        # Gold-tinted canopy.
        canopy = [(0, -76), (11, -51), (10, -17), (0, 1), (-10, -17), (-11, -51)]
        canopy_poly = [(cx + int(x * scale), cy + int(y * scale)) for x, y in canopy]
        pygame.draw.polygon(surface, (177, 121, 48), canopy_poly)
        pygame.draw.polygon(surface, (255, 214, 108), canopy_poly, 2)

        # Twin canted fins and two-dimensional exhaust nozzles.
        for side in (-1, 1):
            tail = [
                (side * 23, 48), (side * 52, 86),
                (side * 35, 94), (side * 18, 66),
            ]
            tail_poly = [(cx + int(x * scale), cy + int(y * scale)) for x, y in tail]
            pygame.draw.polygon(surface, (51, 67, 80), tail_poly)
            pygame.draw.polygon(surface, cyan, tail_poly, 1)

            nozzle = pygame.Rect(
                cx + int(side * 11 * scale) - int(7 * scale),
                cy + int(87 * scale),
                max(5, int(14 * scale)),
                max(7, int(21 * scale)),
            )
            pygame.draw.rect(surface, (17, 22, 28), nozzle)
            pygame.draw.rect(surface, (145, 157, 164), nozzle, 1)

        pygame.draw.circle(surface, (255, 220, 85), (cx, cy), 3)

    def draw_menu_overlay(self):
        """Draws the original, fully opaque Vector Dominion title screen."""
        base_w, base_h = 1280, 720
        menu = pygame.Surface((base_w, base_h)).convert()

        # Deep avionics gradient.
        top = (4, 11, 22)
        bottom = (5, 24, 31)
        for y in range(0, base_h, 4):
            t = y / base_h
            color = tuple(int(top[i] * (1.0 - t) + bottom[i] * t) for i in range(3))
            pygame.draw.rect(menu, color, (0, y, base_w, 4))

        # Layered technical grid. Major divisions are brighter than subdivisions.
        for x in range(0, base_w, 40):
            major = (x % 160 == 0)
            pygame.draw.line(menu, (23, 67, 78) if major else (13, 39, 49), (x, 0), (x, base_h), 1)
        for y in range(0, base_h, 40):
            major = (y % 160 == 0)
            pygame.draw.line(menu, (23, 67, 78) if major else (13, 39, 49), (0, y), (base_w, y), 1)

        ticks = pygame.time.get_ticks() / 1000.0
        scan_y = int((ticks * 42.0) % base_h)
        scan = pygame.Surface((base_w, 4), pygame.SRCALPHA)
        scan.fill((70, 235, 214, 22))
        menu.blit(scan, (0, scan_y))

        cyan = (91, 244, 222)
        cyan_dim = (47, 154, 155)
        white = (217, 232, 238)
        muted = (133, 164, 174)
        amber = (255, 211, 75)
        panel_fill = (7, 24, 31)

        # Header and identity.
        title = self.hud.title_font.render("VECTOR DOMINION", True, cyan)
        subtitle = self.hud.ui_large_font.render("TACTICAL AIR COMBAT SIMULATOR", True, white)
        kicker = self.hud.small_font.render("ORIGINAL FICTIONAL AIRFRAME // VX-27 NIGHTTALON", True, muted)
        menu.blit(title, (52, 30))
        menu.blit(subtitle, (58, 104))
        menu.blit(kicker, (60, 137))

        campaign = self.hud.font.render(
            f"CAMPAIGN  {MAX_WAVES:02d} WAVES   //   {ENEMIES_PER_WAVE} HOSTILES PER WAVE",
            True, amber
        )
        menu.blit(campaign, (base_w - campaign.get_width() - 52, 104))
        pygame.draw.line(menu, cyan_dim, (52, 158), (base_w - 52, 158), 2)

        # Reusable cut-corner panel.
        def panel(rect, label):
            pygame.draw.rect(menu, panel_fill, rect)
            pygame.draw.rect(menu, cyan_dim, rect, 2)
            pygame.draw.line(menu, cyan, rect.topleft, (rect.x + 28, rect.y), 3)
            pygame.draw.line(menu, cyan, rect.bottomright, (rect.right - 28, rect.bottom), 3)
            bar = pygame.Rect(rect.x + 14, rect.y + 12, rect.width - 28, 38)
            pygame.draw.rect(menu, (10, 37, 45), bar)
            pygame.draw.line(menu, cyan_dim, bar.bottomleft, bar.bottomright, 1)
            label_surf = self.hud.ui_large_font.render(label, True, cyan)
            menu.blit(label_surf, (bar.x + 12, bar.y + 6))

        left = pygame.Rect(50, 180, 455, 424)
        right = pygame.Rect(525, 180, 705, 424)
        panel(left, "AIRFRAME & MISSION")
        panel(right, "FLIGHT / WEAPON CONTROLS")

        # Airframe presentation.
        airframe_centre = (left.centerx, left.y + 205)
        self._draw_menu_nighttalon_silhouette(
            menu, airframe_centre, scale=0.94, phase=ticks * 0.65
        )
        tag = self.hud.font.render("VX-27  NIGHTTALON", True, amber)
        menu.blit(tag, (left.centerx - tag.get_width() // 2, left.y + 326))

        mission_lines = [
            ("ROLE", "AIR SUPERIORITY / INTERCEPT"),
            ("LOADOUT", "2x SRM-5  |  6x LRM-15  |  GX-20"),
            ("FLIGHT", "HIGH-ALPHA 2D TVC  |  9-10 G LIMIT"),
            ("OBJECTIVE", "CLEAR ALL HOSTILE WAVES"),
        ]
        for idx, (key, value) in enumerate(mission_lines):
            y = left.y + 350 + idx * 22
            k = self.hud.small_font.render(key, True, cyan)
            v = self.hud.small_font.render(value, True, white)
            menu.blit(k, (left.x + 22, y))
            menu.blit(v, (left.x + 104, y))

        # Compact keycap rows make the controls faster to scan.
        def key_row(x, y, key, description, key_width=72):
            key_rect = pygame.Rect(x, y, key_width, 24)
            pygame.draw.rect(menu, (9, 35, 42), key_rect)
            pygame.draw.rect(menu, cyan_dim, key_rect, 1)
            key_s = self.hud.small_font.render(key, True, cyan)
            desc_s = self.hud.small_font.render(description, True, white)
            menu.blit(key_s, (key_rect.centerx - key_s.get_width() // 2, y + 5))
            menu.blit(desc_s, (x + key_width + 14, y + 5))

        left_controls = [
            ("MOUSE", "Pitch / roll virtual stick"),
            ("W/S A/D", "Keyboard pitch / roll"),
            ("Q / E", "Rudder yaw"),
            ("SHIFT/CTRL", "Throttle up / down"),
            ("HOLD X", "Afterburner"),
            ("SPACE", "High-alpha 2D TVC (combine with X for MAX mode)"),
            ("HOLD H", "Recover combat altitude"),
            ("M", "Toggle mouse flight"),
        ]
        right_controls = [
            ("G", "GX-20 rotary cannon"),
            ("2 / RMB", "SRM-5 infrared missile"),
            ("1 / LMB", "LRM-15 active-radar missile"),
            ("F", "Deploy countermeasures"),
            ("R", "Reload weapons"),
            ("C / F1-F4", "Camera views"),
            ("F10", "Graphics quality"),
            ("ESC", "Pause / resume"),
        ]
        for idx, row in enumerate(left_controls):
            key_row(right.x + 22, right.y + 67 + idx * 35, *row, key_width=82)
        for idx, row in enumerate(right_controls):
            key_row(right.x + 356, right.y + 67 + idx * 35, *row, key_width=84)

        note_box = pygame.Rect(right.x + 20, right.bottom - 51, right.width - 40, 31)
        pygame.draw.rect(menu, (8, 34, 40), note_box)
        note = self.hud.small_font.render(
            "TIP  Return the cursor toward screen centre for neutral control.",
            True, (116, 204, 205)
        )
        menu.blit(note, (note_box.x + 12, note_box.y + 8))

        # Animated launch control.
        pulse = 0.5 + 0.5 * math.sin(ticks * 3.0)
        border = (
            220 + int(35 * pulse),
            170 + int(45 * pulse),
            45,
        )
        launch = pygame.Rect(446, 628, 388, 55)
        pygame.draw.rect(menu, (23, 31, 23), launch)
        pygame.draw.rect(menu, border, launch, 3)
        pygame.draw.line(menu, border, (launch.x + 18, launch.y + 8), (launch.right - 18, launch.y + 8), 1)
        launch_text = self.hud.ui_large_font.render("PRESS ENTER TO DEPLOY", True, amber)
        menu.blit(
            launch_text,
            (launch.centerx - launch_text.get_width() // 2,
             launch.centery - launch_text.get_height() // 2)
        )

        footer_left = self.hud.small_font.render(
            "VECTOR DOMINION FLIGHT SYSTEM // READY", True, cyan
        )
        footer_right = self.hud.small_font.render(
            "INDEPENDENT FICTIONAL WORK // NO REAL-WORLD AFFILIATION", True, muted
        )
        menu.blit(footer_left, (50, 694))
        menu.blit(footer_right, (base_w - footer_right.get_width() - 50, 694))

        if (self.width, self.height) == (base_w, base_h):
            self.screen.blit(menu, (0, 0))
        else:
            scaled = pygame.transform.smoothscale(menu, (self.width, self.height))
            self.screen.blit(scaled, (0, 0))

    def draw_paused_overlay(self):
        """Pause Screen Overlay."""
        overlay = pygame.Surface((self.width, self.height), pygame.SRCALPHA)
        overlay.fill((0, 0, 0, 160))

        txt = self.hud.warning_font.render("SIMULATOR PAUSED", True, (255, 220, 0))
        sub = self.hud.large_font.render("Press ESC to Resume", True, (255, 255, 255))

        overlay.blit(txt, (self.width // 2 - txt.get_width() // 2, self.height // 2 - 40))
        overlay.blit(sub, (self.width // 2 - sub.get_width() // 2, self.height // 2 + 20))
        self.screen.blit(overlay, (0, 0))

    def draw_game_over_overlay(self):
        """Game Over Screen."""
        overlay = pygame.Surface((self.width, self.height), pygame.SRCALPHA)
        overlay.fill((40, 0, 0, 220))

        txt = self.hud.warning_font.render("AIRCRAFT DESTROYED - MISSION FAILED", True, (255, 50, 50))
        score_txt = self.hud.large_font.render(f"Waves Survived: {self.wave_num} | Kills: {self.kills} | Score: {self.score}", True, (255, 255, 255))
        prompt = self.hud.large_font.render("Press 'R' or ENTER to Restart", True, (255, 230, 0))

        overlay.blit(txt, (self.width // 2 - txt.get_width() // 2, self.height // 2 - 60))
        overlay.blit(score_txt, (self.width // 2 - score_txt.get_width() // 2, self.height // 2 + 10))
        overlay.blit(prompt, (self.width // 2 - prompt.get_width() // 2, self.height // 2 + 70))
        self.screen.blit(overlay, (0, 0))

    def draw_victory_overlay(self):
        """Draws a fully English, full-screen tactical mission debrief."""
        base_w, base_h = 1280, 720
        debrief = pygame.Surface((base_w, base_h)).convert()

        # Opaque avionics background so the combat scene cannot distract from
        # the debrief. The subtle animated scan line keeps the screen alive.
        top = (3, 13, 23)
        bottom = (4, 31, 36)
        for y in range(0, base_h, 4):
            t = y / base_h
            color = tuple(int(top[i] * (1.0 - t) + bottom[i] * t) for i in range(3))
            pygame.draw.rect(debrief, color, (0, y, base_w, 4))

        for x in range(0, base_w, 40):
            major = (x % 160 == 0)
            pygame.draw.line(
                debrief,
                (22, 71, 76) if major else (11, 39, 44),
                (x, 0), (x, base_h), 1
            )
        for y in range(0, base_h, 40):
            major = (y % 160 == 0)
            pygame.draw.line(
                debrief,
                (22, 71, 76) if major else (11, 39, 44),
                (0, y), (base_w, y), 1
            )

        ticks = pygame.time.get_ticks() / 1000.0
        scan_y = int((ticks * 34.0) % base_h)
        scan = pygame.Surface((base_w, 5), pygame.SRCALPHA)
        scan.fill((78, 255, 218, 18))
        debrief.blit(scan, (0, scan_y))

        cyan = (83, 240, 218)
        cyan_dim = (43, 145, 148)
        green = (94, 255, 169)
        green_dim = (27, 112, 87)
        amber = (255, 211, 76)
        white = (221, 237, 241)
        muted = (133, 164, 174)
        panel_fill = (6, 25, 31)
        dark_fill = (5, 18, 24)

        # Header strip.
        pygame.draw.line(debrief, cyan_dim, (48, 72), (base_w - 48, 72), 2)
        system_lbl = self.hud.small_font.render(
            "VECTOR DOMINION // POST-MISSION DEBRIEF", True, cyan
        )
        campaign_lbl = self.hud.small_font.render(
            f"CAMPAIGN {MAX_WAVES:02d}/{MAX_WAVES:02d} // STATUS: COMPLETE", True, amber
        )
        debrief.blit(system_lbl, (52, 42))
        debrief.blit(campaign_lbl, (base_w - campaign_lbl.get_width() - 52, 42))

        # Completion emblem and main identity.
        pulse = 0.5 + 0.5 * math.sin(ticks * 2.6)
        emblem_centre = (150, 156)
        for radius, alpha in ((74, 40), (60, 70), (47, 115)):
            layer = pygame.Surface((radius * 2 + 8, radius * 2 + 8), pygame.SRCALPHA)
            pygame.draw.circle(
                layer, (*green, int(alpha + 22 * pulse)),
                (radius + 4, radius + 4), radius, 2
            )
            debrief.blit(layer, (emblem_centre[0] - radius - 4, emblem_centre[1] - radius - 4))

        # Winged check-mark insignia.
        left_wing = [(67, 150), (112, 126), (105, 147), (70, 169), (116, 160)]
        right_wing = [(233, 150), (188, 126), (195, 147), (230, 169), (184, 160)]
        pygame.draw.polygon(debrief, (23, 74, 69), left_wing)
        pygame.draw.polygon(debrief, (23, 74, 69), right_wing)
        pygame.draw.lines(debrief, green, False, left_wing, 2)
        pygame.draw.lines(debrief, green, False, right_wing, 2)
        pygame.draw.line(debrief, green, (126, 155), (144, 174), 7)
        pygame.draw.line(debrief, green, (144, 174), (178, 133), 7)

        title = self.hud.title_font.render("MISSION COMPLETE", True, green)
        subtitle = self.hud.ui_large_font.render("AIRSPACE SECURED", True, white)
        objective = self.hud.font.render(
            f"ALL {MAX_WAVES} HOSTILE WAVES HAVE BEEN NEUTRALIZED", True, muted
        )
        debrief.blit(title, (268, 102))
        debrief.blit(subtitle, (274, 178))
        debrief.blit(objective, (276, 217))

        # Mission result ribbon.
        ribbon = pygame.Rect(944, 104, 286, 108)
        pygame.draw.rect(debrief, (9, 39, 37), ribbon)
        pygame.draw.rect(debrief, green_dim, ribbon, 2)
        result_kicker = self.hud.small_font.render("OPERATIONAL RESULT", True, muted)
        result_value = self.hud.warning_font.render("SUCCESS", True, green)
        debrief.blit(result_kicker, (ribbon.x + 18, ribbon.y + 15))
        debrief.blit(result_value, (ribbon.centerx - result_value.get_width() // 2, ribbon.y + 43))

        # Reusable cut-corner panel.
        def draw_panel(rect, label):
            cut = 14
            points = [
                (rect.x + cut, rect.y), (rect.right, rect.y),
                (rect.right, rect.bottom - cut), (rect.right - cut, rect.bottom),
                (rect.x, rect.bottom), (rect.x, rect.y + cut),
            ]
            pygame.draw.polygon(debrief, panel_fill, points)
            pygame.draw.lines(debrief, cyan_dim, True, points, 2)
            pygame.draw.line(debrief, cyan, (rect.x + cut, rect.y), (rect.x + 90, rect.y), 3)
            label_s = self.hud.ui_large_font.render(label, True, cyan)
            debrief.blit(label_s, (rect.x + 20, rect.y + 14))
            pygame.draw.line(
                debrief, (24, 79, 83),
                (rect.x + 18, rect.y + 50), (rect.right - 18, rect.y + 50), 1
            )

        stats_panel = pygame.Rect(50, 270, 760, 300)
        status_panel = pygame.Rect(830, 270, 400, 300)
        draw_panel(stats_panel, "MISSION STATISTICS")
        draw_panel(status_panel, "AIRCRAFT STATUS")

        total_hostiles = max(1, MAX_WAVES * ENEMIES_PER_WAVE)
        confirmed_ratio = min(1.0, self.kills / total_hostiles)
        hull = max(0.0, min(100.0, float(self.player.health)))
        if confirmed_ratio >= 0.90 and hull >= 70.0:
            grade = "S"
            grade_text = "AIR DOMINANCE"
        elif confirmed_ratio >= 0.75 and hull >= 45.0:
            grade = "A"
            grade_text = "SUPERIOR PERFORMANCE"
        elif confirmed_ratio >= 0.50:
            grade = "B"
            grade_text = "MISSION EFFECTIVE"
        else:
            grade = "C"
            grade_text = "OBJECTIVE COMPLETE"

        # Four compact statistics cards.
        card_w = 166
        card_h = 98
        card_gap = 14
        card_x0 = stats_panel.x + 20
        card_y = stats_panel.y + 72
        stats = [
            ("WAVES CLEARED", f"{MAX_WAVES}/{MAX_WAVES}", green),
            ("CONFIRMED KILLS", f"{self.kills}", amber),
            ("MISSION SCORE", f"{self.score:,}", cyan),
            ("COMBAT GRADE", grade, green),
        ]
        for idx, (label, value, accent) in enumerate(stats):
            rect = pygame.Rect(card_x0 + idx * (card_w + card_gap), card_y, card_w, card_h)
            pygame.draw.rect(debrief, dark_fill, rect)
            pygame.draw.rect(debrief, (31, 82, 87), rect, 1)
            pygame.draw.line(debrief, accent, rect.topleft, (rect.x + 54, rect.y), 3)
            label_s = self.hud.small_font.render(label, True, muted)
            value_font = self.hud.warning_font if label == "COMBAT GRADE" else self.hud.large_font
            value_s = value_font.render(value, True, accent)
            debrief.blit(label_s, (rect.x + 12, rect.y + 13))
            debrief.blit(value_s, (rect.centerx - value_s.get_width() // 2, rect.y + 47))

        assessment_rect = pygame.Rect(stats_panel.x + 20, stats_panel.y + 188, stats_panel.width - 40, 86)
        pygame.draw.rect(debrief, (7, 31, 36), assessment_rect)
        pygame.draw.rect(debrief, green_dim, assessment_rect, 1)
        assessment_label = self.hud.small_font.render("COMMAND ASSESSMENT", True, muted)
        assessment_value = self.hud.ui_large_font.render(grade_text, True, green)
        assessment_note = self.hud.small_font.render(
            "Campaign objective achieved. Return to base for debrief and rearm.",
            True, white
        )
        debrief.blit(assessment_label, (assessment_rect.x + 16, assessment_rect.y + 12))
        debrief.blit(assessment_value, (assessment_rect.x + 16, assessment_rect.y + 32))
        debrief.blit(assessment_note, (assessment_rect.x + 16, assessment_rect.y + 63))

        # Aircraft condition and remaining stores.
        def status_row(y, label, value, value_color=white):
            label_s = self.hud.small_font.render(label, True, muted)
            value_s = self.hud.font.render(value, True, value_color)
            debrief.blit(label_s, (status_panel.x + 24, y))
            debrief.blit(value_s, (status_panel.right - value_s.get_width() - 24, y - 2))

        status_row(status_panel.y + 76, "HULL INTEGRITY", f"{hull:05.1f}%", green if hull >= 50 else amber)
        bar = pygame.Rect(status_panel.x + 24, status_panel.y + 102, status_panel.width - 48, 13)
        pygame.draw.rect(debrief, (18, 49, 53), bar)
        fill = pygame.Rect(bar.x, bar.y, int(bar.width * hull / 100.0), bar.height)
        if fill.width > 0:
            pygame.draw.rect(debrief, green if hull >= 50 else amber, fill)
        pygame.draw.rect(debrief, (47, 111, 113), bar, 1)

        status_row(status_panel.y + 137, "GX-20 AMMUNITION", str(self.player.cannon_ammo), cyan)
        status_row(status_panel.y + 170, "SRM-5 REMAINING", str(self.player.srm5_count), amber)
        status_row(status_panel.y + 203, "LRM-15 REMAINING", str(self.player.lrm15_count), cyan)
        status_row(status_panel.y + 236, "COUNTERMEASURES", str(self.player.flare_count), green)

        # Bottom action zone.
        action_bar = pygame.Rect(50, 598, 1180, 76)
        pygame.draw.rect(debrief, (6, 22, 27), action_bar)
        pygame.draw.rect(debrief, cyan_dim, action_bar, 2)
        pygame.draw.line(debrief, green, (50, 598), (280, 598), 3)
        restart = self.hud.ui_large_font.render("PRESS R OR ENTER TO FLY AGAIN", True, amber)
        restart_sub = self.hud.small_font.render(
            "A new campaign will reset score, weapons, aircraft health, and wave progress.",
            True, muted
        )
        debrief.blit(restart, (action_bar.centerx - restart.get_width() // 2, action_bar.y + 14))
        debrief.blit(restart_sub, (action_bar.centerx - restart_sub.get_width() // 2, action_bar.y + 48))

        footer_left = self.hud.small_font.render(
            "VECTOR DOMINION FLIGHT SYSTEM // MISSION ARCHIVED", True, cyan
        )
        footer_right = self.hud.small_font.render(
            "INDEPENDENT FICTIONAL WORK // NO REAL-WORLD AFFILIATION", True, muted
        )
        debrief.blit(footer_left, (50, 691))
        debrief.blit(footer_right, (base_w - footer_right.get_width() - 50, 691))

        if (self.width, self.height) == (base_w, base_h):
            self.screen.blit(debrief, (0, 0))
        else:
            scaled = pygame.transform.smoothscale(debrief, (self.width, self.height))
            self.screen.blit(scaled, (0, 0))

async def main():
    game = FighterJetSimulator()
    await game.run()


if __name__ == "__main__":
    asyncio.run(main())
