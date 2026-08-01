import numpy as np
import pygame
import math
import random
import sys

WEB_BUILD = sys.platform == "emscripten"

from terrain import GRID_STEP, terrain_height_array, terrain_height_surface


class Renderer3D:
    """Lightweight software 3D renderer tuned for stable Pygame frame rates."""

    QUALITY_PRESETS = {
        # The browser build uses CPU surface drawing, so its PERFORMANCE preset
        # is intentionally lighter than the desktop fallback.
        "PERFORMANCE": {
            "terrain_range": 6 if WEB_BUILD else 8,
            "terrain_far": 6800.0 if WEB_BUILD else 8200.0,
            "cloud_limit": 10 if WEB_BUILD else 16,
        },
        "BALANCED": {"terrain_range": 10, "terrain_far": 10000.0, "cloud_limit": 24},
        "HIGH": {"terrain_range": 13, "terrain_far": 12500.0, "cloud_limit": 34},
    }

    def __init__(self, width, height, fov=75, quality="BALANCED"):
        self.width = width
        self.height = height
        self.center_x = width // 2
        self.center_y = height // 2
        self.fov_factor = self.width / (2.0 * math.tan(math.radians(fov / 2.0)))

        self.jet_vertices, self.jet_faces = self._build_vx27_nighttalon_mesh()
        self.missile_vertices, self.missile_faces = self._build_missile_mesh()
        self.sun_world_pos = np.array([10000.0, 12000.0, 20000.0], dtype=np.float32)

        # Expensive 2D assets are generated once instead of once per frame.
        self.sky_surface = self._build_sky_surface()
        self.sun_glow = self._build_sun_glow()
        self.cloud_sizes = (10, 16, 24, 36, 52, 76, 108, 144)
        self.cloud_sprites = self._build_cloud_sprites()

        # Terrain geometry is rebuilt only after the camera crosses a terrain cell.
        self.grid_step = GRID_STEP
        self._terrain_patch_key = None
        self._terrain_points = None
        self._terrain_tiles = None
        self.quality = "BALANCED"
        self.set_quality(quality)

    def set_quality(self, quality):
        quality = str(quality).upper()
        if quality not in self.QUALITY_PRESETS:
            quality = "BALANCED"
        changed = quality != getattr(self, "quality", None)
        self.quality = quality
        preset = self.QUALITY_PRESETS[quality]
        self.terrain_range = preset["terrain_range"]
        self.terrain_far = preset["terrain_far"]
        self.cloud_limit = preset["cloud_limit"]
        if changed:
            self._terrain_patch_key = None

    def cycle_quality(self):
        modes = ["BALANCED", "PERFORMANCE", "HIGH"]
        self.set_quality(modes[(modes.index(self.quality) + 1) % len(modes)])
        return self.quality

    def get_rotation_matrix(self, pitch, yaw, roll):
        cp, sp = math.cos(pitch), math.sin(pitch)
        cy, sy = math.cos(yaw), math.sin(yaw)
        cr, sr = math.cos(roll), math.sin(roll)
        r_yaw = np.array([[cy, 0, sy], [0, 1, 0], [-sy, 0, cy]], dtype=np.float32)
        r_pitch = np.array([[1, 0, 0], [0, cp, -sp], [0, sp, cp]], dtype=np.float32)
        r_roll = np.array([[cr, -sr, 0], [sr, cr, 0], [0, 0, 1]], dtype=np.float32)
        return r_yaw @ r_pitch @ r_roll

    def world_to_camera_R(self, world_pt, cam_pos, cam_R):
        return cam_R.T @ (world_pt - cam_pos)

    def project_point(self, cam_pt):
        x, y, z = cam_pt[0], cam_pt[1], cam_pt[2]
        if z <= 0.5:
            return None
        return (
            int(self.center_x + (x / z) * self.fov_factor),
            int(self.center_y - (y / z) * self.fov_factor),
        )

    def _build_sky_surface(self):
        surf = pygame.Surface((self.width, self.height))
        top = (12, 31, 76)
        bottom = (154, 190, 224)
        span = max(1, self.height - 1)
        for y in range(self.height):
            t = y / span
            col = tuple(int(top[i] * (1.0 - t) + bottom[i] * t) for i in range(3))
            pygame.draw.line(surf, col, (0, y), (self.width, y))
        try:
            return surf.convert()
        except pygame.error:
            return surf

    def _build_sun_glow(self):
        glow = pygame.Surface((220, 220), pygame.SRCALPHA)
        center = (110, 110)
        for radius, alpha in ((72, 18), (52, 30), (30, 72)):
            pygame.draw.circle(glow, (255, 230, 160, alpha), center, radius)
        try:
            return glow.convert_alpha()
        except pygame.error:
            return glow

    @staticmethod
    def _terrain_height_array(x, z):
        return terrain_height_array(x, z)

    def get_terrain_height(self, x, z):
        """Returns the same interpolated terrain height used by collision physics."""
        return terrain_height_surface(x, z, self.grid_step)

    def _make_cloud_sprite(self, radius, variant):
        rng = random.Random(1009 + variant * 7919 + radius * 131)
        pad = int(radius * 1.65)
        size = max(8, pad * 2)
        surf = pygame.Surface((size, size), pygame.SRCALPHA)
        cx = cy = size // 2

        # One haze base and a few opaque puffs are much cheaper than rebuilding
        # several transparent surfaces for every cloud every frame.
        pygame.draw.ellipse(
            surf,
            (225, 233, 244, 55),
            pygame.Rect(cx - int(radius * 1.25), cy - int(radius * 0.52),
                        int(radius * 2.5), int(radius * 1.04)),
        )
        for _ in range(5 + variant % 3):
            angle = rng.uniform(0.0, math.tau)
            dist = rng.uniform(0.0, radius * 0.50)
            bx = int(cx + math.cos(angle) * dist)
            by = int(cy + math.sin(angle) * dist * 0.42)
            br = max(2, int(radius * rng.uniform(0.36, 0.65)))
            pygame.draw.circle(surf, (239, 244, 250, rng.randint(125, 170)), (bx, by), br)
            pygame.draw.circle(
                surf,
                (255, 255, 255, 160),
                (bx - br // 4, by - br // 4),
                max(2, int(br * 0.55)),
            )
        try:
            return surf.convert_alpha()
        except pygame.error:
            return surf

    def _build_cloud_sprites(self):
        return {
            (variant, radius): self._make_cloud_sprite(radius, variant)
            for variant in range(6)
            for radius in self.cloud_sizes
        }

    def _cloud_sprite(self, cloud_pos, screen_radius):
        seed = int(cloud_pos[0] * 0.13 + cloud_pos[1] * 0.07 + cloud_pos[2] * 0.11)
        variant = seed % 6
        radius = min(self.cloud_sizes, key=lambda value: abs(value - screen_radius))
        return self.cloud_sprites[(variant, radius)]

    def _build_terrain_patch(self, center_ix, center_iz):
        r = self.terrain_range
        n = 2 * r + 2
        x_idx = np.arange(center_ix - r, center_ix + r + 2, dtype=np.float32)
        z_idx = np.arange(center_iz - r, center_iz + r + 2, dtype=np.float32)
        xx, zz = np.meshgrid(x_idx * self.grid_step, z_idx * self.grid_step, indexing="ij")
        yy = self._terrain_height_array(xx, zz)
        self._terrain_points = np.column_stack((xx.ravel(), yy.ravel(), zz.ravel())).astype(np.float32)

        tiles = []
        light = np.array([-0.45, 0.80, 0.38], dtype=np.float32)
        light /= np.linalg.norm(light)
        for ix in range(n - 1):
            for iz in range(n - 1):
                i00 = ix * n + iz
                i10 = (ix + 1) * n + iz
                i11 = (ix + 1) * n + iz + 1
                i01 = ix * n + iz + 1
                ids = (i00, i10, i11, i01)
                heights = self._terrain_points[list(ids), 1]
                avg_h = float(np.mean(heights))
                if avg_h > 285.0:
                    base = np.array([116.0, 120.0, 112.0], dtype=np.float32)
                elif avg_h > 175.0:
                    base = np.array([82.0, 99.0, 68.0], dtype=np.float32)
                else:
                    base = np.array([61.0, 94.0, 48.0], dtype=np.float32)

                p0 = self._terrain_points[i00]
                edge_a = self._terrain_points[i10] - p0
                edge_b = self._terrain_points[i01] - p0
                normal = np.cross(edge_b, edge_a)
                norm = float(np.linalg.norm(normal))
                if norm > 1e-6:
                    normal /= norm
                brightness = 0.72 + 0.34 * max(0.0, float(np.dot(normal, light)))
                lit = base * brightness
                tiles.append((ids, tuple(float(v) for v in lit)))

        self._terrain_tiles = tiles
        self._terrain_patch_key = (center_ix, center_iz, self.terrain_range)

    def _ensure_terrain_patch(self, cam_pos):
        center_ix = int(math.floor(float(cam_pos[0]) / self.grid_step))
        center_iz = int(math.floor(float(cam_pos[2]) / self.grid_step))
        key = (center_ix, center_iz, self.terrain_range)
        if key != self._terrain_patch_key:
            self._build_terrain_patch(center_ix, center_iz)

    def draw_sky_and_ground(self, surface, cam_pos, cam_R, clouds):
        # Cached sky gradient: previously hundreds of draw calls happened each frame.
        surface.blit(self.sky_surface, (0, 0))

        cp_sun = self.world_to_camera_R(self.sun_world_pos, cam_pos, cam_R)
        if cp_sun[2] > 1.0:
            sp_sun = self.project_point(cp_sun)
            if sp_sun and -80 <= sp_sun[0] <= self.width + 80 and -80 <= sp_sun[1] <= self.height + 80:
                surface.blit(self.sun_glow, (sp_sun[0] - 110, sp_sun[1] - 110))
                pygame.draw.circle(surface, (255, 250, 225), sp_sun, 16)

        # Vectorized terrain transform. Height and lighting are cached per terrain cell.
        self._ensure_terrain_patch(cam_pos)
        cam_points = (self._terrain_points - cam_pos) @ cam_R
        z = cam_points[:, 2]
        safe_z = np.where(z > 0.5, z, 1.0)
        sx = self.center_x + cam_points[:, 0] / safe_z * self.fov_factor
        sy = self.center_y - cam_points[:, 1] / safe_z * self.fov_factor

        terrain_draw = []
        haze = (145.0, 165.0, 145.0)
        margin = 100
        for ids, lit in self._terrain_tiles:
            z0, z1, z2, z3 = (float(z[i]) for i in ids)
            if z0 <= 3.0 or z1 <= 3.0 or z2 <= 3.0 or z3 <= 3.0:
                continue
            avg_z = (z0 + z1 + z2 + z3) * 0.25
            if avg_z > self.terrain_far:
                continue

            poly = [(int(sx[i]), int(sy[i])) for i in ids]
            xs = (poly[0][0], poly[1][0], poly[2][0], poly[3][0])
            ys = (poly[0][1], poly[1][1], poly[2][1], poly[3][1])
            if max(xs) < -margin or min(xs) > self.width + margin or max(ys) < -margin or min(ys) > self.height + margin:
                continue
            if avg_z > 5000.0 and (max(xs) - min(xs) < 2 or max(ys) - min(ys) < 2):
                continue

            fade = min(0.54, max(0.0, (avg_z - 2600.0) / 10500.0))
            color = tuple(
                int(max(0.0, min(255.0, lit[i] * (1.0 - fade) + haze[i] * fade)))
                for i in range(3)
            )
            terrain_draw.append((avg_z, poly, color))

        terrain_draw.sort(key=lambda item: item[0], reverse=True)
        for _, poly, color in terrain_draw:
            pygame.draw.polygon(surface, color, poly)

        self._draw_runway(surface, cam_pos, cam_R)
        self._draw_clouds(surface, cam_pos, cam_R, clouds)

    def _draw_runway(self, surface, cam_pos, cam_R):
        rw = np.array([
            [-60.0, 2.0, -500.0], [60.0, 2.0, -500.0],
            [60.0, 2.0, 3500.0], [-60.0, 2.0, 3500.0],
        ], dtype=np.float32)
        cp = (rw - cam_pos) @ cam_R
        if np.all(cp[:, 2] > 2.0):
            sp = [self.project_point(point) for point in cp]
            if all(point is not None for point in sp):
                pygame.draw.polygon(surface, (58, 60, 66), sp)
                pygame.draw.polygon(surface, (190, 192, 196), sp, 2)

        # Fewer dashes in performance mode.
        dash_step = 420 if self.quality == "PERFORMANCE" else 300
        for dash_z in range(0, 3200, dash_step):
            line = np.array([[0.0, 2.5, dash_z], [0.0, 2.5, dash_z + 130]], dtype=np.float32)
            cp_line = (line - cam_pos) @ cam_R
            if np.all(cp_line[:, 2] > 2.0):
                sp0 = self.project_point(cp_line[0])
                sp1 = self.project_point(cp_line[1])
                if sp0 and sp1:
                    pygame.draw.line(surface, (240, 240, 240), sp0, sp1, 2)

    def _draw_clouds(self, surface, cam_pos, cam_R, clouds):
        visible = []
        for cloud_pos, cloud_radius in clouds:
            cp = self.world_to_camera_R(cloud_pos, cam_pos, cam_R)
            depth = float(cp[2])
            if depth <= 80.0 or depth > 18000.0:
                continue
            sp = self.project_point(cp)
            if sp is None:
                continue
            radius = int((cloud_radius / depth) * self.fov_factor)
            if radius < 5:
                continue
            radius = min(144, radius)
            if sp[0] < -180 or sp[0] > self.width + 180 or sp[1] < -180 or sp[1] > self.height + 180:
                continue
            visible.append((depth, sp, radius, cloud_pos))

        # Keep the nearest useful clouds, then draw back-to-front for transparency.
        visible.sort(key=lambda item: item[0])
        visible = visible[:self.cloud_limit]
        visible.sort(key=lambda item: item[0], reverse=True)
        for _, sp, radius, cloud_pos in visible:
            sprite = self._cloud_sprite(cloud_pos, radius)
            rect = sprite.get_rect(center=sp)
            surface.blit(sprite, rect)

    def draw_3d_mesh(self, surface, vertices, faces, world_pos, obj_R, cam_pos, cam_R,
                     base_color=(150, 160, 175), wireframe=False, afterburner=False):
        # Cheap object-level cull before transforming every vertex.
        center_cp = self.world_to_camera_R(world_pos, cam_pos, cam_R)
        if center_cp[2] <= 0.8 or center_cp[2] > 14000.0:
            return
        center_sp = self.project_point(center_cp)
        if center_sp is not None:
            margin = 500
            if center_sp[0] < -margin or center_sp[0] > self.width + margin or center_sp[1] < -margin or center_sp[1] > self.height + margin:
                return

        world_vertices = vertices @ obj_R.T + world_pos
        cam_vertices = (world_vertices - cam_pos) @ cam_R
        render_faces = []
        for face, color_mod, special_type in faces:
            face_cam = cam_vertices[face]
            avg_z = float(np.mean(face_cam[:, 2]))
            if avg_z <= 1.0:
                continue
            screen_pts = [self.project_point(point) for point in face_cam]
            if any(point is None for point in screen_pts):
                continue

            if special_type == "CANOPY":
                color = (208, 166, 70)
            elif special_type == "CANOPY_DARK":
                color = (78, 86, 96)
            elif special_type == "DARK_TRIM":
                color = (58, 64, 74)
            elif special_type == "PANEL":
                color = [max(0, min(255, int(base_color[i] * color_mod * 0.82))) for i in range(3)]
            elif special_type == "EDGE":
                color = [max(0, min(255, int(base_color[i] * color_mod * 1.10))) for i in range(3)]
            elif special_type == "INTAKE":
                color = (24, 29, 34)
            elif special_type == "ENGINE":
                color = (42, 44, 52)
            elif special_type == "NOZZLE":
                color = (73, 74, 78)
            elif special_type == "AFTERBURNER":
                color = (255, 130, 20) if afterburner else (35, 38, 43)
            else:
                color = [max(0, min(255, int(base_color[i] * color_mod))) for i in range(3)]
            render_faces.append((avg_z, screen_pts, color))

        render_faces.sort(key=lambda item: item[0], reverse=True)
        for _, poly, color in render_faces:
            if wireframe:
                pygame.draw.polygon(surface, color, poly, 1)
            else:
                pygame.draw.polygon(surface, color, poly)
                pygame.draw.polygon(surface, (20, 25, 30), poly, 1)

    def draw_vector_nozzle_effect(self, surface, world_pos, obj_R, cam_pos, cam_R,
                                  deflection_deg, afterburner, maneuver_mode):
        """Draws two visibly deflecting rectangular nozzles and exhaust plumes.

        Positive deflection sends the exhaust upward; negative deflection sends it
        downward. This is pitch-only 2D vectoring, matching the simulation control
        model rather than granting fictional lateral thrust.
        """
        angle = math.radians(float(np.clip(deflection_deg, -32.0, 32.0)))
        exhaust_dir = np.array([0.0, math.sin(angle), -math.cos(angle)], dtype=np.float32)
        side = np.array([1.0, 0.0, 0.0], dtype=np.float32)
        vertical = np.array([0.0, math.cos(angle), math.sin(angle)], dtype=np.float32)

        overlay = pygame.Surface((self.width, self.height), pygame.SRCALPHA)
        for x in (1.02, -1.02):
            hinge = np.array([x, -0.08, -12.78], dtype=np.float32)
            exit_center = hinge + exhaust_dir * 0.72
            half_w = 0.55
            half_h = 0.28

            exit_local = [
                exit_center - side * half_w + vertical * half_h,
                exit_center + side * half_w + vertical * half_h,
                exit_center + side * half_w - vertical * half_h,
                exit_center - side * half_w - vertical * half_h,
            ]
            exit_world = [world_pos + obj_R @ point for point in exit_local]
            exit_cam = [self.world_to_camera_R(point, cam_pos, cam_R) for point in exit_world]
            exit_screen = [self.project_point(point) for point in exit_cam]
            if any(point is None for point in exit_screen):
                continue

            pygame.draw.polygon(overlay, (92, 94, 100, 230), exit_screen)
            pygame.draw.polygon(overlay, (185, 190, 195, 235), exit_screen, 2)

            # Hot exhaust remains subtle at military power, becomes long and bright
            # with afterburner, and is clearly visible while manoeuvre mode is held.
            if afterburner and maneuver_mode:
                plume_len = 10.2
                outer = (255, 105, 22, 180)
                inner = (105, 220, 255, 230)
            elif afterburner:
                plume_len = 8.2
                outer = (255, 122, 28, 150)
                inner = (110, 205, 255, 205)
            elif maneuver_mode:
                plume_len = 4.1
                outer = (255, 172, 70, 105)
                inner = (135, 215, 255, 165)
            else:
                plume_len = 2.0
                outer = (220, 150, 80, 45)
                inner = (120, 190, 235, 65)

            end_center = exit_center + exhaust_dir * plume_len
            end_half_w = half_w * (0.18 if afterburner else 0.28)
            end_half_h = half_h * 0.20
            plume_local = [
                exit_center - side * half_w + vertical * half_h * 0.75,
                exit_center + side * half_w + vertical * half_h * 0.75,
                end_center + side * end_half_w + vertical * end_half_h,
                end_center - side * end_half_w + vertical * end_half_h,
            ]
            plume_world = [world_pos + obj_R @ point for point in plume_local]
            plume_cam = [self.world_to_camera_R(point, cam_pos, cam_R) for point in plume_world]
            plume_screen = [self.project_point(point) for point in plume_cam]
            if any(point is None for point in plume_screen):
                continue
            pygame.draw.polygon(overlay, outer, plume_screen)

            inner_half_w = half_w * 0.48
            inner_end = end_center - exhaust_dir * (0.9 if afterburner else 0.5)
            inner_local = [
                exit_center - side * inner_half_w,
                exit_center + side * inner_half_w,
                inner_end + side * end_half_w * 0.55,
                inner_end - side * end_half_w * 0.55,
            ]
            inner_world = [world_pos + obj_R @ point for point in inner_local]
            inner_cam = [self.world_to_camera_R(point, cam_pos, cam_R) for point in inner_world]
            inner_screen = [self.project_point(point) for point in inner_cam]
            if not any(point is None for point in inner_screen):
                pygame.draw.polygon(overlay, inner, inner_screen)

        surface.blit(overlay, (0, 0))

    def _build_vx27_nighttalon_mesh(self):
        """Constructs a refined VX-27 mesh with realistic diamond wing, intakes and twin 2D nozzles."""
        verts = np.array([
            [0.0, 0.0, 17.2],       # 0 nose
            [0.0, 0.72, 13.1],      # 1 nose crown
            [1.65, 0.16, 12.1],     # 2 right chine
            [-1.65, 0.16, 12.1],    # 3 left chine
            [0.0, -0.78, 11.8],     # 4 nose belly

            [0.0, 1.80, 8.5],       # 5 canopy front apex
            [0.0, 1.92, 5.2],       # 6 canopy mid apex
            [0.0, 1.48, 2.7],       # 7 canopy rear apex
            [1.12, 0.92, 8.0],      # 8 canopy base front R
            [-1.12, 0.92, 8.0],     # 9 canopy base front L
            [1.35, 0.82, 4.2],      # 10 canopy base rear R
            [-1.35, 0.82, 4.2],     # 11 canopy base rear L

            [2.78, 0.18, 5.7],      # 12 intake lip R
            [-2.78, 0.18, 5.7],     # 13 intake lip L
            [1.55, -0.48, 5.0],     # 14 intake floor R
            [-1.55, -0.48, 5.0],    # 15 intake floor L
            [3.55, 0.18, 2.5],      # 16 wing root leading R
            [-3.55, 0.18, 2.5],     # 17 wing root leading L

            [10.65, 0.08, -1.8],    # 18 wing tip leading R
            [-10.65, 0.08, -1.8],   # 19 wing tip leading L
            [9.25, -0.04, -5.35],   # 20 wing tip trailing R
            [-9.25, -0.04, -5.35],  # 21 wing tip trailing L
            [3.35, 0.04, -7.75],    # 22 wing root trailing R
            [-3.35, 0.04, -7.75],   # 23 wing root trailing L

            [0.0, 1.18, -1.8],      # 24 center spine
            [0.0, 0.92, -6.5],      # 25 aft deck
            [0.0, -1.18, -4.3],     # 26 belly
            [2.25, 0.52, -6.4],     # 27 engine shoulder R
            [-2.25, 0.52, -6.4],    # 28 engine shoulder L

            [2.42, 0.86, -7.7],     # 29 fin root front R
            [-2.42, 0.86, -7.7],    # 30 fin root front L
            [4.70, 4.65, -10.6],    # 31 fin tip R
            [-4.70, 4.65, -10.6],   # 32 fin tip L
            [3.10, 1.20, -12.2],    # 33 fin root rear R
            [-3.10, 1.20, -12.2],   # 34 fin root rear L

            [3.05, 0.20, -8.55],    # 35 stab root front R
            [-3.05, 0.20, -8.55],   # 36 stab root front L
            [7.35, 0.02, -10.55],   # 37 stab tip front R
            [-7.35, 0.02, -10.55],  # 38 stab tip front L
            [6.10, -0.08, -12.65],  # 39 stab tip rear R
            [-6.10, -0.08, -12.65], # 40 stab tip rear L
            [1.95, 0.02, -13.5],    # 41 stab root rear R
            [-1.95, 0.02, -13.5],   # 42 stab root rear L

            [1.95, 0.48, -11.15],   # 43 nozzle top outer R
            [0.32, 0.40, -11.35],   # 44 nozzle top inner R
            [-0.32, 0.40, -11.35],  # 45 nozzle top inner L
            [-1.95, 0.48, -11.15],  # 46 nozzle top outer L
            [1.72, -0.58, -13.05],  # 47 nozzle lower outer R
            [0.35, -0.55, -13.25],  # 48 nozzle lower inner R
            [-0.35, -0.55, -13.25], # 49 nozzle lower inner L
            [-1.72, -0.58, -13.05], # 50 nozzle lower outer L
            [1.70, 0.32, -13.25],   # 51 exhaust rear top R
            [0.42, 0.28, -13.43],   # 52 exhaust rear inner R
            [-0.42, 0.28, -13.43],  # 53 exhaust rear inner L
            [-1.70, 0.32, -13.25],  # 54 exhaust rear top L

            [0.0, 0.25, -12.0],     # 55 central boat-tail
            [0.0, -0.50, -12.8],    # 56 central lower tail

            [2.20, 0.34, 0.0],      # 57 upper panel R
            [-2.20, 0.34, 0.0],     # 58 upper panel L
            [3.65, 0.14, -3.6],     # 59 wing panel R
            [-3.65, 0.14, -3.6],    # 60 wing panel L

            [3.04, 0.04, 5.35],     # 61 intake outer upper R
            [-3.04, 0.04, 5.35],    # 62 intake outer upper L
            [1.18, -0.28, 4.55],    # 63 intake inner lower R
            [-1.18, -0.28, 4.55],   # 64 intake inner lower L
            [2.62, 0.58, -2.35],    # 65 nacelle crest R
            [-2.62, 0.58, -2.35],   # 66 nacelle crest L
            [2.30, 0.46, -10.15],   # 67 nacelle aft R
            [-2.30, 0.46, -10.15],  # 68 nacelle aft L
            [0.0, 0.82, -9.25],     # 69 rear spine
            [0.0, -0.72, 0.20],     # 70 bay centre front
            [0.0, -0.78, -7.20],    # 71 bay centre rear
        ], dtype=np.float32)

        faces = [
            # Faceted nose and chines
            ([0, 1, 2], 1.08, "EDGE"),
            ([0, 3, 1], 1.08, "EDGE"),
            ([0, 2, 4], 0.78, "MAIN"),
            ([0, 4, 3], 0.78, "MAIN"),
            ([1, 5, 8, 2], 1.00, "MAIN"),
            ([1, 3, 9, 5], 1.00, "MAIN"),

            # Gold-smoke canopy with dark rear frame
            ([5, 6, 10, 8], 1.00, "CANOPY"),
            ([5, 9, 11, 6], 1.00, "CANOPY"),
            ([6, 7, 10], 1.00, "CANOPY_DARK"),
            ([6, 11, 7], 1.00, "CANOPY_DARK"),

            # Upper fuselage and intake shoulders
            ([8, 10, 16, 12], 0.95, "MAIN"),
            ([9, 13, 17, 11], 0.95, "MAIN"),
            ([10, 7, 24, 16], 0.93, "MAIN"),
            ([11, 17, 24, 7], 0.93, "MAIN"),
            ([2, 8, 12], 0.72, "DARK_TRIM"),
            ([3, 13, 9], 0.72, "DARK_TRIM"),
            ([12, 14, 16], 0.55, "ENGINE"),
            ([13, 17, 15], 0.55, "ENGINE"),
            ([4, 14, 15], 0.60, "MAIN"),
            ([4, 2, 14], 0.66, "MAIN"),
            ([4, 15, 3], 0.66, "MAIN"),

            # Diamond/trapezoidal main wings
            ([16, 18, 20, 22, 27], 0.98, "MAIN"),
            ([17, 28, 23, 21, 19], 0.98, "MAIN"),
            ([16, 57, 59, 22], 0.79, "PANEL"),
            ([17, 23, 60, 58], 0.79, "PANEL"),
            ([18, 20, 22, 16], 1.04, "EDGE"),
            ([17, 23, 21, 19], 1.04, "EDGE"),
            ([14, 16, 22, 26], 0.57, "MAIN"),
            ([15, 26, 23, 17], 0.57, "MAIN"),

            # Center fuselage and weapons-bay belly
            ([16, 24, 27, 22], 0.92, "MAIN"),
            ([17, 23, 28, 24], 0.92, "MAIN"),
            ([24, 25, 27], 0.82, "MAIN"),
            ([24, 28, 25], 0.82, "MAIN"),
            ([14, 26, 15], 0.52, "PANEL"),
            ([26, 22, 23], 0.52, "PANEL"),

            # Deep trapezoidal side intakes and central internal weapons bay
            ([12, 61, 63, 14], 1.00, "INTAKE"),
            ([13, 15, 64, 62], 1.00, "INTAKE"),
            ([14, 63, 70], 0.48, "PANEL"),
            ([15, 70, 64], 0.48, "PANEL"),
            ([70, 71, 26], 0.47, "PANEL"),
            ([14, 70, 26], 0.54, "MAIN"),
            ([15, 26, 70], 0.54, "MAIN"),

            # Canted twin vertical tails
            ([29, 31, 33], 1.00, "EDGE"),
            ([30, 34, 32], 1.00, "EDGE"),
            ([29, 33, 25], 0.88, "MAIN"),
            ([30, 25, 34], 0.88, "MAIN"),

            # Large all-moving horizontal stabilators
            ([35, 37, 39, 41], 0.91, "MAIN"),
            ([36, 42, 40, 38], 0.91, "MAIN"),
            ([35, 41, 39, 37], 1.04, "EDGE"),
            ([36, 38, 40, 42], 1.04, "EDGE"),

            # Raised twin engine nacelles and 2D rectangular nozzles
            ([16, 65, 27, 24], 0.90, "MAIN"),
            ([17, 24, 28, 66], 0.90, "MAIN"),
            ([65, 67, 43, 27], 0.48, "ENGINE"),
            ([66, 28, 46, 68], 0.48, "ENGINE"),
            ([25, 69, 67, 27], 0.76, "MAIN"),
            ([25, 28, 68, 69], 0.76, "MAIN"),
            ([27, 29, 33, 43], 0.45, "ENGINE"),
            ([28, 46, 34, 30], 0.45, "ENGINE"),
            ([25, 33, 55, 34], 0.70, "MAIN"),
            ([43, 44, 52, 51], 1.00, "NOZZLE"),
            ([45, 46, 54, 53], 1.00, "NOZZLE"),
            ([43, 51, 47], 0.75, "NOZZLE"),
            ([44, 48, 52], 0.75, "NOZZLE"),
            ([45, 53, 49], 0.75, "NOZZLE"),
            ([46, 50, 54], 0.75, "NOZZLE"),
            ([47, 48, 52, 51], 0.32, "AFTERBURNER"),
            ([49, 50, 54, 53], 0.32, "AFTERBURNER"),
            ([55, 44, 45], 0.54, "ENGINE"),
            ([56, 49, 48], 0.42, "ENGINE"),
        ]
        return verts, faces

    def _build_missile_mesh(self):
        """Constructs 3D mesh for AIM-9 Missile."""
        verts = np.array([
            [0.0, 0.0, 3.0],
            [0.3, 0.3, 2.0],
            [-0.3, 0.3, 2.0],
            [0.0, -0.3, 2.0],
            [0.3, 0.3, -2.0],
            [-0.3, 0.3, -2.0],
            [0.0, -0.3, -2.0],
            [1.2, 0.0, -2.2],
            [-1.2, 0.0, -2.2],
            [0.0, 1.2, -2.2],
        ], dtype=np.float32)

        faces = [
            ([0, 1, 2], 1.1, "MAIN"),
            ([0, 2, 3], 0.8, "MAIN"),
            ([0, 3, 1], 0.9, "MAIN"),
            ([1, 4, 5], 1.0, "MAIN"),
            ([1, 5, 2], 0.9, "MAIN"),
            ([4, 7, 6], 0.8, "MAIN"),
            ([5, 6, 8], 0.8, "MAIN"),
            ([4, 9, 5], 1.0, "MAIN"),
        ]
        return verts, faces
