// Close-in guns of the carrier group and the effects of anti-ship weapons. Same rules as the PC version's close_in_guns.py and naval_fx.py.
import * as THREE from 'three';
import * as A from './assets.js';
import { V, clamp, rnd, pick } from './sim.js';
import { PLA_GUNS } from './plaguns.js';

const qi = new THREE.Quaternion(), t = V(), t2 = V(), t3 = V(), ZERO = V(), UP = V(0, 1, 0);
const RANGE = 1800, AIR = 1500, SPEED = 1100, LIFE = 1.5, TURN = 115 / 57.3, BURST = 1.05, PAUSE = .4, KILL = .07, KILL_MAX = .17, HURT = 5;
// mount: right, up, forward, and the direction that is clear of the own ship
const DECK = [[-22, 12.6, 144, -1, .7], [24.6, 14.4, 138, 1, .7], [-26, 15.4, -105, -1, -.7], [38.4, 14.6, -104, 1, -.7]];
// our escorts: place from the carrier (right, ahead), length, half beam, deck height, health, gun mounts
export const ESCORTS = [
  { key: 'DDG51', name: '驅逐艦', full: '柏克級驅逐艦', at: [950, -650], len: 153.8, beam: 9.6, deck: 8.5, hp: 260, guns: [[0, 11.96, 30.8, 0, 1], [0, 11.16, -30.3, 0, -1]] },
  { key: 'CG47', name: '巡洋艦', full: '提康德羅加級巡洋艦', at: [-1250, 1150], len: 172.8, beam: 8.4, deck: 9.5, hp: 290, guns: [[5.1, 16.92, 5.1, 1, 0], [-5.1, 16.92, 5.1, -1, 0]] },
  { key: 'LHA6', name: '兩棲突擊艦', full: '美利堅號兩棲突擊艦', at: [-1700, -500], len: 257, beam: 15, deck: 19, hp: 340, guns: [] },
];

