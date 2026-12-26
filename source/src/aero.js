// Atmosphere, lift and drag curves, engine thrust. Same data and formulas as the PC version's aerodynamics.py (v4.4).
// SI units; angles in degrees where a name ends in Deg. Lift, drag and thrust tables: NASA TP-1538 (F-16 wind-tunnel data, 1979).
// Supersonic values are estimates tuned to the published top speeds; the other aircraft reuse the F-16 curve shapes, scaled in JETS.
export const G0 = 9.80665, KNOT = .514444, RHO0 = 1.225, RAD = Math.PI / 180;
const lerp = (x, xs, ys) => { if (x <= xs[0]) return ys[0]; for (let i = 1; i < xs.length; i++) if (x <= xs[i]) return ys[i - 1] + (ys[i] - ys[i - 1]) * (x - xs[i - 1]) / (xs[i] - xs[i - 1]); return ys[ys.length - 1]; };
const lim = (v, a, b) => v < a ? a : v > b ? b : v;

// International Standard Atmosphere: density and speed of sound. Temperature falls 6.5 K per km up to 11 km, pressure follows from dp = -rho g dh.
export function atmosphere(h) {
  h = Math.max(0, h); let T, p;
  if (h < 11000) { T = 288.15 - .0065 * h; p = 101325 * (T / 288.15) ** 5.2559; } else { T = 216.65; p = 22632 * Math.exp(-(h - 11000) / 6341.6); }
  return { rho: p / (287.05 * T), a: Math.sqrt(1.4 * 287.05 * T) };
}

// Body-axis force coefficients from -10 to 45 degrees, leading-edge flaps down (25) and up (0)
const CX25 = [-.0982, -.0784, -.0489, -.0066, .0490, .1072, .1283, .1300, .1536, .1605, .1552, .1382], CZ25 = [.692, .287, -.025, -.367, -.750, -1.112, -1.418, -1.658, -2.008, -2.200, -2.328, -2.311];
const CX0 = [-.0224, -.0196, -.0202, -.0033, .0099, .0224, .0221, .0278, .0301, .0305, .0328, .0309], CZ0 = [.725, .248, -.100, -.428, -.774, -1.139, -1.355, -1.650, -1.883, -2.077, -2.204, -2.208];
function attached(aDeg, M, o) {
  const a = lim(aDeg, -10, 45), flap = lim((1.38 * a + 1.45 - 6.335 * M * M) / 25, 0, 1), i = Math.min(10, (a + 10) / 5 | 0), k = (a + 10) / 5 - i, m = T => T[i] + (T[i + 1] - T[i]) * k;
  let x = m(CX0), z = m(CZ0); x += (m(CX25) - x) * flap; z += (m(CZ25) - z) * flap; const s = Math.sin(a * RAD), c = Math.cos(a * RAD);
  o.cl = x * s - z * c; o.cd = -x * c - z * s; return o;      // turned into wind axes: lift is square to the airflow, drag along it
}
const o1 = {}, o2 = {};
// CL(alpha) and CD(alpha) of one aircraft, stall included
export function liftDrag(c, aDeg, M, out = {}) {
  const crit = c.crit, inside = lim(aDeg, -15, crit); let { cl, cd } = attached(inside, M, o1);
  if (inside < -10) { cl += (inside + 10) * .045; cd += (-10 - inside) * .012; }
  if (aDeg > crit || aDeg < -15) {      // STALL: the flow separates, lift falls away within 6 degrees, drag grows like a flat plate's
    const A = Math.abs(aDeg), past = A - (aDeg >= 0 ? crit : 15); cl *= (1 - .4 * Math.min(1, past / 6)) * Math.max(0, Math.sin(2 * lim(A, 45, 90) * RAD)); cd = Math.max(cd * (1 + .03 * past), 2.05 * Math.sin(Math.min(90, A) * RAD) ** 2);
  }
  const f = lerp(M, [.92, 1.1, 1.4, 2, 2.5], [1, .92, .76, .52, .42]), wave = lerp(M, [.88, .96, 1.08, 1.4, 2, 2.5], [0, .25, 1, .92, .68, .56]);
  out.cl = cl * f * c.lift; out.cd = c.cd0 + .022 * c.wave * wave + Math.max(0, cd - attached(0, M, o2).cd) * c.ind * f; return out;      // CD = CD0 + wave drag + drag due to lift
}

const ALT = [0, 3048, 6096, 9144, 12192, 15240];
const IDLE = [[2824, 1890, 3069, 4492, 5916, 7562], [267, 111, 1535, 3358, 5026, 6783], [-4537, -3158, -1334, 1557, 4048, 6049], [-12010, -8451, -5782, -1099, 2669, 4893], [-16013, -6227, -2647, -1521, -890, 3114]];
const MIL = [[56401, 40699, 28080, 17970, 10987, 6227], [56089, 41420, 29401, 19082, 11565, 6939], [56223, 43764, 31536, 20728, 12632, 7384], [55111, 45263, 34472, 23663, 14456, 8585], [51953, 43804, 35806, 27133, 16902, 10275]];
const MAX = [[95276, 69834, 49929, 32573, 19727, 11565], [100970, 74993, 54488, 36269, 22240, 12610], [107820, 84112, 61204, 41300, 25354, 14300], [115959, 93742, 71057, 49440, 30513, 17570], [128485, 103723, 81398, 59977, 38440, 22494]];
function table(R, M, h) {
  const m = lim(M, .2, 1), i = Math.min(3, (m - .2) / .2 + 1e-9 | 0), k = (m - .2) / .2 - i, a = lerp(h, ALT, R[i]), b = lerp(h, ALT, R[i + 1]); let v = a + (b - a) * k;
  if (M > 1) v *= 1 + (lerp(M, [1, 1.4, 1.8, 2.1, 2.5], [1, 1.22, 1.38, 1.42, 1.3]) - 1) * Math.min(1, h / 10000); return v;
}
// Net thrust in newtons, throttle 0..1. Thin air feeds the engine less: about a third of the sea-level thrust is left at 9 km.
export function engineThrust(c, thr, ab, M, h) {
  if (ab) return c.wet * table(MAX, M, h) / 106000; const i = table(IDLE, M, h), m = table(MIL, M, h); return c.dry / 65256 * (i + (m - i) * lim(thr, 0, 1));
}
