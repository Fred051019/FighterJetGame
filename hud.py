import pygame
import math
import numpy as np

class HUD:
    """VX-27 Avionics Head-Up Display & Tactical Radar."""
    def __init__(self, width, height):
        self.width = width
        self.height = height
        self.center_x = width // 2
        self.center_y = height // 2
        self.hud_color = (40, 255, 100)   # Phosphor Green
        self.alert_color = (255, 50, 50)   # Red warning
        self.lock_color = (255, 200, 30)   # Locking yellow
        self.info_color = (100, 200, 255)  # Cyan info

        # Fonts. Use a Traditional-Chinese-capable system font for menu text.
        pygame.font.init()
        cjk_path = self._find_cjk_font()
        self.has_cjk_font = cjk_path is not None
        if cjk_path is not None:
            self.ui_font = pygame.font.Font(cjk_path, 17)
            self.ui_large_font = pygame.font.Font(cjk_path, 25)
            self.ui_font.set_bold(True)
            self.ui_large_font.set_bold(True)
        else:
            # English-only fallback is selected by main.py when no CJK font exists.
            self.ui_font = pygame.font.SysFont("Arial", 17, bold=True)
            self.ui_large_font = pygame.font.SysFont("Arial", 25, bold=True)

        self.small_font = pygame.font.SysFont("Consolas", 13, bold=True)
        self.font = pygame.font.SysFont("Consolas", 16, bold=True)
        self.large_font = pygame.font.SysFont("Consolas", 24, bold=True)
        self.warning_font = pygame.font.SysFont("Impact", 36)
        self.title_font = pygame.font.SysFont("Impact", 72)

    @staticmethod
    def _find_cjk_font():
        """Finds a Windows/macOS/Linux font capable of Traditional Chinese."""
        preferred_tokens = (
            "microsoftjhengheiui", "microsoftjhenghei", "notosanscjktc",
            "notosanstc", "sourcehansanstc", "pingfangtc", "heiti",
            "msyh", "simhei", "arialunicode"
        )
        try:
            available = pygame.font.get_fonts()
            normalized = {
                name: "".join(ch for ch in name.lower() if ch.isalnum())
                for name in available
            }
            for token in preferred_tokens:
                for name, compact in normalized.items():
                    if token in compact:
                        path = pygame.font.match_font(name)
                        if path:
                            return path
        except Exception:
            pass
        return None

    def draw(self, surface, player_jet, enemies, missiles, lock_target, lock_state, lock_progress, camera_mode, warning_active, enemy_lock_state, wave_num, wave_banner_timer, target_solution="NONE", weapon_message=""):
        """Main HUD Draw routine."""
        # 1. Cockpit HUD Overlay (F1 Cockpit View)
        if camera_mode == "COCKPIT":
            self._draw_pitch_ladder(surface, player_jet)
            self._draw_ground_direction_cue(surface, player_jet)
            self._draw_flight_path_marker(surface, player_jet)
            self._draw_airspeed_tape(surface, player_jet.speed)
            self._draw_altitude_tape(
                surface,
                player_jet.pos[1],
                getattr(player_jet, "radar_altitude", None),
                getattr(player_jet, "vertical_speed_mps", 0.0),
            )
            self._draw_compass_tape(surface, player_jet.yaw)
            self._draw_target_lock_reticle(surface, player_jet, lock_target, lock_state, lock_progress, target_solution)

        # 2. Universal Tactical Radar & Systems Display
        self._draw_tactical_radar(surface, player_jet, enemies, missiles, lock_target)
        self._draw_weapon_status(surface, player_jet)
        self._draw_gforce_and_throttle(surface, player_jet)

        # 3. Camera Mode Indicator
        cam_names = {
            "COCKPIT": "F1: COCKPIT HUD VIEW",
            "CHASE": "F2: TAIL CHASE 3D VIEW",
            "TARGET": "F3: TARGET TRACKING CAM",
            "MISSILE_CAM": "F4: MISSILE FOLLOW CAM"
        }
        cam_text = cam_names.get(camera_mode, camera_mode)
        cam_lbl = self.font.render(f"CAM: {cam_text} [C/F1-F4]", True, self.info_color)
        surface.blit(cam_lbl, (20, 20))

        enemy_track_count = int(getattr(player_jet, "enemy_track_count", 0))
        if enemy_track_count > 0:
            track_color = self.alert_color if enemy_lock_state != "NONE" else self.lock_color
            track_lbl = self.small_font.render(
                f"HOSTILE SENSOR TRACKS: {enemy_track_count}", True, track_color
            )
            surface.blit(track_lbl, (20, 45))

        # Wave Counter
        wave_lbl = self.large_font.render(f"WAVE {wave_num}", True, (255, 230, 80))
        surface.blit(wave_lbl, (self.width - 140, 20))

        # 4. Compact prioritized alert strip. Only one critical alert occupies
        # the forward view at a time instead of stacking several large banners.
        if warning_active:
            self._draw_compact_alert(
                surface, "MISSILE", "BREAK / FLARE", self.alert_color
            )
        elif player_jet.low_altitude_warning:
            self._draw_compact_alert(
                surface, "PULL UP", "LOW ALTITUDE", (255, 95, 40)
            )
        elif enemy_lock_state != "NONE":
            if enemy_lock_state == "LOCKED":
                self._draw_compact_alert(
                    surface, "LOCKED", "ENEMY MISSILE CUE", self.alert_color
                )
            else:
                self._draw_compact_alert(
                    surface, "RADAR TRACK", "HOSTILE SENSOR", self.lock_color
                )
        elif getattr(player_jet, "high_altitude_warning", False):
            recovery_active = getattr(player_jet, "recovery_assist_active", False)
            self._draw_compact_alert(
                surface,
                "RECOVERING" if recovery_active else "HIGH ALT",
                "H: DESCENT ASSIST" if not recovery_active else "WINGS LEVEL",
                self.info_color,
            )

        # 5. New-wave information is a small corner notice, not a sight-blocking banner.
        if wave_banner_timer > 0:
            self._draw_new_wave_notice(surface, wave_num)

        # 6. Reloading Status Banner
        if player_jet.reloading:
            self._draw_reloading_banner(surface, player_jet)

        if weapon_message:
            self._draw_weapon_message(surface, weapon_message)

    def _draw_pitch_ladder(self, surface, jet):
        """Draws Pitch Ladder & Artificial Horizon lines tilting with Roll."""
        pitch_deg = math.degrees(jet.pitch)
        roll_rad = jet.roll

        pixels_per_degree = 6.0
        pitch_y_offset = pitch_deg * pixels_per_degree

        # A strong, persistent zero-degree artificial horizon remains visible even
        # when real terrain is below the draw distance at very high altitude.
        horizon_y = pitch_y_offset
        if abs(horizon_y) <= 250:
            h_left = self._rotate_point(-150, horizon_y, roll_rad)
            h_right = self._rotate_point(150, horizon_y, roll_rad)
            hp1 = (self.center_x + h_left[0], self.center_y + h_left[1])
            hp2 = (self.center_x + h_right[0], self.center_y + h_right[1])
            pygame.draw.line(surface, (90, 235, 190), hp1, hp2, 3)
            horizon_lbl = self.small_font.render("HORIZON", True, (90, 235, 190))
            surface.blit(horizon_lbl, (hp1[0] - 58, hp1[1] - 8))

        for p in range(-60, 61, 10):
            if p == 0:
                continue
            ry = -(p * pixels_per_degree - pitch_y_offset)

            if abs(ry) > 220:
                continue

            width = 60
            gap = 20

            line_left = [(-width, ry), (-gap, ry)]
            line_right = [(gap, ry), (width, ry)]

            rot_left = [self._rotate_point(pt[0], pt[1], roll_rad) for pt in line_left]
            rot_right = [self._rotate_point(pt[0], pt[1], roll_rad) for pt in line_right]

            p1 = (self.center_x + rot_left[0][0], self.center_y + rot_left[0][1])
            p2 = (self.center_x + rot_left[1][0], self.center_y + rot_left[1][1])
            p3 = (self.center_x + rot_right[0][0], self.center_y + rot_right[0][1])
            p4 = (self.center_x + rot_right[1][0], self.center_y + rot_right[1][1])

            color = self.hud_color if p > 0 else (30, 180, 80)
            pygame.draw.line(surface, color, p1, p2, 2)
            pygame.draw.line(surface, color, p3, p4, 2)

            lbl = self.font.render(f"{abs(p)}", True, color)
            surface.blit(lbl, (p1[0] - 25, p1[1] - 8))

    def _draw_ground_direction_cue(self, surface, jet):
        """Shows the direction of world-down when no natural horizon is visible."""
        if (
            not getattr(jet, "high_altitude_warning", False)
            and abs(math.degrees(jet.pitch)) < 35.0
            and abs(math.degrees(jet.roll)) < 70.0
        ):
            return
        world_down = np.array([0.0, -1.0, 0.0], dtype=np.float32)
        screen_x = float(np.dot(world_down, jet.right))
        screen_y = float(-np.dot(world_down, jet.up))
        forward_component = float(np.dot(world_down, jet.forward))
        magnitude = math.hypot(screen_x, screen_y)

        color = (255, 215, 65)
        if magnitude > 0.08:
            ux = screen_x / magnitude
            uy = screen_y / magnitude
            distance = 185
            tip_x = int(self.center_x + ux * distance)
            tip_y = int(self.center_y + uy * distance)
            perp_x, perp_y = -uy, ux
            base_x = tip_x - int(ux * 20)
            base_y = tip_y - int(uy * 20)
            triangle = [
                (tip_x, tip_y),
                (base_x + int(perp_x * 9), base_y + int(perp_y * 9)),
                (base_x - int(perp_x * 9), base_y - int(perp_y * 9)),
            ]
            pygame.draw.polygon(surface, color, triangle, 2)
            lbl = self.small_font.render("GROUND", True, color)
            surface.blit(lbl, (tip_x - lbl.get_width() // 2, tip_y + 12))
        else:
            position_text = "GROUND AHEAD" if forward_component > 0.0 else "GROUND BEHIND"
            lbl = self.small_font.render(position_text, True, color)
            surface.blit(
                lbl,
                (self.center_x - lbl.get_width() // 2, self.center_y + 55),
            )

    def _draw_flight_path_marker(self, surface, jet):
        """Draws the actual velocity vector, not merely the fixed nose centre."""
        velocity_dir = np.asarray(
            getattr(jet, "velocity_dir", jet.forward), dtype=np.float32
        )
        velocity_dir /= max(1e-6, np.linalg.norm(velocity_dir))
        lateral = float(np.dot(velocity_dir, jet.right))
        vertical = float(np.dot(velocity_dir, jet.up))
        forward = max(0.25, float(np.dot(velocity_dir, jet.forward)))

        scale = 310.0 / forward
        offset_x = int(np.clip(lateral * scale, -235.0, 235.0))
        offset_y = int(np.clip(-vertical * scale, -190.0, 190.0))
        cx = self.center_x + offset_x
        cy = self.center_y + offset_y
        r = 10
        pygame.draw.circle(surface, self.hud_color, (cx, cy), r, 2)
        pygame.draw.line(surface, self.hud_color, (cx - r - 10, cy), (cx - r, cy), 2)
        pygame.draw.line(surface, self.hud_color, (cx + r, cy), (cx + r + 10, cy), 2)
        pygame.draw.line(surface, self.hud_color, (cx, cy - r - 8), (cx, cy - r), 2)

    def _draw_airspeed_tape(self, surface, speed_knots):
        """Airspeed ladder on left side."""
        x = self.center_x - 260
        y = self.center_y
        pygame.draw.rect(surface, self.hud_color, (x - 60, y - 100, 75, 200), 2)
        txt = self.large_font.render(f"{int(speed_knots)}", True, self.hud_color)
        surface.blit(txt, (x - 52, y - 10))

        label = self.font.render("KTS", True, self.hud_color)
        surface.blit(label, (x - 45, y - 120))

    def _draw_altitude_tape(self, surface, altitude_m, radar_altitude_m=None, vertical_speed_mps=0.0):
        """Altitude ladder on right side."""
        altitude_ft = altitude_m * 3.28084
        x = self.center_x + 260
        y = self.center_y
        pygame.draw.rect(surface, self.hud_color, (x - 15, y - 100, 85, 200), 2)

        txt = self.large_font.render(f"{int(altitude_ft)}", True, self.hud_color)
        surface.blit(txt, (x - 5, y - 10))

        label = self.font.render("ALT FT", True, self.hud_color)
        surface.blit(label, (x - 5, y - 120))

        if radar_altitude_m is not None:
            agl_ft = max(0.0, float(radar_altitude_m)) * 3.28084
            agl_color = (255, 95, 70) if agl_ft < 1000.0 else self.hud_color
            agl = self.small_font.render(f"AGL {int(agl_ft)} FT", True, agl_color)
            surface.blit(agl, (x - 5, y + 112))

        vertical_fpm = float(vertical_speed_mps) * 196.8504
        vs_color = (255, 210, 70) if abs(vertical_fpm) > 5000.0 else self.hud_color
        arrow = "UP" if vertical_fpm > 150.0 else ("DN" if vertical_fpm < -150.0 else "--")
        vs = self.small_font.render(
            f"V/S {arrow} {abs(int(vertical_fpm)):05d}", True, vs_color
        )
        surface.blit(vs, (x - 5, y + 132))

    def _draw_compass_tape(self, surface, yaw_rad):
        """Heading compass scale at top of HUD."""
        deg = (math.degrees(yaw_rad) + 360) % 360
        x = self.center_x
        y = 60

        pygame.draw.rect(surface, self.hud_color, (x - 120, y - 25, 240, 35), 2)
        pygame.draw.polygon(surface, self.hud_color, [(x, y + 10), (x - 6, y + 18), (x + 6, y + 18)])

        txt = self.large_font.render(f"{int(deg):03d}°", True, self.hud_color)
        surface.blit(txt, (x - 24, y - 20))

    def _draw_target_lock_reticle(self, surface, player, target, lock_state, lock_progress, target_solution="NONE"):
        """Draws Missile Lock-on Box & Distance around targeted enemy jet."""
        if not target or target.health <= 0:
            return

        vec_to_target = target.pos - player.pos
        dist = np.linalg.norm(vec_to_target)

        dot = np.dot(player.forward, vec_to_target / max(1.0, dist))
        if dot < 0.2:
            return

        dx = np.dot(player.right, vec_to_target / dist) * 800
        dy = -np.dot(player.up, vec_to_target / dist) * 800

        tx = int(self.center_x + dx)
        ty = int(self.center_y + dy)

        is_offscreen = not (50 < tx < self.width - 50 and 50 < ty < self.height - 50)
        tx = max(55, min(self.width - 55, tx))
        ty = max(75, min(self.height - 75, ty))

        color = self.hud_color
        if lock_state == "LOCKING":
            color = self.lock_color
        elif lock_state == "LOCKED":
            color = self.alert_color

        if is_offscreen:
            pygame.draw.circle(surface, color, (tx, ty), 14, 2)
            cue = self.font.render("RADAR CUE", True, color)
            surface.blit(cue, (tx - cue.get_width() // 2, ty + 18))
        else:
            box_size = 30
            pygame.draw.rect(surface, color, (tx - box_size//2, ty - box_size//2, box_size, box_size), 2)

        if lock_state == "LOCKING":
            r = int(60 * (1.0 - lock_progress) + 20)
            pygame.draw.circle(surface, self.lock_color, (tx, ty), r, 2)
        elif lock_state == "LOCKED":
            pygame.draw.circle(surface, self.alert_color, (tx, ty), 18, 2)
            lbl = self.font.render("LOCKED", True, self.alert_color)
            surface.blit(lbl, (tx - 24, ty - 32))

        dist_km = dist / 1000.0
        dist_lbl = self.font.render(f"{dist_km:.1f} KM", True, color)
        surface.blit(dist_lbl, (tx - 24, ty + 20))
        mode_text = "SRM-5 IR" if target_solution == "IR" else "LRM-15 RADAR"
        mode_lbl = self.font.render(mode_text, True, color)
        surface.blit(mode_lbl, (tx - mode_lbl.get_width() // 2, ty + 38))

    def _draw_tactical_radar(self, surface, player, enemies, missiles, selected_target=None):
        """2D Tactical Radar Screen in bottom left corner."""
        rx, ry = 110, self.height - 110
        radius = 80

        pygame.draw.circle(surface, (10, 35, 15, 200), (rx, ry), radius)
        pygame.draw.circle(surface, self.hud_color, (rx, ry), radius, 2)
        pygame.draw.circle(surface, (30, 100, 40), (rx, ry), radius // 2, 1)

        pygame.draw.line(surface, (30, 100, 40), (rx - radius, ry), (rx + radius, ry), 1)
        pygame.draw.line(surface, (30, 100, 40), (rx, ry - radius), (rx, ry + radius), 1)

        pygame.draw.polygon(surface, self.hud_color, [(rx, ry - 6), (rx - 4, ry + 4), (rx + 4, ry + 4)])

        radar_range = 60000.0

        for enemy in enemies:
            if enemy.health <= 0: continue
            rel_pos = enemy.pos - player.pos
            cos_y = math.cos(-player.yaw)
            sin_y = math.sin(-player.yaw)

            dx = rel_pos[0] * cos_y - rel_pos[2] * sin_y
            dz = rel_pos[0] * sin_y + rel_pos[2] * cos_y

            px = int(rx + (dx / radar_range) * radius)
            py = int(ry - (dz / radar_range) * radius)

            if (px - rx)**2 + (py - ry)**2 <= radius**2:
                if enemy is selected_target:
                    pygame.draw.rect(surface, self.lock_color, (px - 6, py - 6, 12, 12), 2)
                    pygame.draw.circle(surface, self.lock_color, (px, py), 3)
                else:
                    pygame.draw.rect(surface, self.alert_color, (px - 3, py - 3, 6, 6))

        for m in missiles:
            rel_pos = m.pos - player.pos
            cos_y = math.cos(-player.yaw)
            sin_y = math.sin(-player.yaw)

            dx = rel_pos[0] * cos_y - rel_pos[2] * sin_y
            dz = rel_pos[0] * sin_y + rel_pos[2] * cos_y

            px = int(rx + (dx / radar_range) * radius)
            py = int(ry - (dz / radar_range) * radius)

            if (px - rx)**2 + (py - ry)**2 <= radius**2:
                pygame.draw.circle(surface, (255, 180, 0), (px, py), 3)

        label = self.font.render("RADAR 60KM", True, self.hud_color)
        surface.blit(label, (rx - 45, ry + radius + 5))

    def _draw_weapon_status(self, surface, player):
        """Displays health, repair state, gun, missiles, flares, and reload status."""
        x = self.width - 225
        y = self.height - 220
        width = 205
        height = 205

        pygame.draw.rect(surface, (15, 30, 20), (x, y, width, height))
        pygame.draw.rect(surface, self.hud_color, (x, y, width, height), 2)

        max_health = max(1.0, getattr(player, 'max_health', 100.0))
        hp_pct = max(0.0, min(1.0, player.health / max_health))
        hp_color = self.hud_color if hp_pct > 0.4 else self.alert_color
        pygame.draw.rect(surface, hp_color, (x + 10, y + 15, int(185 * hp_pct), 12))
        pygame.draw.rect(surface, self.hud_color, (x + 10, y + 15, 185, 12), 1)

        hp_txt = self.font.render(f"HULL: {int(player.health)}%", True, (255, 255, 255))

        if getattr(player, 'healing_active', False):
            repair_text = f"AUTO REPAIR: +{player.health_regen_rate:.0f}/s"
            repair_color = (100, 255, 170)
        elif player.health < max_health and player.health > 0:
            repair_text = f"REPAIR IN: {player.repair_countdown:.1f}s"
            repair_color = (255, 220, 90)
        else:
            repair_text = "AUTO REPAIR: READY"
            repair_color = (130, 190, 150)

        repair_txt = self.small_font.render(repair_text, True, repair_color)
        gun_txt = self.font.render(f"GUN 20MM [G]  : {player.cannon_ammo}", True, self.hud_color)
        aim9_txt = self.font.render(f"SRM-5  [RMB] : {player.srm5_count}", True, (255, 210, 80))
        aim120_txt = self.font.render(f"LRM-15[LMB] : {player.lrm15_count}", True, self.info_color)
        flr_txt = self.font.render(f"FLARE         : {player.flare_count}", True, self.hud_color)
        rld_txt = self.font.render("[R] RELOAD WEAPONS", True, (255, 230, 0))

        surface.blit(hp_txt, (x + 12, y + 32))
        surface.blit(repair_txt, (x + 12, y + 53))
        surface.blit(gun_txt, (x + 10, y + 76))
        surface.blit(aim9_txt, (x + 10, y + 100))
        surface.blit(aim120_txt, (x + 10, y + 124))
        surface.blit(flr_txt, (x + 10, y + 148))
        surface.blit(rld_txt, (x + 10, y + 176))

    def _draw_gforce_and_throttle(self, surface, player):
        """G-force counter and Throttle bar."""
        bx, by = self.center_x - 100, self.height - 40
        pygame.draw.rect(surface, (20, 30, 20), (bx, by, 200, 16))
        pygame.draw.rect(surface, self.hud_color, (bx, by, 200, 16), 2)

        th_width = int(200 * (player.throttle / 100.0))
        th_color = (255, 140, 0) if player.afterburner else self.hud_color
        pygame.draw.rect(surface, th_color, (bx, by, th_width, 16))

        th_str = "AFTERBURNER" if player.afterburner else f"THR: {int(player.throttle)}%"
        txt = self.font.render(th_str, True, (255, 255, 255))
        surface.blit(txt, (bx + 40, by - 20))

        if player.g_force >= 9.2 or player.g_force <= -2.4:
            g_color = (255, 70, 60)
        elif player.g_limiter_active or player.g_force >= 7.5:
            g_color = (255, 220, 60)
        else:
            g_color = self.hud_color

        g_txt = self.font.render(f"G: {player.g_force:+.1f}", True, g_color)
        surface.blit(g_txt, (bx - 88, by - 5))

        status_y = by - 23
        if player.g_limiter_active:
            limiter_txt = self.small_font.render("G LIMIT", True, (255, 220, 60))
            surface.blit(limiter_txt, (bx - 88, status_y))

        if getattr(player, "maneuver_mode_command", False):
            aoa = float(getattr(player, "angle_of_attack_deg", 0.0))
            if getattr(player, "tvc_boost_active", False):
                label = f"MAX TVC + A/B  AOA {aoa:02.0f}°"
                tvc_color = (255, 145, 45)
            else:
                label = f"HIGH-ALPHA TVC  AOA {aoa:02.0f}°"
                tvc_color = (255, 205, 75) if getattr(player, "high_alpha_active", False) else (100, 220, 255)
            tvc_txt = self.small_font.render(label, True, tvc_color)
            surface.blit(tvc_txt, (bx - 156, status_y - 17))
        elif getattr(player, "thrust_vectoring_active", False):
            tvc_txt = self.small_font.render("2D TVC", True, (100, 220, 255))
            surface.blit(tvc_txt, (bx - 88, status_y - 17))

        stamina_txt = self.small_font.render(
            f"PILOT: {int(player.pilot_stamina * 100):02d}%", True, g_color
        )
        surface.blit(stamina_txt, (bx + 210, by - 3))

    def _draw_weapon_message(self, surface, message):
        """Small confirmation chip near the lower HUD centre."""
        lbl = self.font.render(message, True, (255, 235, 100))
        width = lbl.get_width() + 20
        rect = pygame.Rect(self.center_x - width // 2, self.height - 66, width, 26)
        pygame.draw.rect(surface, (14, 24, 20), rect)
        pygame.draw.rect(surface, (255, 215, 65), rect, 1)
        surface.blit(lbl, (rect.centerx - lbl.get_width() // 2, rect.y + 5))

    def _draw_compact_alert(self, surface, title, detail, color):
        """Draw one slim high-priority alert without covering the aiming area."""
        title_s = self.font.render(title, True, (255, 255, 255))
        detail_s = self.small_font.render(detail, True, color)
        width = max(180, title_s.get_width() + detail_s.get_width() + 42)
        width = min(width, 330)
        rect = pygame.Rect(self.center_x - width // 2, 96, width, 28)
        pygame.draw.rect(surface, (18, 22, 24), rect)
        pygame.draw.rect(surface, color, rect, 2)
        pygame.draw.polygon(
            surface,
            color,
            [(rect.x + 8, rect.centery), (rect.x + 14, rect.y + 7), (rect.x + 14, rect.bottom - 7)],
        )
        surface.blit(title_s, (rect.x + 22, rect.y + 5))
        detail_x = rect.right - detail_s.get_width() - 9
        surface.blit(detail_s, (detail_x, rect.y + 7))

    def _draw_new_wave_notice(self, surface, wave_num):
        """Compact new-wave notice below the wave counter."""
        text = self.small_font.render(f"NEW CONTACTS // WAVE {wave_num}", True, self.info_color)
        width = text.get_width() + 16
        rect = pygame.Rect(self.width - width - 16, 52, width, 24)
        pygame.draw.rect(surface, (10, 30, 44), rect)
        pygame.draw.rect(surface, self.info_color, rect, 1)
        surface.blit(text, (rect.x + 8, rect.y + 5))

    def _draw_reloading_banner(self, surface, player):
        """Compact reload progress indicator at the lower-right edge."""
        width = 230
        rect = pygame.Rect(self.width - width - 18, self.height - 58, width, 28)
        pygame.draw.rect(surface, (24, 24, 12), rect)
        pygame.draw.rect(surface, (255, 200, 0), rect, 1)

        progress = 1.0 - (player.reload_timer / player.reload_duration)
        progress = max(0.0, min(1.0, progress))
        fill_width = int((width - 4) * progress)
        pygame.draw.rect(
            surface,
            (110, 82, 8),
            (rect.x + 2, rect.bottom - 6, fill_width, 4),
        )
        lbl = self.font.render("RELOADING", True, (255, 245, 205))
        pct = self.small_font.render(f"{int(progress * 100):02d}%", True, (255, 220, 70))
        surface.blit(lbl, (rect.x + 8, rect.y + 4))
        surface.blit(pct, (rect.right - pct.get_width() - 8, rect.y + 6))

    def _rotate_point(self, x, y, angle_rad):
        """Rotates a 2D point around origin (0,0)."""
        cos_a = math.cos(angle_rad)
        sin_a = math.sin(angle_rad)
        rx = x * cos_a - y * sin_a
        ry = x * sin_a + y * cos_a
        return (rx, ry)
