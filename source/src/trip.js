// Return to base or carrier: route, landing, taxi, rearming, take-off. Same procedure as the PC version's recovery.py.
import * as THREE from 'three';
import * as A from './assets.js';
import { loading, MISSILE } from './world.js';
import { V, clamp, ARM } from './sim.js';

export const smooth = t => { t = clamp(t, 0, 1); return t * t * (3 - 2 * t); };
const KN = .5144, wrap = a => Math.atan2(Math.sin(a), Math.cos(a));
// map points are [x, n] with n = north (-z); headings are clockwise from north
const dir = c => [Math.sin(c), Math.cos(c)];

export function dubins(a, ca, b, cb, R, step) {
  let best = null; const c = (p, h, s) => [p[0] + s * R * Math.cos(h), p[1] - s * R * Math.sin(h)];      // s=1: right turn
  for (const s1 of [1, -1]) for (const s2 of [1, -1]) {
    const p = c(a, ca, s1), q = c(b, cb, s2), dx = q[0] - p[0], dn = q[1] - p[1], D = Math.hypot(dx, dn), th = Math.atan2(dx, dn); let h;
    if (s1 === s2) { if (D < 1e-6) continue; h = th; } else { if (D < 2 * R) continue; h = th + s1 * Math.asin(2 * R / D); }
    const m = v => ((v % 6.283185307) + 6.283185307) % 6.283185307, d1 = m(s1 * (h - ca)), d2 = m(s2 * (cb - h)), L = s1 === s2 ? D : Math.sqrt(D * D - 4 * R * R), T = R * (d1 + d2) + L;
    if (!best || T < best.T) best = { T, s1, s2, d1, d2, L, h };
  }
  const { s1, s2, d1, d2, L, h } = best, P = [], arc = (p, h0, s, d) => { const o = c(p, h0, s), n = Math.max(1, Math.ceil(d * R / step)); for (let i = 0; i <= n; i++) { const g = h0 + s * d * i / n; P.push([o[0] - s * R * Math.cos(g), o[1] + s * R * Math.sin(g)]); } return P[P.length - 1]; };
  let e = arc(a, ca, s1, d1); const f = dir(h), n = Math.max(1, Math.ceil(L / step)); for (let i = 1; i <= n; i++) P.push([e[0] + f[0] * L * i / n, e[1] + f[1] * L * i / n]); arc(P[P.length - 1], h, s2, d2); return P;
}
function rounded(pts, rad) {
  const out = [pts[0]];
  for (let i = 1; i < pts.length - 1; i++) {
    const b = pts[i], u = [pts[i - 1][0] - b[0], pts[i - 1][1] - b[1]], v = [pts[i + 1][0] - b[0], pts[i + 1][1] - b[1]], lu = Math.hypot(...u), lv = Math.hypot(...v), k = Math.min(rad, lu * .5, lv * .5);
    const p = [b[0] + u[0] / lu * k, b[1] + u[1] / lu * k], q = [b[0] + v[0] / lv * k, b[1] + v[1] / lv * k]; for (let j = 0; j <= 12; j++) { const t = j / 12; out.push([0, 1].map(m => (1 - t) ** 2 * p[m] + 2 * t * (1 - t) * b[m] + t * t * q[m])); }
  }
  out.push(pts[pts.length - 1]); return out;
}
class Track {
  constructor(P) {
    this.P = P.filter((p, i) => !i || Math.hypot(p[0] - P[i - 1][0], p[1] - P[i - 1][1]) > 1e-3); this.s = [0]; const h = [];
    for (let i = 1; i < this.P.length; i++) { const a = this.P[i - 1], b = this.P[i]; this.s.push(this.s[i - 1] + Math.hypot(b[0] - a[0], b[1] - a[1])); let c = Math.atan2(b[0] - a[0], b[1] - a[1]); if (h.length) c = h[h.length - 1] + wrap(c - h[h.length - 1]); h.push(c); }
    this.len = this.s[this.s.length - 1]; this.h = this.P.map((_, i) => i === 0 ? h[0] : i === h.length ? h[i - 1] : (h[i - 1] + h[i]) / 2);
  }
  _at(s) { s = clamp(s, 0, this.len); let a = 0, b = this.s.length - 1; while (b - a > 1) { const m = a + b >> 1; this.s[m] <= s ? a = m : b = m; } return [a, (s - this.s[a]) / Math.max(1e-6, this.s[b] - this.s[a])]; }
  pos(s) { const [i, t] = this._at(s), a = this.P[i], b = this.P[i + 1]; return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; }
  chi(s) { const [i, t] = this._at(s); return this.h[i] + (this.h[i + 1] - this.h[i]) * t; }
  bend(s, w) { const a = Math.max(0, s - w), b = Math.min(this.len, s + w); return (this.chi(b) - this.chi(a)) / Math.max(1, b - a); }
}

