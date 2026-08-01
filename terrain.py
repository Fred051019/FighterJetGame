"""Shared terrain-height functions used by both rendering and collision physics.

Keeping one terrain model prevents the visible mountains and the physical ground
from disagreeing. Heights are bilinearly interpolated between the same vertices
used by the software renderer.
"""

from __future__ import annotations

import math
import numpy as np

GRID_STEP = 520.0


def terrain_height_array(x, z):
    """Return terrain vertex heights for scalar or NumPy array coordinates."""
    x_arr = np.asarray(x, dtype=np.float64)
    z_arr = np.asarray(z, dtype=np.float64)
    height = (
        np.sin(x_arr * 0.00075) * np.cos(z_arr * 0.00090) * 220.0
        + np.sin((x_arr + z_arr) * 0.00032) * 130.0
        + np.cos((x_arr - 1.7 * z_arr) * 0.00021) * 90.0
    )
    return np.maximum(0.0, height).astype(np.float32)


def terrain_vertex_height(x: float, z: float) -> float:
    """Return the exact height at one terrain-grid vertex."""
    return float(terrain_height_array(float(x), float(z)))


def terrain_height_surface(x: float, z: float, grid_step: float = GRID_STEP) -> float:
    """Approximate the rendered ground surface by bilinear interpolation.

    The renderer samples the analytic terrain function only at grid vertices and
    fills polygons between them. Collision therefore uses those same four vertex
    heights instead of the unsampled analytic function, which avoids visual and
    physical ground mismatches.
    """
    x = float(x)
    z = float(z)
    step = float(grid_step)

    ix = math.floor(x / step)
    iz = math.floor(z / step)
    x0 = ix * step
    z0 = iz * step
    x1 = x0 + step
    z1 = z0 + step

    tx = (x - x0) / step
    tz = (z - z0) / step

    h00 = terrain_vertex_height(x0, z0)
    h10 = terrain_vertex_height(x1, z0)
    h01 = terrain_vertex_height(x0, z1)
    h11 = terrain_vertex_height(x1, z1)

    h0 = h00 * (1.0 - tx) + h10 * tx
    h1 = h01 * (1.0 - tx) + h11 * tx
    return h0 * (1.0 - tz) + h1 * tz