export class CloseInGuns {
  constructor(world, ships = null, escorts = null) {
    this.world = world; this.ships = ships; this.red = !!ships; this.g = new THREE.Group(); world.scene.add(this.g); this.rounds = []; const M = this.mounts = [];
    const add = (x, y, n, cx, cn, deck) => { const m = { pos: V(x, y, -n), eye: V(x, y + 2.45, -n), clear: V(cx, 0, -cn).normalize(), burst: 0, pause: 0, owed: 0, base: A.kitMesh(deck ? 'CIWSDECK' : 'CIWSBASE'), gun: A.kitMesh('CIWSGUN') }; m.aim = m.clear.clone(); m.base.position.copy(m.pos); if (deck && cx < 0) m.base.rotation.y = Math.PI; m.gun.position.copy(m.eye); this.g.add(m.base, m.gun); M.push(m); };
    if (ships) { for (const s of ships) s.c.guns.forEach(([x, y, n, cx, cn, gun, k], i) => { const m = { pos: V(x, y, -n), eye: V(), high: PLA_GUNS[gun][0] * k, clear: V(cx, 0, -cn).normalize(), burst: 0, pause: 0, owed: 0, no: i }; m.aim = m.clear.clone(); M.push(m); m.of = s; m.at = m.pos.clone(); m.clear0 = m.clear.clone(); }); return; }     // these guns are part of the ship's picture (world.js ship)
    for (const d of DECK) add(...d, true); if (escorts) for (const s of escorts) for (const d of s.guns) { add(...d, false); const m = M[M.length - 1]; m.of = s; m.at = m.pos.clone(); m.clear0 = m.clear.clone(); } else for (const s of ESCORTS) for (const [x, y, n, ...way] of s.guns) add(s.at[0] + x, y, s.at[1] + n, ...way, false);
  }
  dispose() { this.world.scene.remove(this.g); }
  // mounts that ride on moving ships
  follow() { this.mounts = this.mounts.filter(m => { if (!m.of || m.of.hp > 0) return true; if (m.base) m.base.visible = m.gun.visible = false; return false; }); for (const m of this.mounts) if (m.of) { m.pos.copy(m.at).applyQuaternion(m.of.q).add(m.of.pos); m.eye.copy(m.pos); m.eye.y += m.high || 2.45; m.clear.copy(m.clear0).applyQuaternion(m.of.q); if (m.base) m.base.position.copy(m.pos), m.base.quaternion.copy(m.of.q), m.gun.position.copy(m.eye); } }
  firingAt(L) { return this.mounts.some(m => m.firing && L.includes(m.T)); }
  // returns the missiles shot down in this step
  update(dt, missiles, bombs, aircraft, sound) {
    const L = []; for (const x of missiles) if (x.hp > 0) L.push([0, x, RANGE]); for (const x of bombs) if (x.life > 0) L.push([1, x, RANGE]); for (const x of aircraft) if (x.hp > 0) L.push([2, x, AIR]);
    const on = new Map(); for (const m of this.mounts) {
      m.firing = false; m.pause -= dt; let b = null, bs = 1e9, bd = 0; for (const x of L) { const r = t.copy(x[1].pos).sub(m.eye), d = r.length(); if (d > x[2] * 1.35 || r.y < -40) continue; const h = Math.hypot(r.x, r.z) || 1; if ((r.x * m.clear.x + r.z * m.clear.z) / h < -.12) continue; const s = d + [0, 700, 2600][x[0]]; if (s < bs) { bs = s; b = x; bd = d; } }
      m.T = b?.[1]; if (!b) { m.burst = 0; this._turn(m, m.clear, dt * .25); continue; }
      const T = b[1], w = t2.copy(T.pos).sub(m.eye); if (T.v?.isVector3) w.addScaledVector(T.v, bd / SPEED); else if (T.vd) w.addScaledVector(T.vd, T.speed * (T.scale ?? 1) * bd / SPEED); const off = this._turn(m, w.normalize(), dt);
      if (off > .044 || bd > b[2]) { m.burst = 0; continue; } if (m.burst <= 0) { if (m.pause > 0) continue; m.burst = BURST * rnd(.9, 1.1); sound('ciws', m.eye); }
      m.firing = true; m.burst -= dt; if (m.burst <= 0) m.pause = PAUSE * rnd(.8, 1.4); m.owed += dt * (this.red ? 62 : 24);
      while (m.owed >= 1) { m.owed--; const v = m.aim.clone(); const e = this.red ? .009 : .005; v.x += rnd(-e, e); v.y += rnd(-e, e); v.z += rnd(-e, e); v.normalize().multiplyScalar(SPEED); if (this.rounds.length < (this.red ? 330 : 170)) this.rounds.push({ p: m.eye.clone().addScaledVector(m.aim, 2.2).addScaledVector(v, Math.random() * dt), v, life: LIFE }); }
      const o = on.get(T); if (o) o[1]++; else on.set(T, [b[0], 1]);
    }
    for (const r of this.rounds) { r.p.addScaledVector(r.v, dt); r.v.y -= 9.81 * dt; r.life -= dt; if (r.p.y < 0) r.life = 0; } this.rounds = this.rounds.filter(r => r.life > 0);
    const down = []; for (const [T, [k, n]] of on) if (k === 0 && Math.random() < 1 - Math.exp(-Math.min(KILL_MAX, KILL * n) * (this.red ? 5 : 1) * (T.kind === 'JSOW' ? .1 : 1) * dt)) down.push(T); else if (k === 2) this.wear?.(T, HURT * n * dt); return down;
  }
  _turn(m, w, dt) { const a = Math.acos(clamp(m.aim.dot(w), -1, 1)), s = TURN * dt; if (a <= s) { m.aim.copy(w); return 0; } const e = t3.copy(w).addScaledVector(m.aim, -m.aim.dot(w)); if (e.length() < 1e-4) e.copy(m.clear); m.aim.multiplyScalar(Math.cos(s)).addScaledVector(e.normalize(), Math.sin(s)).normalize(); return a - s; }
  draw(dt) {
    const W = this.world, c = W.cam.position; for (const m of this.mounts) {
      const near = m.pos.distanceTo(c) < 7000; if (!m.base) { const s = near && this.craft?.(m.of)?.guns?.[m.no]; if (s) { t.copy(m.aim).applyQuaternion(qi.copy(m.of.q).invert()); s.turn.rotation.y = Math.atan2(-t.x, -t.z); s.gun.rotation.x = Math.asin(clamp(t.y, -1, 1)); } } else m.base.visible = m.gun.visible = near; if (near && m.base) { m.gun.rotation.set(Math.asin(clamp(m.aim.y, -1, 1)), Math.atan2(-m.aim.x, -m.aim.z), 0, 'YXZ'); }
      if (!m.firing) continue; const f = .6 + Math.random() * .8; t.copy(m.eye).addScaledVector(m.aim, 2.3); W.glow(t, 1.1 * f, 7, 3.8, 1.2, 2.4); if (near && Math.random() < dt * 18) W.puff(t, t2.copy(m.aim).multiplyScalar(16), 2, [.62, .61, .6], .22, .5, 3.4, 0, 2);
    }
    for (const r of this.rounds) this.red ? W.glow(r.p, .24, 2.6, .34, .16, 1.9, t.copy(r.p).addScaledVector(r.v, -.024), .92) : W.glow(r.p, .17, 3.4, 1.6, .4, 1.25, t.copy(r.p).addScaledVector(r.v, -.018));
  }
}