export const site = {
  base(y) { return { name: '基地', ship: false, y: y + .42, chi: 0, glide: 3 / 57.3, final: 3400, touch: [0, -800], spot: [-292, -100], spotChi: -Math.PI / 2, launch: [0, 205], launchChi: 0 }; },
  ship() {
    const l = A.index.lane, c = l.angle, at = (x, z) => [x * Math.cos(c) + z * Math.sin(c) + l.origin[0], -x * Math.sin(c) + z * Math.cos(c) + l.origin[1]], [a, b] = l.cat;
    return { name: '航母', ship: true, y: l.deck + .05, chi: c, glide: 3.5 / 57.3, final: 3300, touch: at(0, -44), wire: -38, at, spot: [-6, 66], spotChi: 0, launch: a, launchChi: Math.atan2(b[0] - a[0], b[1] - a[1]), run: Math.hypot(b[0] - a[0], b[1] - a[1]),
      lane: p => { const x = p.x - l.origin[0], z = -p.z - l.origin[1]; return [x * Math.cos(c) - z * Math.sin(c), x * Math.sin(c) + z * Math.cos(c)]; } };
  },
};

const NAMES = { TRANSIT: '返航', FINAL: '進場', ROLL: '著陸', IN: '滑行', REARM: '掛彈', OUT: '滑行', LINE: '就位', TAKEOFF: '起飛', GUIDE: '手動進場', READY: '等待起飛' };
export class Trip {
  constructor(G) { this.G = G; this.phase = null; this.auto = true; this.hook = 0; this.fresh = null; }
  get site() { return this.G.site; }
  get label() { return NAMES[this.phase] || ''; }
  get flying() { return this.phase === 'TRANSIT' || this.phase === 'FINAL' || this.phase === 'TAKEOFF'; }
  get ground() { return ['ROLL', 'IN', 'REARM', 'OUT', 'LINE', 'READY'].includes(this.phase); }
  get computer() { return this.phase && this.phase !== 'GUIDE' && this.phase !== 'READY'; }
  get safe() { return this.ground || this.phase === 'TRANSIT' || this.phase === 'TAKEOFF' || (this.phase === 'FINAL' && this.left < 3000) || (this.phase === 'GUIDE' && this.g && this.g.along < 3500 && Math.abs(this.g.side) < 300 && this.G.player.speed < 260); }
  set(p) { this.phase = p; this.t = 0; this.G.onPhase?.(p); }
  gear() { const j = this.G.player; if (this.ground) return 1; if (this.phase === 'FINAL') return this.left < this.site.final - 500 ? 1 : 0; if (this.phase === 'TAKEOFF') return j.pos.y - 3 - this.site.y < 25 ? 1 : 0; if (this.phase === 'GUIDE') return this.g && this.g.along < 5200 && (this.g.along > -400 || (!this.site.ship && this.g.along > -1800 && j.pos.y - this.site.y < 60)) ? 1 : 0; return 0; }      // stays down over the whole runway, for a long float

