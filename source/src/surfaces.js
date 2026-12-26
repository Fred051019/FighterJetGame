// How far each control surface is turned: the PC version's fly-by-wire mixer (native/control_surfaces.py).
// Degrees. Positive: trailing edge down (tails, ailerons, flaps, nozzles), leading edge down, trailing edge right (rudders).
import { clamp } from './sim.js';
export const NAMES = ['stabR', 'stabL', 'ailR', 'ailL', 'flapR', 'flapL', 'lefR', 'lefL', 'rudR', 'rudL', 'nozUR', 'nozUL', 'nozLR', 'nozLL'];
const RATE = NAMES.map(n => ({ st: 90, ai: 110, fl: 60, le: 40, ru: 110, no: 60 })[n.slice(0, 2)]);
// landing flap, share of the flaps in rolling, rudders toe in on the ground
const SETUP = { F22: [22, .55], F16: [20, 1], F15: [30, 0], F35: [28, .6], F18: [32, .4, true] };

export function surfaces(j, dt, ground) {
  const [pull, roll, yaw] = j.stick || [0, 0, 0], k = ground ? 1 : clamp(Math.sqrt(9300 / Math.max(1, j.qd || 9300)), .42, 1), a = j.aoa || 0, [full, share, toe] = SETUP[j.key === 'EA18G' ? 'F18' : j.key], g = j.gear;
  const flap = full * g, stab = -20 * k * pull - (ground ? 0 : clamp(a * .12, -2, 4)), rr = 7 * k * roll, ail = 24 * k * roll, droop = flap * .45, lef = ground ? 2 * g : clamp(Math.max(12 * g, 1.25 * a), 0, 25), rud = 26 * k * yaw + (ground ? 0 : 5 * k * roll), t = toe && g > .5 ? 12 * g : 0;
  const w = [stab - rr, stab + rr, droop - ail, droop + ail, flap - ail * share, flap + ail * share, lef, lef, rud - t, rud + t, 0, 0, 0, 0];
  if (j.c.tvc) { const n = clamp(-(j.tv || 0) * 57.3 - 7 * k * pull, -20, 20), p = 6 * k * roll, b = j.ab ? 3 : -2; w[10] = n - p - b; w[11] = n + p - b; w[12] = n - p + b; w[13] = n + p + b; }
  const now = j.surf ??= w.slice(); for (let i = 0; i < 14; i++) now[i] += clamp(clamp(w[i], -32, 40) - now[i], -RATE[i] * dt, RATE[i] * dt); return now;
}