export class NavalFx {
  constructor(game) { this.G = game; this.time = 0; this.later = []; this.flash = []; }
  after(s, f) { this.later.push([this.time + s, f]); }
  local(s, x, y, n, out = V()) { return out.set(x, y, -n).applyQuaternion(s.q).add(s.pos); }
  sound(n, p, v, floor) { const L = this.G.audio.listener, d = L ? p.distanceTo(L.position) : 0; this.G.audio.at(n, p, v, floor * clamp(1 - d / 30000, 0, 1)); }
  hit(s, m) {
    const k = s.k ?? (s.key === 'DESTROYER' ? 1 : 134 / 155), r = t.copy(m.pos).sub(s.pos).applyQuaternion(t3q.copy(s.q).invert()), f = t2.copy(m.f).applyQuaternion(t3q), top = m.kind === 'JSOW' || m.kind === 'HARM', side = f.x > 0 ? -1 : 1, n = clamp(-r.z + rnd(-16, 16), -50 * k, 48 * k);
    const x = side * (top ? 2 : s.beam || 8.6 * k), y = top ? 12.5 * k : 5, p = this.local(s, x, y, n), out = (top ? V(0, 1, 0) : V(side, .25, 0)).normalize().applyQuaternion(s.q); this.blast(p, out, top ? 1.15 : 1, top); this.sound('ship_hit', p, 2.4, .3);
    s.burns = [...(s.burns || []), [x * .55, s.deck || 9 * k, n]].slice(-3); for (const d of [rnd(.9, 1.6), rnd(2.4, 4.2)]) this.after(d, () => { if (s.sink > 14) return; const c = this.local(s, x * .4, y + 6, n + rnd(-14, 14)); this.G.world.blast(c, 1); this.flash.push([c, .16]); this.sound('blast_near_0', c, 1.4, .06); });
  }
  blast(p, out, k, top) {
    const W = this.G.world, v = V(), R = a => rnd(-a, a), lite = W.q.puffs < 1500 ? .55 : 1; this.flash.push([p.clone(), .3]);
    W.puff(p, ZERO, .18, [1.8, 1.4, .9], 1, 26 * k, 50 * k, 2.6, 0); W.blast(t.copy(p).addScaledVector(out, 6), 1.7 * k);
    const ball = (n, a, b) => { for (let i = 0; i < n * lite; i++) W.puff(t.set(R(3), R(3), R(3)).add(p), v.copy(out).multiplyScalar(rnd(a, b) * k).add(t2.set(R(14), rnd(6, 28), R(14))), rnd(1, 2.3), [1.5, .38, .05], .9, 5 * k, rnd(16, 26) * k, 1.2, 1.5); };
    ball(12, 25, 62); this.after(.1, () => ball(8, 10, 40)); for (let q = 0; q < 5; q++) this.after(q * .22, () => { for (let i = 0; i < 4 * lite; i++) W.puff(t.set(R(6), 6 + R(4), R(6)).add(p), v.copy(out).multiplyScalar(rnd(2, 16)).add(t2.set(R(6), rnd(10, 28), R(6))), rnd(7, 12), [.07, .063, .06], .75, 9 * k, rnd(32, 48) * k, .02, .7); });
    for (let i = 0; i < 9 * lite; i++) { const d = V().copy(out).multiplyScalar(rnd(10, 60)).add(t2.set(R(28), rnd(28, 85), R(28))), q = p.clone(); for (let j = 0; j < 7; j++) this.after(j * .16, () => { if (q.y < 0) return; W.puff(q, ZERO, 1.8, j < 3 ? [1.3, .32, .05] : [.13, .12, .115], .6, 1.4, 5, j < 3 ? .8 : 0, 1); q.addScaledVector(d, .16); d.y -= 9.8 * .16 * 2.2; }); }
    const w = V(p.x + out.x * 7, .6, p.z + out.z * 7); for (let i = 0; i < (top ? 8 : 20) * lite; i++) { const a = rnd(0, 6.283), s = rnd(4, 26); W.puff(w, v.set(Math.cos(a) * s * .6 + out.x * 9, rnd(24, 62), Math.sin(a) * s * .6 + out.z * 9), rnd(1.8, 3.2), [.84, .9, .94], .7, 4 * k, rnd(13, 20) * k, 0, 1.4); }
    for (let i = 0, n = 34 * lite | 0; i < n; i++) { const a = 6.283 * i / n; W.puff(t.set(w.x + Math.cos(a) * 12, 1, w.z + Math.sin(a) * 12), v.set(Math.cos(a) * 85, 1, Math.sin(a) * 85), 1.5, [.86, .91, .94], .4, 3.5, 12, 0, 1.5); }
  }
  sink(s) {
    const k = s.k ?? (s.key === 'DESTROYER' ? 1 : 134 / 155), W = this.G.world; s.q0 = s.q.clone(); s.list = pick([-1, 1]) * rnd(.3, .52); s.stern = rnd(.16, .26); this.sound('ship_sink', s.pos, 2.6, .45); s.burns = [...(s.burns || []).slice(-1), [0, 10 * k, -30 * k], [0, 12 * k, 12 * k]];
    [-22, 14, -44, 30].forEach((n, i) => this.after(.05 + i * .42, () => { const p = this.local(s, rnd(-3, 3), 9, n * k); this.flash.push([p, .25]); W.blast(p, 2.3 - .3 * i); for (let q = 0; q < 6; q++) W.puff(p, t.set(rnd(-8, 8), rnd(26, 62), rnd(-8, 8)), rnd(2, 4), [1.4, .34, .05], .85, 9, rnd(28, 42), .9, .9); }));
  }
  update(dt) { this.time += dt; const L = this.later; this.later = []; for (const x of L) if (x[0] <= this.time) x[1](); else this.later.push(x); for (const f of this.flash) f[1] -= dt; this.flash = this.flash.filter(f => f[1] > 0); }
  // spray under a missile that skims the waves
  spray(p, L, m) { m.sp = (m.sp || 0) + L; const W = this.G.world; while (m.sp > 9) { m.sp -= 9; W.puff(t.set(p.x - m.f.x * m.sp, .6, p.z - m.f.z * m.sp), t2.set(rnd(-2, 2), rnd(2, 6), rnd(-2, 2)), 1.4, [.88, .93, .96], .32, .8, 4.6, 0, 1.2); } }
  draw(dt) {
    const W = this.G.world; for (const [p, l] of this.flash) W.glow(p, 34 * Math.min(1, l / .12), 6, 4, 2.1, 3);
    for (const s of [...this.G.ships, ...(this.G.strike?.raid.ships || []), ...this.G.sinking]) for (const b of s.burns || []) { const p = this.local(s, ...b); if (p.y < 1) continue; const f = .75 + .35 * Math.random(); W.glow(t.copy(p).setY(p.y + 2), 5.5 * f, 2.6, 1.3, .45, 1.4); if (Math.random() < dt * 12) W.puff(t.set(rnd(-4, 4), 0, rnd(-4, 4)).add(p), t2.set(rnd(-2, 2), rnd(8, 15), rnd(-2, 2)), rnd(.8, 1.5), [1.5, .38, .05], .85, 5, 15, 1, .8); if (Math.random() < dt * 7) W.puff(t.set(rnd(-3, 3), 6, rnd(-3, 3)).add(p), t2.set(rnd(-2, 2) + 3, rnd(10, 18), rnd(-2, 2)), rnd(6, 10), [.065, .06, .058], .62, 9, 50, 0, .35); }
  }
}
const t3q = new THREE.Quaternion();