  start(auto) {
    const G = this.G, j = G.player, S = this.site; this.auto = auto; j.abCmd = false; if (!auto) { this.set('GUIDE'); G.say('跟著綠色方框進場，油門收到 150 節附近'); return; }
    const chi = Math.atan2(j.vd.x, -j.vd.z), f = dir(S.chi), ip = [S.touch[0] - f[0] * S.final, S.touch[1] - f[1] * S.final], T = this.track = new Track(dubins([j.pos.x, -j.pos.z], chi, ip, S.chi, 2300, 25));
    // height profile: glide slope at the end, clear of the ground on the way
    const n = this.hn = Math.ceil(T.len / 100) + 1, H = [], gate = S.y + 3 + (S.final - (S.ship ? 0 : 130)) * Math.tan(S.glide); for (let i = 0; i < n; i++) { const s = i * T.len / (n - 1), p = T.pos(s), k = smooth(s / T.len); let y = j.pos.y * (1 - k) + gate * k; const edge = smooth((T.len - s) / 3500); H.push(Math.max(y, (G.world.height(p[0], -p[1]) + 320) * edge + gate * (1 - edge) * (edge < 1 ? 1 : 0))); }
    H[n - 1] = gate; const ds = T.len / (n - 1), mx = .28 * ds; for (let i = n - 2; i >= 0; i--) H[i] = Math.max(H[i], H[i + 1] - mx * 2); for (let k = 0; k < 6; k++) for (let i = 1; i < n - 1; i++) H[i] = Math.max(H[i], (H[i - 1] + H[i + 1]) / 2 * .5 + H[i] * .5); H[0] = j.pos.y;
    this.H = H; this.s = 0; this.v = j.speed * j.scale; this.bank = 0; this.y0 = j.pos.y; this.gam = j.vd.y; this.set('TRANSIT'); G.say(`電腦操控，返回${S.name}`);
  }
  height(s) { const u = clamp(s / this.track.len, 0, 1) * (this.hn - 1), i = Math.min(this.hn - 2, u | 0); return this.H[i] + (this.H[i + 1] - this.H[i]) * (u - i); }
  cancel() { if (this.phase === 'GUIDE') { this.set(null); return; } if (this.phase !== 'TRANSIT' && this.phase !== 'FINAL') return false; this.release('返航取消，由你操控'); return true; }
  release(text) { const j = this.G.player; j.speed = Math.max(this.phase === 'FINAL' ? 170 : 240, j.speed); j.scale = this.v / j.speed > .8 ? 1 : clamp(this.v / j.speed, KN, 1); j.thr = .8; this.G.setThrottle(.8); this.set(null); this.G.say(text); }
  skip() { if (this.phase === 'TRANSIT') { this.s = Math.max(this.s, this.track.len - 900); this.v = 130; } else if (this.phase === 'IN' || this.phase === 'OUT') this.s = Math.max(this.s, this.track.len - 12); else if (this.phase === 'REARM') this.t = Math.max(this.t, this.total - .8); else return; this.G.cut = .35; }

  pose(x, n, y, chi, pitch, bank, dt) {
    const j = this.G.player, w = this.phase === 'LINE' ? smooth(2 - this.t) : 0;      // before take-off the pilot moves every surface once
    if (dt > 0) j.stick = w ? [Math.sin(this.t * 4) * w, Math.sin(this.t * 5.3) * w, Math.sin(this.t * 3.1) * w] : this.ground ? [this.nose > .01 && this.phase === 'READY' ? .5 : 0, 0, 0] : [clamp((pitch - (this.p1 ?? pitch)) / dt * 6, -1, 1), clamp((bank - (this.b1 ?? bank)) / dt * 1.4, -1, 1), 0]; this.p1 = pitch; this.b1 = bank;
    j.pos.set(x, y, -n); const e = new THREE.Euler(pitch, -chi, -bank, 'YXZ'); j.q.setFromEuler(e); j.axes(); const f = dir(chi); j.vd.set(f[0] * Math.cos(this.gam || 0), Math.sin(this.gam || 0), -f[1] * Math.cos(this.gam || 0)); j.speed = Math.max(0, this.v / KN); j.scale = KN; j.gf = 1; j.aoa = 0; j.black = 0; j.pr = j.rr = j.yr = j.path = 0; j.lim = ''; j.stalled = false; j.tr = 0; j.tv = this.phase === 'LINE' ? Math.sin(this.t * 4) * .3 * smooth(2 - this.t) : 0;
  }
  update(dt) {
    if (!this.phase) return false; const G = this.G, j = G.player, S = this.site; this.t += dt; const f = dir(S.chi);
    this.hook += ((S.ship && (this.phase === 'FINAL' || (this.phase === 'GUIDE' && this.g?.along < 4000) || (this.phase === 'ROLL' && this.t < 4)) ? 1 : 0) - this.hook) * Math.min(1, dt * 1.5);
    if (this.phase === 'GUIDE') { this.g = this.guide(); if (this.g.along < -1500 && this.g.along > -6000 && !this.warned) { this.warned = 1; G.say('重飛：繞一圈再進場'); } if (this.g.along > 2000) this.warned = 0; return false; }
    if (this.phase === 'TRANSIT') {
      const T = this.track, left = T.len - this.s, vr = j.c.vref * KN, lim = Math.min(470, Math.sqrt(vr * vr * 1.1 + 2 * 13 * Math.max(0, left - 200))); this.v += clamp(lim - this.v, -26 * dt, 18 * dt); this.s += this.v * dt; j.burn *= .9;
      const p = T.pos(this.s), k = T.bend(this.s + this.v * .5, 90), y = this.height(this.s), fade = Math.exp(-this.t * .8), Y = y; const g = Math.atan2(this.height(this.s + 60) - this.height(this.s - 60), 120), want = clamp(Math.atan(k * this.v * this.v / 9.81), -1.05, 1.05); this.bank += (want - this.bank) * Math.min(1, 1.6 * dt); this.gam += (g - this.gam) * Math.min(1, 1.5 * dt);
      this.pose(p[0], p[1], Y, T.chi(this.s), this.gam + .035 + .05 * (1 - clamp(this.v / 200, 0, 1)) + fade * 0, this.bank, dt); if (this.s >= T.len) { this.left = S.final - (this.s - T.len); this.set('FINAL'); G.say(S.ship ? '進場，尾鉤放下' : '進場，起落架放下'); } return true;
    }
    if (this.phase === 'FINAL') {
      const vr = j.c.vref * KN; this.v += clamp(vr - this.v, -9 * dt, 3 * dt); this.left -= this.v * dt; const d = Math.max(0, this.left), flare = S.ship ? 0 : smooth(1 - d / 260), slope = Math.tan(S.glide); let y = S.y + 3 + d * slope; if (!S.ship) y = S.y + 3 + (d > 260 ? (d - 130) * slope : slope * d * d / 520);
      this.bank *= 1 - Math.min(1, 2 * dt); this.gam = -S.glide * (1 - flare); const w = Math.sin(this.t * .9) * .012 * clamp(d / 800, 0, 1); this.pose(S.touch[0] - f[0] * this.left, S.touch[1] - f[1] * this.left, y, S.chi, .065 + flare * .06 + (S.ship ? .04 : 0), this.bank + w, dt); if (this.left <= 0) this.touch(); return true;
    }
    if (this.phase === 'ROLL') {
      if (S.ship) { const L = 88; this.v = Math.max(0, this.v - this.dec * dt); this.s += this.v * dt; const nose = .1 * Math.exp(-this.t * 3); this.pose(this.p0[0] + f[0] * this.s, this.p0[1] + f[1] * this.s, S.y + 3, S.chi, nose - .02 * smooth(this.v / 40), 0, dt); if (this.v <= 0 && this.t > 3.2) this.taxiIn(); return true; }
      this.v = Math.max(18, this.v - (this.t > 1.2 ? this.dec : 1) * dt); this.s += this.v * dt; const k = smooth(this.s / 260), p = [this.p0[0] * (1 - k) + S.touch[0] * k, this.p0[1] + this.s]; this.pose(p[0], p[1], S.y + 3, S.chi, .12 * (1 - smooth((this.t - .8) / 2)), 0, dt); if (this.v <= 18.1 || p[1] > this.exit - 75) this.taxiIn(); return true;
    }
    if (this.phase === 'IN' || this.phase === 'OUT') {
      const T = this.track, w = S.ship ? 2 : 6, vm = S.ship ? 4.5 : 25; let lim = vm; for (let q = 0; q < 14; q++) { const d = q * (S.ship ? 1 : 8), k = Math.abs(T.bend(this.s + d, w)), side = S.ship ? 3 : 3.4; lim = Math.min(lim, Math.sqrt(side / Math.max(k, 1e-4) + 2 * 2.2 * d)); } lim = Math.min(lim, Math.sqrt(2 * 1.6 * Math.max(0, T.len - this.s) + .04));
      this.v += clamp(lim - this.v, -4 * dt, 2.2 * dt); this.s += this.v * dt; const p = T.pos(this.s); this.gam = 0; this.pose(p[0], p[1], S.y + 3, T.chi(this.s), 0, clamp(-T.bend(this.s, w) * this.v * this.v * .006, -.03, .03), dt);
      if (this.s >= T.len - .15) { this.v = 0; if (this.phase === 'IN') this.rearm(); else { this.set('LINE'); G.say(S.ship ? '彈射器就位' : '對正跑道'); } } return true;
    }
    if (this.phase === 'REARM') { this._crew(dt); if (this.t >= this.total) { this.fresh = null; G.refill(); this.taxiOut(); } return true; }
    if (this.phase === 'LINE') { j.thr = 1; if (this.auto && this.t > (S.ship ? 1.9 : 1)) j.burn += (1 - j.burn) * Math.min(1, 4 * dt); if (this.t > (S.ship ? 3.2 : 2)) { if (this.auto) { this.s = 0; this.v = 0; this.set('TAKEOFF'); G.audio.play('burner_light', .8); } else { this.ready(); } } return true; }
    if (this.phase === 'TAKEOFF') { this._takeoff(dt); return true; }
    if (this.phase === 'READY') return this._ready(dt);
  }
  // hand-flown take-off: full throttle rolls (or fires the catapult), the stick lifts the nose
  ready() { const S = this.site, j = this.G.player; this.s = 0; this.v = 0; this.gam = 0; this.nose = 0; this.set('READY'); this.G.setThrottle(0); j.thr = 0; this.pose(S.launch[0], S.launch[1], S.y + 3, S.launchChi, 0, 0, 0); j.gear = 1; }
  _ready(dt) {
    const S = this.site, G = this.G, j = G.player, go = j.thr >= .85 || j.abCmd, vr = j.c.vrot * KN; if (S.ship) { if (go && !this.fired) { this.wait = (this.wait || 0) + dt; if (this.wait > .8) { this.fired = true; G.audio.play('burner_light', 1); G.say('彈射！'); } } else if (!this.fired) this.wait = 0; }
    if (S.ship ? this.fired : j.thr > .05 || this.v > 0) this.v += (S.ship ? vr * vr * 1.12 / (2 * S.run) : j.roll0()) * dt; this.v = Math.max(0, this.v); this.s += this.v * dt;
    if (this.v > vr * .94) this.nose = clamp(this.nose + (G.input.y > .1 || this.v > vr * 1.12 || (S.ship && this.s > S.run - 12) ? .16 : -.1) * dt, 0, .2);
    const f = dir(S.launchChi); this.pose(S.launch[0] + f[0] * this.s, S.launch[1] + f[1] * this.s, S.y + 3, S.launchChi, this.nose, 0, dt); j.burn += ((go ? 1 : 0) - j.burn) * Math.min(1, 4 * dt);
    if (!S.ship && this.s > 1240 - S.launch[1] + 120) { G.playerDown('衝出跑道'); return true; }
    if ((this.nose > .1 && this.v >= vr * 1.02) || (S.ship && this.s > S.run + 3)) { this.fired = false; this.wait = 0; j.vd.set(j.f.x, .035, j.f.z).normalize(); j.speed = this.v / KN; j.scale = KN; j.path = 0; this.set(null); G.airborne(); } return true;
  }
  _takeoff(dt) {
    const S = this.site, G = this.G, j = G.player, vr = j.c.vrot * KN, f = dir(S.launchChi); j.burn += (1 - j.burn) * Math.min(1, 4 * dt); const air = this.air || 0;
    this.v += (S.ship && this.s < S.run ? vr * vr * 1.1 / (2 * S.run) : air ? 7 : (j.thr = 1, j.abCmd = true, j.roll0())) * dt; this.s += this.v * dt; if (!this.air && (S.ship ? this.s > S.run : this.v > vr * 1.05)) { this.air = 1e-3; this.alt = 0; this.gam = 0; }
    const rot = S.ship ? smooth((this.s - S.run + 6) / 60) : smooth((this.v / vr - .93) / .16); if (this.air) { this.air += dt; this.gam += ((S.ship ? .13 : .16) - this.gam) * Math.min(1, dt * .9); this.alt += this.v * Math.sin(this.gam) * dt; if (S.ship && this.air < 1.2) this.alt -= 1.2 * dt; } else this.gam = 0;
    this.pose(S.launch[0] + f[0] * this.s, S.launch[1] + f[1] * this.s, S.y + 3 + (this.alt || 0), S.launchChi, rot * .19, 0, dt); if (this.alt > 170) { this.air = 0; this.alt = 0; j.speed = Math.max(260, j.speed); j.scale = this.v / j.speed; this.G.setThrottle(1); this.set(null); G.airborne(); }
  }
  touch() {      // wheels on the runway or deck, either way of flying
    const G = this.G, j = G.player, S = this.site, p = [j.pos.x, -j.pos.z]; this.p0 = p; this.s = 0; if (this.phase === 'GUIDE') this.v = j.speed * j.scale; this.gam = 0; G.audio.play('tyre', 1); for (let i = 0; i < 10; i++) G.world.puff(V(j.pos.x + (i & 1 ? 1.6 : -1.6), S.y + .3, j.pos.z + 2), V((Math.random() - .5) * 6, 2, 8), 1.6, [.8, .8, .8], .5, .5, 3.5);
    if (S.ship) { this.dec = this.v * this.v / (2 * 86); G.say('鉤住攔阻索'); } else { this.exit = [-520, 120, 700, 1188].find(e => e - 80 - p[1] > 60 && (this.v ** 2 - 324) / (2 * (e - 80 - p[1])) < 5.2) ?? 1188; this.dec = Math.min(8, Math.max(2.5, (this.v ** 2 - 324) / (2 * Math.max(80, this.exit - 80 - p[1])))); G.say('著陸'); } j.thr = 0; this.set('ROLL');
  }
  taxiIn() { const j = this.G.player, S = this.site, p = [j.pos.x, -j.pos.z]; this.track = new Track(S.ship ? dubins(p, S.chi, S.spot, S.spotChi, 9.5, 1) : rounded([p, [0, this.exit], [-180, this.exit], [-180, S.spot[1]], S.spot], 42)); this.s = 0; this.set('IN'); }
  taxiOut() { const S = this.site, [x, n] = S.spot; this.track = new Track(S.ship ? dubins(S.spot, S.spotChi, S.launch, S.launchChi, 9, .7) : rounded([[x, n], [x - 38, n], [x - 38, n - 36], [-180, n - 36], [-180, 120], [0, 120], [0, 205]], 24)); this.s = 0; this.v = 0; this.set('OUT'); }
  rearm() {
    const G = this.G, j = G.player, S = this.site, st = loading(j.key, G.role), jobs = { 1: [], '-1': [] }; this.set('REARM'); G.say('地勤掛彈、加油中'); this.fresh = new Set(); this.had = { SRM: j.n.srm, LRM: j.n.lrm, ASM: j.n.asm };
    for (const k of ['SRM', 'LRM', 'ASM']) for (let i = this.had[k]; i < Math.min(j.max[k.toLowerCase()], (st[k] || []).length); i++) jobs[st[k][i][0] >= 0 ? 1 : -1].push({ k, i, p: st[k][i], mesh: MISSILE[k === 'ASM' ? j.arm : k] });
    const n = Math.max(jobs[1].length, jobs[-1].length), cycle = clamp(20 / Math.max(1, n), 2.3, 4.2); this.work = { jobs, cycle, total: Math.max(9, 3 + n * cycle + 3.2), z: { 1: 0, '-1': 0 } }; this.total = this.work.total; this.from = { gun: j.n.gun, flare: j.n.flare, chaff: j.n.chaff, hp: j.hp };
  }
  _crew() {
    const G = this.G, j = G.player, w = this.work, k = clamp((this.t - 2) / Math.max(1, w.total - 5), 0, 1); for (const a of ['gun', 'flare', 'chaff']) j.n[a] = Math.round(this.from[a] + (j.max[a] - this.from[a]) * k); j.hp = Math.max(j.hp, this.from.hp + (j.maxHp - this.from.hp) * k);
    for (const s of [1, -1]) w.jobs[s].forEach((q, i) => { if (!q.done && this.t - 2 >= (i + .66) * w.cycle) { q.done = true; this.fresh.add(q.k + q.i); j.n[q.k.toLowerCase()]++; G.audio.play('reload', .6); G.say(`${{ SRM: 'AIM-9X', LRM: 'AIM-120', ASM: ARM[j.arm] }[q.k]} 掛載完成`); } });
  }
  // hand-flown approach: where the aircraft is relative to the glide path
  guide() { const S = this.site, p = this.G.player.pos, f = dir(S.chi), dx = p.x - S.touch[0], dn = -p.z - S.touch[1], along = -(dx * f[0] + dn * f[1]); return { along, side: dx * f[1] - dn * f[0], high: p.y - 3 - S.y - along * Math.tan(S.glide) }; }
  gates() { const S = this.site, f = dir(S.chi), o = []; for (let d = 700; d <= 6500; d += 640) { const w = 24 + d * .016; o.push({ p: V(S.touch[0] - f[0] * d, S.y + 3 + d * Math.tan(S.glide), -(S.touch[1] - f[1] * d)), w, d }); } return { o, r: V(f[1], 0, f[0]) }; }
}
