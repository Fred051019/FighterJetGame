// Fleet Strike: two flights of five attack an enemy carrier group. Same rules as the PC version's strike_main.py, fleet.py, flights.py and jamming.py.
import * as THREE from 'three';
import * as A from './assets.js';
import { V, clamp, rnd, pick, Body, Jet, LOADS, ARM, asmRange, carry, JETS, RED } from './sim.js';
import { ShipRadar, signature, hidden } from './shipradar.js';
import { Pilot, PATROL } from './brain.js';
import { Overlord } from './overlord.js';
import { CloseInGuns } from './naval.js';
import { plaGuns } from './plaguns.js';
import { Hawkeye, catapult } from './opening.js';
import { Controller } from './awacs.js';
import { Raid } from './raid.js';

const table = (x, X, Y) => { if (x <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (x < X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1]; };
const UP = V(0, 1, 0), t = V(), t2 = V(), flat = (v, o = V()) => o.copy(v).setY(0).normalize(), hyp = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

// ---------------------------------------------------------------- electronic attack
// Echoes fall with d^4, jamming noise with d^2: inside the burn-through range the radar wins. Noise from the direction of the target enters through the main lobe.
const POWER = 2.2e-8, ACTIVE = 25, COOL = 35, JAM_RANGE = 90000;
export class Jammer {
  constructor() { this.left = this.cool = 0; }
  get active() { return this.left > 0; }
  get ready() { return this.left <= 0 && this.cool <= 0; }
  start() { if (!this.ready) return false; this.left = ACTIVE; return true; }
  update(dt) { if (this.left > 0) { this.left -= dt; if (this.left <= 0) { this.left = 0; this.cool = COOL; } } else this.cool = Math.max(0, this.cool - dt); }
}
export function noise(radar, target, sources) {
  let n = 0; if (!sources.length) return 0; const look = t.copy(target).sub(radar).normalize();
  for (const s of sources) { const v = t2.copy(s).sub(radar), l = v.length() || 1, d = Math.max(4000, l), off = Math.acos(clamp(v.dot(look) / l, -1, 1)) * 57.3; n += POWER * table(off, [12, 35], [1, .06]) / (d * d); } return n;
}
export const burn = (reach, j) => j <= 0 || reach <= 0 ? reach : (1 / reach ** 4 + j) ** -.25;

// ---------------------------------------------------------------- the fleet
// model, length, hull k (1 = 155 m), health, radar and missile range against an F/A-18E, missiles guided at once, stock, close-in guns: right, up, ahead, clear direction
const CLASSES = {
  CV17: { name: '山東艦', model: 'SHANDONG', len: 305, deck: 18, hp: 1050, radar: 52000, sam: 9000, rails: 1, stock: 30, guns: plaGuns('SHANDONG', 305) },
  T055: { name: '055', model: 'DESTROYER', len: 180, deck: 9.5, hp: 330, radar: 62000, sam: 45000, rails: 3, stock: 48, guns: plaGuns('DESTROYER', 180) },
  T052D: { name: '052D', model: 'DESTROYER', len: 157, deck: 8.5, hp: 260, radar: 54000, sam: 38000, rails: 2, stock: 32, guns: plaGuns('DESTROYER', 157) },
  T054A: { name: '054A', model: 'FRIGATE', len: 134, deck: 7.5, hp: 210, radar: 40000, sam: 22000, rails: 1, stock: 24, guns: plaGuns('FRIGATE', 134) },
  T901: { name: '901 補給艦', model: 'SHIP901', len: 241, deck: 14, hp: 420, radar: 0, sam: 0, rails: 0, stock: 0, guns: plaGuns('SHIP901', 241) },
};
const FORMATION = [['CV17', 0, 0], ['T055', 250, 2500], ['T052D', -2500, 900], ['T052D', 2650, 700], ['T054A', -1900, -2100], ['T054A', 2050, -2300], ['T901', 350, -1650]];
const DISTANCE = 88000, KNOTS = 30, AGAINST = { ASM: [9500, .42], JSOW: [13000, .26], HARM: [13000, .26] }, JAMMED_PK = .6, IN_THE_AIR = 6, ON_DECK = 8;
export const NAVAL = { ASM: 1, JSOW: 1, HARM: 1 };

class Ship extends Body {
  constructor(kind, n) {
    super(CLASSES[kind].model); const c = this.c = CLASSES[kind]; this.kind = kind; this.name = c.name + (n ? ` ${n} 號` : ''); this.hp = this.maxHp = c.hp; this.k = c.len / 155; this.len = c.len; this.isShip = this.big = true; this.stock = c.stock; this.out = !c.radar; this.tracks = new Map(); this.idle = new ShipRadar(); this.reload = rnd(0, 3); this.gap = rnd(2, 6); this.jam = 0; this.speed = KNOTS;
  }
  get radar() { return this.tracks.get(this.player) || this.idle; }
  reach(j, bay, src) {
    if (this.out) return 0; const h = Math.max(1, j.pos.y), clear = this.c.radar * signature(j, bay) * table(h, [25, 60, 150, 450], [.22, .34, .62, 1]), r = burn(clear, noise(this.pos, j.pos, src));
    this.jam = Math.max(this.jam, 1 - r / Math.max(1, clear)); return Math.min(r, 4120 * (Math.sqrt(28) + Math.sqrt(h)));
  }
  look(dt, jets, player, bay, decoys, src) {
    this.player = player; this.jam = 0; for (const j of this.tracks.keys()) if (!jets.includes(j)) this.tracks.delete(j);
    for (const j of jets) {
      let r = this.tracks.get(j); if (!r) this.tracks.set(j, r = new ShipRadar()); r.jam = Math.max(0, r.jam - dt); const d = j.pos.distanceTo(this.pos), R = this.reach(j, j === player ? bay : 0, src), beam = d < R && j.speed > 120 && Math.abs(t.copy(j.pos).sub(this.pos).dot(j.vd)) / (d || 1) < .3;
      if (beam && r.k >= .35 && !r.jam && decoys.some(q => q.chaff && q.life > 0 && q.pos.distanceTo(j.pos) < 420)) { r.jam = 5; r.k = Math.min(r.k, .175); }
      if (hidden(j.pos.y, d)) r.k = Math.max(0, r.k - dt / 1.6); else if (d < R && !r.jam) { const top = d < this.c.sam * 1.08 ? 1 : .92, rate = (.45 + 1.1 * (1 - d / R)) / 8 * (beam ? .45 : 1); r.k = r.k <= top ? Math.min(top, r.k + rate * dt) : Math.max(top, r.k - dt / 5); } else r.k = Math.max(0, r.k - dt / 5);
      r.held = r.k >= 1 ? r.held + dt : 0;
    }
  }
}
// surface-to-air missile on its way to one of our anti-ship missiles
class Interceptor {
  constructor(s, T, chance) { this.ship = s; this.T = T; this.chance = chance; this.kind = 'SHIPSAM'; this.pos = s.pos.clone().setY(s.c.deck + 3); this.f = t.copy(T.pos).sub(this.pos).normalize().clone(); this.f.set(this.f.x * .35, 1, this.f.z * .35).normalize(); this.speed = 120; this.age = 0; this.q = new THREE.Quaternion(); }
  step(dt) {
    this.age += dt; const T = this.T; if (T.hp <= 0 || T.dead || this.age > 22) return false; this.speed = Math.min(1500, this.speed + 900 * dt); const r = t.copy(T.pos).sub(this.pos), d = r.length(); if (d < this.speed * dt + 28) return Math.random() < this.chance;
    r.addScaledVector(T.f, T.speed * Math.min(8, d / (this.speed + T.speed))).normalize(); this.f.lerp(r, Math.min(1, dt * (this.age < 1 ? 1.2 : 5))).normalize(); this.pos.addScaledVector(this.f, this.speed * dt); this.q.setFromUnitVectors(t2.set(0, 0, -1), this.f); return null;
  }
}

// ---------------------------------------------------------------- aircraft flown by the computer
// aircraft and task of every place in the two flights; AIR = keeps the J-15s off the others
const FLIGHTS = { SEAD: ['壓制', [['EA18G', 'SEAD'], ['EA18G', 'SEAD'], ['EA18G', 'SEAD'], ['F35', 'AIR'], ['F18', 'AIR']]], SEA: ['反艦', [['F18', 'SEA'], ['F18', 'SEA'], ['F18', 'SEA'], ['F35', 'SEA'], ['F35', 'SEA']]] };
const TASK = { SEAD: '壓制雷達', AIR: '制空', SEA: '反艦' }, BANDITS = 68000, ENGAGE = 54000, CONTACT = 36000, GAP = 3.2;      // distances to the enemy carrier, and to the nearest J-15
const HOLD = 1.5, STROKE = 2.3, CLIMB = 5.5;
export const flightOf = role => role === 'SEA' ? 'SEA' : 'SEAD';      // the fighters fly with the EA-18Gs and protect them
// places behind the leader: right, up, ahead (m); during the approach the other flight is ahead on the left, clear of the buttons
const SLOTS = [[0, 0, 0], [42, -4, -38], [-42, -4, -38], [84, -8, -76], [-84, -8, -76]], SECOND = [-135, 12, 185], CRUISE = 500, WING_HP = 175, REARM = 24;
const STANDOFF = { EA18G: 43000, F35: 40000, F18: 46000 }, FIGHT = { SEAD: 24000, SEA: 15000, AIR: 52000 }, J15_RADAR = 62000;
const newJet = (key, pos, head, speed) => { const j = new Jet(key); j.pos.copy(pos); j.face(flat(head)); j.speed = speed; j.thr = .72; j.gear = 0; return j; };

// steer at a direction and hold a speed, clear of the sea
function fly(j, want, sp, dt, hard = .6, burner = false) {
  const g = t.copy(want).normalize().clone(); let gain = 1.5; const low = j.pos.y; if (low < 260 + Math.max(0, -j.vd.y) * 900 || low - j.pullOut(3.5) < 260) { g.y = Math.max(g.y, .45); g.normalize(); gain = 3; hard = 1; } if (low > 10500) g.y = Math.min(g.y, -.1);
  j.thr = clamp(j.trim + (sp - j.speed) * .0035, .12, 1); j.abCmd = burner || sp - j.speed > 130; if (j.speed > sp + 60) j.abCmd = false; j.steer(g.normalize(), gain, dt, hard); j.physics(dt); j.pos.y = Math.max(20, j.pos.y);
}

class Wing {
  constructor(kind, role, num, pos, head, task = role) { this.kind = kind; this.role = role; this.task = task; this.num = num; this.name = `${FLIGHTS[role][0]} ${num} 號`; this.jam = kind === 'EA18G' ? new Jammer() : null; this.state = 'FORM'; this.timer = 0; this.wait = rnd(0, .5); this.ship = null; this.gap = rnd(.5, 2); this.side = pick([-1, 1]); this.owed = 0; this.take(newJet(kind, pos, head, CRUISE)); }
  take(j) { this.jet = j; const c = carry(this.kind, this.task); j.wing = this; j.name = this.name; j.arm = c.arm; j.n = { srm: c.srm, lrm: c.lrm, asm: c.asm, gun: this.kind === 'EA18G' ? 0 : 500, flare: 12, chaff: 12 }; j.max = { ...j.n }; j.hp = j.maxHp = WING_HP; this.pilot = new Pilot(j); this.pilot.blue = true; this.pilot.foe = null; }
  get alive() { return this.jet.hp > 0; }
  get airborne() { return this.alive && !['DECK', 'WAIT', 'LAUNCH'].includes(this.state); }
  get shown() { return this.alive && this.state !== 'DECK' && this.state !== 'WAIT'; }
  threat(G) { let b = null, n = 9500; for (const m of G.missiles) if (m.target === this.jet && !m.friend && !m.mine && !m.lost) { const d = m.pos.distanceTo(this.jet.pos); if (d < n) { n = d; b = m; } } return [b, n]; }
  bandit(S) {
    const j = this.jet, O = S.overlord, up = O.up; if (j.n.lrm + j.n.srm <= 0) return null; if (O.guards.has(this)) return O.guard(this); if (O.alpha && this.task === 'SEA' && j.n.asm > 0) return null; const sweep = O.cmd === 'SWEEP' && this.task === 'AIR', R = (sweep ? 95000 : FIGHT[this.task] * (this.kind === 'EA18G' ? .55 : 1)) * (up ? 1 : .7); let b = null, bs = 1e9;
    for (const e of S.G.jets) { if (e.hp <= 0 || e.deck !== undefined) continue; const d = e.pos.distanceTo(j.pos), red = this.task === 'AIR' && (e.pilot.raid || (up && e.pilot.foe === O)); if (d < (red ? 80000 : e.key === 'J31' && !up ? R * .5 : R)) { const s = d - (red ? 40000 : 0) + 7000 * S.wings.filter(w => w !== this && w.pilot.foe === e).length; if (s < bs) { bs = s; b = e; } } } return b;
  }
  pickShip(S) {
    const j = this.jet, O = S.overlord; let b = null, top = -1e9; for (const s of S.alive) {
      const L = S.G.missiles.filter(m => m.target === s && NAVAL[m.kind]), d = s.pos.distanceTo(j.pos); let v;
      if (O.alpha && this.task === 'SEA' && s.kind === 'CV17') return s;
      if (j.arm === 'HARM') { if (s.out) continue; v = { T055: 1.6, T052D: 1.3, T054A: .8, CV17: .7 }[s.kind] - .75 * L.filter(m => m.kind === 'HARM').length; }
      else { const load = L.reduce((a, m) => a + m.dmg, 0) * .45; if (load > s.hp * 1.3) continue; v = { CV17: 1.5, T055: .75, T052D: .7, T054A: .6, T901: .45 }[s.kind] + (s.out ? .35 : 0) - .8 * load / s.maxHp; if (S.awacs.focus) v += s.kind === 'CV17'; else if (this.num % 2 && s.kind === 'CV17' && S.radars()[0] > 2) v -= .9; }
      v -= d / 60000; if (v > top) { top = v; b = s; } } return b;
  }
  done() { const j = this.jet; return j.hp < j.maxHp * .45 || (j.n.asm <= 0 && (this.task === 'SEA' || j.n.lrm + j.n.srm <= 0)); }
  update(dt, S) {
    const G = S.G, j = this.jet, P = this.pilot; this.jam?.update(dt); if (this.state === 'WAIT') return; if (this.state === 'LAUNCH') return this.stroke(dt, S); if (this.state === 'DECK') { if ((this.timer -= dt) <= 0) this.relaunch(S); return; }
    j.cooldown(dt); this.gap -= dt; if ((this.wait -= dt) <= 0) {
      this.wait = rnd(.35, .6); this.tick = true; if (this.jam && S.engaged) this.useJam(S); if (this.state !== 'RTB' && this.done()) { this.state = 'RTB'; S.radio(`${this.name}：${j.hp < j.maxHp * .45 ? '受損' : '彈藥用完'}，返航`); } P.foe = this.state === 'RTB' || !S.engaged ? null : this.bandit(S); if (!P.foe) P.lockT = 0;
    } else this.tick = false;
    const [m, near] = this.threat(G); if (!S.engaged && !m) return this.approach(dt, S); this.vel = null; if (m && (near < 6500 || !P.foe)) return this.evade(m, near, dt, G);
    if (P.foe?.hp > 0) { this.state = 'FIGHT'; const n = j.n.lrm + j.n.srm; P.update(G, dt); if (j.n.lrm + j.n.srm < n) S.radio(`${this.name}：發射空對空飛彈`); return; }
    if (this.state === 'RTB') return this.home(dt, S); this.work(dt, S);
  }
  evade(m, near, dt, G) {
    if (this.state !== 'RTB') this.state = 'EVADE'; const j = this.jet, l = t.copy(j.pos).sub(m.pos), b = V(l.z, 0, -l.x).multiplyScalar(this.side); if (b.dot(j.f) < 0) { b.negate(); this.side *= -1; } b.normalize(); b.y = j.pos.y > 1500 ? -.22 : 0;
    if (near < 2600 && j.ready('cm')) { const k = m.kind === 'SRM' ? 'flare' : 'chaff'; if (j.n[k] > 0) { j.n[k]--; j.cd.cm = .9; G.decoy(j, k === 'chaff'); } } fly(j, b, 640, dt, 1, near < 5000);
  }
  jamNow(S) { if (!this.jam.ready || S.sources().length) return; this.jam.start(); S.radio(`${this.name}：電戰干擾開啟`); S.G.audio.at('jammer', this.jet.pos); }
  useJam(S) {
    if (!this.jam.ready || S.sources().length) return; let c = 1e9, seen = false; for (const s of S.alive) { if (!s.out) c = Math.min(c, s.pos.distanceTo(this.jet.pos)); for (const r of s.tracks.values()) if (r.k > .2) seen = true; }
    if (c < 62000 && (c < 52000 || seen || S.overlord.cmd === 'SEAD')) { this.jamNow(S); }
  }
  // ---- before the fight
  launch(n, S) { this.cat = catapult(n, S.G.site.y); this.state = 'LAUNCH'; this.run = 0; this.stroke(0, S); }
  stroke(dt, S) {
    const o = this.cat, j = this.jet, f = V(Math.sin(o.chi), 0, -Math.cos(o.chi)), a = 2 * o.len / STROKE ** 2; this.run += dt; const u = this.run - HOLD - STROKE, t = Math.max(0, this.run - HOLD); let pitch = 0; j.thr = 1; j.ab = false; j.burn = clamp((this.run - HOLD + .8) * 3, 0, 1);
    if (u < 0) { j.pos.set(o.x, o.y + 3, -o.n).addScaledVector(f, .5 * a * t * t); j.speed = Math.max(20, a * t); j.gear = 1; }
    else { const k = Math.min(1, u / CLIMB), e = Math.min(1, u / 1.6); pitch = .192 * e * e * (3 - 2 * e); j.speed = a * STROKE + (300 - a * STROKE) * k * k * (3 - 2 * k); j.pos.addScaledVector(V(f.x * Math.cos(pitch * .8), Math.sin(pitch * .8), f.z * Math.cos(pitch * .8)), j.speed * dt); j.gear = clamp(1 - (u - .5) / 2.8, 0, 1); }
    j.face(V(f.x * Math.cos(pitch), Math.sin(pitch), f.z * Math.cos(pitch))); if (u > CLIMB) { this.state = 'FORM'; j.gear = 0; j.speed = 300; }
  }
  inTheAir(S, far) { this.launch(3, S); const o = this.cat, j = this.jet, f = V(Math.sin(o.chi), 0, -Math.cos(o.chi)); j.pos.set(o.x, o.y + far * .22, -o.n).addScaledVector(f, far); j.face(f); j.speed = 380; j.gear = j.burn = 0; this.state = 'FORM'; }
  approach(dt, S) {      // formation on the player; a circle over the ship while the player is not flying
    this.state = 'FORM'; const [L, slot] = S.leader(this), j = this.jet; if (L) return this.keepPlace(L, slot, dt); this.vel = null; const o = V().copy(j.pos).sub(S.G.base).setY(0), d = o.length(); o.divideScalar(d || 1);
    const w = V(-o.z, 0, o.x).addScaledVector(o, -clamp((d - 4200) / 1800, -1, 1)); w.y = clamp((1500 + 110 * this.num + (this.role === 'SEA' ? 600 : 0) - j.pos.y) / 2500, -.3, .35); fly(j, w, 380, dt, .55);
  }
  // Close formation: a point mass with limited acceleration steers for the place beside the leader; bank follows from the acceleration it needs.
  keepPlace(L, slot, dt) {
    const j = this.jet, vl = V().copy(L.vd).multiplyScalar(L.speed * (L.scale ?? 1)), h = Math.hypot(vl.x, vl.z) > 40 ? flat(vl) : this.lead?.clone() || flat(L.f); this.lead = (this.lead || h.clone()).lerp(h, Math.min(1, dt * 1.6)).normalize(); const f = this.lead, r = V(-f.z, 0, f.x);
    this.age = (this.age ?? rnd(0, 60)) + dt; const p = V().copy(L.pos).addScaledVector(r, slot[0] + Math.sin(this.age * .43) * 1.6).addScaledVector(f, slot[2]); p.y = Math.max(160 + 8 * this.num, p.y + slot[1] + Math.sin(this.age * .61 + this.num) * 1.3);
    if (!this.vel) { this.vel = V().copy(j.vd).multiplyScalar(j.speed); this.push = V(); } const e = p.sub(j.pos), d = e.length(), close = Math.min(.55 * d, Math.sqrt(32 * d), 340);      // closing speed that can still be braked in time
    const a = V().copy(vl).addScaledVector(e, close / (d || 1)).sub(this.vel).divideScalar(.8); a.clampLength(0, 48); { const n = V().copy(this.vel).normalize(), k = a.dot(n); a.addScaledVector(n, clamp(k, -24, 20) - k); } this.push.lerp(a, Math.min(1, dt * 5)); this.vel.addScaledVector(this.push, dt); const v = clamp(this.vel.length(), 190, 940); this.vel.setLength(v);
    const n = V().copy(this.vel).divideScalar(v), up = V().copy(this.push).addScaledVector(n, -this.push.dot(n)); up.y += d < 60 ? 22 : 13; up.normalize(); up.lerpVectors(j.u, up, Math.min(1, dt * 2.2)).normalize(); const R = V().crossVectors(n, up).normalize(), nose = V().crossVectors(R, n).multiplyScalar(.035).add(n).normalize();
    up.crossVectors(R, nose); j.pos.addScaledVector(this.vel, dt); j.q.setFromRotationMatrix(new THREE.Matrix4().makeBasis(R, up, nose.negate())); j.axes(); j.vd.copy(n); j.speed = v; j.scale = 1; const along = this.push.dot(n); j.thr = clamp(.7 + along * .016, .35, 1); j.ab = along > 26 || v > 640; j.burn += ((j.ab ? 1 : 0) - j.burn) * Math.min(1, dt * 3); j.gear = 0;
  }
  follow(L, slot, dt) {
    const j = this.jet, f = flat(L.vd), r = V(-f.z, 0, f.x), at = V().copy(L.pos).addScaledVector(r, slot[0]).addScaledVector(f, slot[2]); at.y = Math.max(220, at.y + slot[1]); const rel = at.sub(j.pos), along = rel.dot(f), far = rel.length(), want = rel.addScaledVector(L.vd, far < 6000 ? Math.max(700, L.speed * 2.2) : L.speed * Math.min(12, far / 700));
    fly(j, want, Math.max(280, L.speed + clamp(along * .3, -140, 260)), dt, .7, along > 900);
  }
  get height() { return { EA18G: 7600, F35: this.task === 'SEA' ? 7200 : 7800, F18: 6200 }[this.kind] + 90 * this.num; }
  work(dt, S) {
    if (S.overlord.guards.has(this)) { this.state = 'HOLD'; const w = S.overlord.post(this).sub(this.jet.pos), far = w.length(); return fly(this.jet, w, far > 12000 ? 640 : 460, dt, .6, far > 25000); }
    const A = S.overlord.alpha, G = S.G, j = this.jet, far = hyp(S.guide, j.pos), [lead, slot] = S.leader(this), mine = lead === G.player && lead, hold = S.order === 'HOLD' && mine; if (this.ship && (this.ship.hp <= 0 || (j.arm === 'HARM' && this.ship.out))) this.ship = null; if (j.n.asm > 0 && this.tick && (!this.ship || Math.random() < .25)) this.ship = this.pickShip(S);
    const s = this.ship; if (s && j.n.asm > 0 && !hold) {
      const d = s.pos.distanceTo(j.pos), R = asmRange(j) * .9; this.set = !!A && d < R; if (A && !A.go && this.set && this.task === 'SEA') { this.state = 'ATTACK'; const to = V().copy(s.pos).sub(j.pos).setY(0).normalize(), near = clamp((d - R * .82) / 3000, -1, 1), w = V(-to.z, 0, to.x).multiplyScalar(this.side * (1 - Math.abs(near) * .6)).addScaledVector(to, near); w.y = clamp((this.height - j.pos.y) / 6000, -.3, .3); return fly(j, w, 470, dt, .6); }      // in range: circle until everybody is ready
      if ((d < R + 16000 || A || (this.task === 'SEAD' && S.overlord.cmd === 'SEAD')) && (this.task === 'SEAD' || S.go())) {
        this.state = 'ATTACK'; const to = V().copy(s.pos).sub(j.pos).normalize(), ok = d < R && this.gap <= 0 && j.f.dot(to) > .88; fly(j, V(to.x, (this.height - j.pos.y) / 9000, to.z), 560, dt, .75);
        if (ok) { this.gap = A ? .4 : this.task === 'SEA' ? rnd(1.3, 2) : rnd(3, 5); j.n.asm--; S.arm(G.fire(j, j.arm, s, false), this); S.radio(`${this.name}：${ARM[j.arm]} 發射，目標${s.name}`); } return;
      }
    }
    if (hold) { this.state = 'FORM'; return this.follow(lead, slot, dt); } this.station(dt, S, far);
  }
  station(dt, S, d) {
    const j = this.jet, to = flat(V().copy(S.guide).sub(j.pos)), keep = STANDOFF[this.kind]; let w, v; if (d > keep + 7000) { this.state = 'FORM'; w = to; v = CRUISE + (this.role === 'SEAD' ? 40 : 0); }
    else { this.state = 'HOLD'; v = CRUISE - 40; w = V(-to.z, 0, to.x).multiplyScalar(this.side).addScaledVector(to, clamp((d - keep) / 5000, -1, 1)); const home = flat(V().copy(S.G.base).sub(S.guide)); if (-to.dot(home) < .8 && w.dot(home) < 0) this.side *= -1; }      // stay between the fleet and our own carrier
    w.y = clamp((this.height - j.pos.y) / 6000, -.35, .35); fly(j, w, v, dt, .5);
  }
  home(dt, S) { const j = this.jet, to = V().copy(S.G.base).sub(j.pos).setY(0), d = to.length(); if (d < 3500) { this.state = 'DECK'; this.timer = REARM; this.ship = null; this.pilot.foe = null; return; } to.normalize(); to.y = clamp(((d > 26000 ? 5200 : Math.max(350, d * .16)) - j.pos.y) / 6000, -.3, .3); fly(j, to, 620, dt, .6, j.fuel > 6 && d > 40000); }
  relaunch(S) { const L = S.G.site, f = V(Math.sin(L.launchChi), 0, -Math.cos(L.launchChi)); this.take(newJet(this.kind, V(L.launch[0], 120, -L.launch[1]).addScaledVector(f, 420), f, 300)); this.state = 'FORM'; S.radio(`${this.name}：再次升空`); }
}

// J-15: take-off run on the Shandong, patrol in front of the fleet, attack
const DECK_RUN = 5.2, DECK_Z = [60, 80, 100, 120, 140, 152], DECK_Y = [16.7, 17.2, 18.1, 19.5, 22.9, 25];
class J15Pilot extends Pilot {
  constructor(j, S) { super(j); this.S = S; this.re = rnd(0, 2); this.foe = null; this.owed = 0; this.side = pick([-1, 1]); }
  update(G, dt) {
    const j = this.j, S = this.S; if (j.deck !== undefined) return this.jump(dt); this.owed += dt; if (this.owed < .031 && j.pos.distanceTo(G.player.pos) > 3500) return; dt = this.owed; this.owed = 0; this.locking = false; if (this.raid) { this.foe = null; j.cooldown(dt); return fly(j, S.raid.way(this, dt), 600, dt, .7, j.speed < 560); } const L = S.blue();
    if ((this.re -= dt) <= 0 || (this.foe && !L.includes(this.foe) && !(this.foe.awacs && this.foe.hp > 0))) { this.re = rnd(2, 3.5); this.foe = this.choose(L); } if (!this.foe) { j.cooldown(dt); this.state = PATROL; return this.search(dt); } if (this.stalk(dt)) return;
    const n = noise(j.pos, this.foe.pos, S.sources()); this.sight = burn(J15_RADAR, n); this.dull = n > 0 ? .5 : 1; super.update(G, dt); if (this.foe !== G.player) this.locking = false;
  }
  choose(L) {
    const S = this.S, j = this.j, src = S.sources(), O = S.overlord; if (j.key === 'J31') { this.prey ??= S.stealths++ % 2 ? 'PLAYER' : 'E2D'; if (this.prey === 'E2D' && O.up) return O; const P = S.G.player; if (L.includes(P) && P.pos.distanceTo(j.pos) < 90000) return P; if (O.up) return O; }
    let b = null, bs = 1e9; for (const x of L) { const d = x.pos.distanceTo(j.pos), linked = S.alive.some(s => !s.out && s.tracks.get(x)?.k > .35); if (hyp(x.pos, S.guide) > 58000 || (d > burn(J15_RADAR, noise(j.pos, x.pos, src)) * signature(x) && !linked && d > 9000)) continue; const on = S.G.jets.filter(e => e !== j && e.pilot.foe === x).length, s = d + 9000 * on - (x === S.G.player && !on ? 14000 : 0); if (s < bs) { bs = s; b = x; } } return b;
  }
  // J-31: climbs, goes round the side of its victim and attacks from behind; silent until it is there
  stalk(dt) {
    const j = this.j, T = this.foe; if (j.key !== 'J31' || this.sprung === T || this.state === 'DEFEND') return false; this.stalked = (this.stalked || 0) + dt; const to = V().copy(T.pos).sub(j.pos), d = to.length(), tail = T.f.dot(to) / (d || 1);
    if (this.stalked > 210 || d < 3000 || (d < 13000 && tail > .35)) { this.sprung = T; this.stalked = 0; return false; } if (this.inbound(this.S.G) || (d < 16000 && this.painted(this.S.G))) return false;
    if (!this.flank) { const r = V(-T.f.z, 0, T.f.x); this.flank = r.dot(to) > 0 ? -1 : 1; } const r = flat(V(-T.f.z, 0, T.f.x)), w = V().copy(T.pos).addScaledVector(r, (T.awacs ? clamp(d * .5, 9000, 30000) : 9000) * this.flank * (tail > 0 ? .35 : 1)).addScaledVector(flat(V().copy(T.vd)), -9000).sub(j.pos).setY(0), far = w.length(); w.normalize(); w.y = clamp((9800 - j.pos.y) / 6000, -.3, .28);
    j.cooldown(dt); this.state = PATROL; fly(j, w, far > 20000 ? 640 : 600, dt, .6, j.speed < 600); return true;
  }
  search(dt) { const S = this.S, j = this.j, home = flat(V().copy(S.G.base).sub(S.guide)); if (!this.leg || hyp(this.post, j.pos) < 2500) { this.side *= -1; this.leg = V(-home.z, 0, home.x).multiplyScalar(this.side * rnd(5000, 11000)).addScaledVector(home, rnd(11000, 17000)); } this.post = V().copy(S.guide).add(this.leg); const w = flat(t.copy(this.post).sub(j.pos)); w.y = clamp((6800 - j.pos.y) / 6000, -.3, .3); fly(j, w, 470, dt, .45); }
  jump(dt) {
    const s = this.S.ships[0], j = this.j, h = 152.5; j.deck += dt; const k = Math.min(1, j.deck / DECK_RUN), z = h * .28 + h * .72 * k ** 2.2, a = .244 * Math.min(1, 1.15 * Math.max(0, (z - h * .72) / (h * .28))), f = s.f; j.pos.copy(s.pos).addScaledVector(f, z); j.pos.y = 5.4 + table(z, DECK_Z, DECK_Y); j.face(V(f.x * Math.cos(a), Math.sin(a), f.z * Math.cos(a))); j.speed = 20 + 170 * k; j.thr = 1; j.ab = true; j.burn = 1; j.gear = 1;
    if (k >= 1 || s.hp <= 0) { delete j.deck; j.speed = 260; j.abCmd = true; j.gear = 0; }
  }
}

// ---------------------------------------------------------------- the mission
export class Strike {
  constructor(G) {
    this.G = G; this.role = flightOf(G.role);      // this.role: the player's flight, G.role: what the aircraft carries
    this.jammer = new Jammer(); this.order = 'ATTACK'; this.clock = 0; this.harmAt = null; this.waited = 0; this.log = []; this.think = 0; this.sams = []; this.shipT = null; this.kills = this.lost = this.sunk = this.flightKills = 0; this.launchIn = 0; this.onDeck = ON_DECK + IN_THE_AIR; this.phase = 'INBOUND'; this.nextLaunch = 2; this.wonAt = null; this.stats = { shot: 0, stopped: 0, guns: 0, fired: 0, hit: 0 };
    const a = rnd(-.42, .42), out = this.outward = V(Math.sin(a), 0, -Math.cos(a)), right = V(-out.z, 0, out.x), c = a + Math.PI + rnd(-.12, .12); this.guide = V().copy(G.base).setY(0).addScaledVector(out, DISTANCE); this.course = V(Math.sin(c), 0, -Math.cos(c));
    const n = {}; this.ships = FORMATION.map(([k, x, z]) => { n[k] = (n[k] || 0) + 1; const s = new Ship(k, FORMATION.filter(q => q[0] === k).length > 1 ? n[k] : 0); s.at = [x, z]; s.face(this.course); return s; }); this.place(0); G.ships = [...this.ships];
    this.guns = new CloseInGuns(G.world, this.ships); this.guns.craft = s => G.crafts.get(s); this.guns.wear = (x, d) => { if (x !== G.player || !G.playerSafe) G.hurt(x, d, 'CIWS'); }; this.guns.follow();
    this.wings = []; for (const role of ['SEAD', 'SEA']) {
      const kinds = [...FLIGHTS[role][1]], mine = role === this.role; if (mine) kinds.splice(kinds.findIndex(k => k[0] === G.key && k[1] === G.role), 1);
      kinds.forEach(([k, task], i) => { const w = new Wing(k, role, i + (mine ? 2 : 1), G.base, out, task); w.state = 'WAIT'; this.wings.push(w); }); }
    this.hawkeye = new Hawkeye(G.world, G.base, out); this.splashes = 0; this.stealths = 0; this.deckOut = 0; this.overlord = new Overlord(this); this.raid = new Raid(this); this.awacs = new Controller(this);
  }
  dispose() { this.guns.dispose(); this.hawkeye.dispose(); this.raid.dispose(); this.awacs.voice.stop(); }
  get engaged() { return this.phase === 'ENGAGED'; }
  // ---- launch and approach
  nextToLaunch() { return this.wings.filter(w => w.alive && w.state === 'WAIT').sort((a, b) => a.num - b.num || (a.role !== this.role) - (b.role !== this.role))[0]; }
  // the player sits on the catapult, four wingmen are in the air, the others follow
  openingDone() {
    for (const w of this.wings) if (w.state === 'LAUNCH') w.inTheAir(this, 1100 + 300 * w.num); let far = 3600; while (this.wings.filter(w => w.airborne).length < 4) { this.nextToLaunch().inTheAir(this, far); far -= 900; }
    this.clock = 0; this.log = []; this.G.say('油門推到底，彈射起飛'); this.raid.firstHit(); this.awacs.say('launch'); }
  advance(dt) {
    const G = this.G, P = G.player; if ((this.nextLaunch -= dt) <= 0) { const w = this.nextToLaunch(); if (w) { this.bow = !this.bow && G.trip.phase !== 'READY' && !G.trip.computer; w.launch(this.bow ? 2 : 3, this); this.nextLaunch = GAP; G.audio.at('burner_light', w.jet.pos); } else this.nextLaunch = 1; }      // the bow only when the player has left
    if (this.engaged) return; const jets = this.blueAll(), d = Math.min(1e9, ...jets.map(j => hyp(j.pos, this.guide)));
    if (this.phase === 'INBOUND') {
      if (d < BANDITS) { this.phase = 'BANDITS'; this.awacs.say('bandits'); } }
    const near = Math.min(1e9, ...G.jets.filter(e => e.deck === undefined).flatMap(e => jets.map(j => e.pos.distanceTo(j.pos))));
    if (d < ENGAGE || near < CONTACT || G.missiles.some(m => NAVAL[m.kind])) this.engage(); }
  engage() { const G = this.G; { this.phase = 'ENGAGED'; for (const k of ['SEAD', 'AIR', 'SEA']) { const L = this.wings.filter(w => w.task === k && w.alive); if (L.length) this.radio(`${TASK[k]}：${L.map(w => w.name.replace(/ (\d) 號/, '$1')).join('、')}`); } G.say('自由接戰，隊友會自行攻擊'); this.awacs.say('weapons'); this.awacs.say('ghost_go'); }
  }
  blueAll() { const G = this.G; return [...(this.flying ? [G.player] : []), ...this.wings.filter(w => w.airborne).map(w => w.jet)]; }
  airStart(j, pos, head, speed) { j.pos.copy(pos); j.face(flat(head)); j.speed = speed; j.scale = 1; j.gear = 0; this.G.trip.phase = null; this.G.setThrottle(.78); }
  addJ15(pos, head, speed, key = 'J15') { const j = newJet(key, pos, head, speed), c = JETS[key]; j.name = RED[key]; j.hp = j.maxHp = 100; j.n = { srm: c.srm, lrm: c.lrm, asm: 0, gun: 150, flare: 8, chaff: 8 }; j.pilot = new J15Pilot(j, this); this.G.jets.push(j); return j; }
  place(dt) { this.guide.addScaledVector(this.course, KNOTS * dt); const f = this.course; for (const s of this.ships) if (s.hp > 0) s.pos.copy(this.guide).addScaledVector(t.set(-f.z, 0, f.x), s.at[0]).addScaledVector(f, s.at[1]).setY(0); }
  get alive() { return this.ships.filter(s => s.hp > 0); }
  get flying() { const G = this.G; return !G.dead && !this.taking && G.player.hp > 0 && !G.trip.ground; }
  blue() { const G = this.G; return [...(this.flying && !G.playerSafe ? [G.player] : []), ...this.wings.filter(w => w.airborne).map(w => w.jet)]; }
  radars() { const R = this.ships.filter(s => s.c.radar); return [R.filter(s => s.hp > 0 && !s.out).length, R.length]; }
  jamming() { return this.jammer.active && this.G.key === 'EA18G' && this.flying; }
  sources() { const L = this.wings.filter(w => w.jam?.active && w.airborne).map(w => w.jet.pos); if (this.jamming()) L.push(this.G.player.pos); return L.filter(p => p.distanceTo(this.guide) < JAM_RANGE); }
  leader(w) {
    if (!this.engaged) { const s = SLOTS[Math.min(4, w.num - 1)], T = this.G.trip; return !this.flying || T.phase ? [null, SLOTS[0]] : [this.G.player, w.role === this.role ? s : s.map((v, i) => v + SECOND[i])]; }
    const F = this.wings.filter(o => o.role === w.role && o.airborne && o.state !== 'RTB'), i = Math.max(0, F.indexOf(w)), P = this.G.player; if (w.role === this.role && this.flying && !this.G.trip.computer && (this.order === 'HOLD' || (P.pos.distanceTo(w.jet.pos) < 30000 && P.vd.dot(flat(t.copy(this.guide).sub(P.pos), t2)) > -.15))) return [P, SLOTS[Math.min(4, i + 1)]];
    return i ? [F[0].jet, SLOTS[Math.min(4, i)]] : [null, SLOTS[0]];
  }
  go() { return this.awacs.cleared || (this.harmAt !== null && this.clock > this.harmAt + 12) || this.waited > 40; }      // the anti-ship flight waits for the suppression, but not for ever
  radio(s) { this.log = [...this.log, [this.clock, s]].slice(-4); }
  arm(m, w) { m.friend = !m.mine; m.by = w; if (m.kind === 'HARM' && this.harmAt === null) this.harmAt = this.clock; this.stats.fired++; }

  // ---- buttons
  jam() { const G = this.G; if (G.key !== 'EA18G') return; if (!this.flying) return G.say('升空後才能干擾'); if (this.jammer.start()) { G.say('電戰干擾開啟，敵方雷達距離縮短'); G.audio.play('jammer', .8); } else G.say(this.jammer.active ? '干擾進行中' : `夾艙冷卻中，剩 ${Math.ceil(this.jammer.cool)} 秒`); }
  toggle() { this.order = this.order === 'HOLD' ? 'ATTACK' : 'HOLD'; this.G.say(this.order === 'HOLD' ? this.engaged ? '隊友：保持編隊，暫不攻擊' : '接戰後，你的編隊會繼續跟著你' : this.engaged ? '隊友：可以攻擊' : '接戰後，隊友會自行攻擊'); }
  choices() { const j = this.G.player; return this.ships.filter(s => s.hp > 0 && this.overlord.sees(s) && !(j.arm === 'HARM' && s.out) && s.pos.distanceTo(j.pos) < 90000); }
  next() { const L = this.choices(); if (!L.length) return this.G.say('附近沒有敵艦'); this.shipT = L[(L.indexOf(this.shipT) + 1) % L.length]; this.G.say(`攻擊目標：${this.shipT.name}`); }

  // ---- one step
  update(dt) {
    const G = this.G, was = new Map(this.alive.map(s => [s, s.radar.state])); this.clock += dt; this.jammer.update(dt); this.place(dt); this.advance(dt); this.raid.update(dt); this.overlord.update(dt); this.awacs.update(dt); this.relink(); if (this.deckOut > 0 && (this.deckOut -= dt) <= 0 && this.ships[0].hp > 0) G.say('敵方航母甲板恢復運作', true); this.think += dt; const jets = this.blue(), src = this.sources();
    if (this.think >= .125) { for (const s of this.alive) s.look(this.think, jets, G.player, G.bayK || 0, G.decoys, src); this.think = 0; }
    this.defend(dt); this.shoot(dt, jets); this.guns.follow(); const naval = G.missiles.filter(m => NAVAL[m.kind] && (m.mine || m.friend)), c = this.ships[0].pos; for (const m of this.guns.update(dt, naval.filter(m => m.pos.distanceTo(c) < 7000), [], jets.filter(j => j.pos.distanceTo(c) < 7000), (n, p) => G.audio.at(n, p, .9))) { this.stats.guns++; this.stopped(m, true); }
    let top = null; for (const s of this.alive) { const r = s.radar; if (!top || r.k > top.k) top = r; if (r.state === 'LOCK' && was.get(s) !== 'LOCK' && this.flying) { G.audio.play('enemy_lock', .6); } } G.shipState = this.flying && !G.playerSafe && top ? top.state : 'SEARCH'; G.shipK = top?.k || 0; if (G.shipState === 'LOCK') G.beingLocked = true;
    for (const m of G.missiles) if (m.guide && !m.lost) { const r = m.guide.tracks.get(m.target); m.dark = m.guide.hp > 0 && !m.guide.out && r?.k >= 1 ? 0 : (m.dark || 0) + dt; if (m.dark > 1.2) { m.lost = true; if (m.target === G.player) G.evaded(m); } }
    if (this.wings.some(w => w.role === 'SEA' && w.airborne && w.jet.n.asm > 0 && w.jet.pos.distanceTo(this.guide) < 56000)) this.waited += dt;
    for (const w of this.wings) { if (!w.alive) { if (!w.gone) { w.gone = true; this.lost++; this.radio(`${w.name}：被擊落`); } continue; } w.owed += dt; if (w.owed < .031 && w.jet.pos.distanceTo(G.player.pos) > 3500) continue; const s = w.owed; w.owed = 0; w.update(s, this); }
    for (const s of this.ships) if (s.hp <= 0 && !s.gone) { s.gone = true; this.sunk++; if (s.last === 'mine') G.score += s.kind === 'CV17' ? 2100 : 300; else { G.score += 500; } G.say(`${s.name}沉沒`); }
    if (this.phase !== 'INBOUND' && this.ships[0].hp > 0 && this.onDeck > 0 && this.deckOut <= 0 && G.jets.length < IN_THE_AIR && (this.launchIn -= dt) <= 0) { this.launchIn = this.onDeck > ON_DECK + 1 ? 4.5 : rnd(14, 24); const j = this.addJ15(this.ships[0].pos, this.course, 0, this.onDeck % 3 ? 'J15' : 'J31'); this.onDeck--; j.deck = 0; j.pilot.jump(0); }
    const L = this.choices(); if (!L.includes(this.shipT)) { const o = G.player.arm === 'HARM' ? ['T055', 'T052D', 'T054A', 'CV17'] : ['CV17', 'T055', 'T052D', 'T054A', 'T901']; this.shipT = L.sort((a, b) => o.indexOf(a.kind) - o.indexOf(b.kind))[0] || null; }
    if (this.ships[0].hp <= 0 && !G.over) { this.wonAt ??= this.clock; if (this.clock > this.wonAt + 7) { G.score += 250 * this.wings.filter(w => w.alive).length; G.end(true, `山東艦已擊沉，擊沉敵艦 ${this.sunk} 艘，損失 ${this.lost} 架`); } }
  }
  // Link 16: a glide bomb whose target has gone is sent to the nearest ship that is left, as long as the E-2D is there to do it
  relink() {
    if (!this.overlord.up) return; for (const m of this.G.missiles) if (m.kind === 'JSOW' && !m.dead && m.target?.hp <= 0) { let b = null, n = 1e9; for (const s of this.alive) { const d = hyp(s.pos, m.pos); if (d < n) { n = d; b = s; } } if (!b) continue; m.target = b; m.dive = false; this.radio(`資料鏈：AGM-154 改攻擊${b.name}`); if (m.mine) this.G.say(`AGM-154 改攻擊${b.name}`); this.awacs.say(b.kind === 'CV17' ? 'retask' : 'retask2'); }
  }
  stopped(m, guns) { m.hp = 0; m.dead = 1; this.G.world.blast(m.pos, .8); if (m.mine) this.G.say(guns ? '飛彈被近迫砲擊落' : '飛彈被敵艦攔截', true); }
  launch(s) { const W = this.G.world, p = V().copy(s.pos).setY(s.c.deck + 1); this.G.audio.at('missile_launch', p, 1); if (p.distanceTo(W.cam.position) < 14000) for (let i = 0; i < 8; i++) W.puff(p, V(rnd(-5, 5), rnd(4, 15), rnd(-5, 5)), rnd(3, 4.5), [.84, .84, .85], .5, 1.6, 11, 0, .7); }
  // missiles against missiles
  defend(dt) {
    const G = this.G, naval = G.missiles.filter(m => NAVAL[m.kind] && (m.mine || m.friend) && m.hp > 0), busy = new Set(this.sams.map(i => i.T));
    for (const s of this.alive) {
      s.reload -= dt; if (s.reload > 0 || s.stock <= 0 || s.out || !naval.length || this.sams.filter(i => i.ship === s).length >= s.c.rails) continue; let b = null, n = 1e9;
      for (const m of naval) { const d = m.pos.distanceTo(s.pos); if (d > 1500 && d < n && !busy.has(m) && d < AGAINST[m.kind][0] * (s.kind === 'T055' || s.kind === 'T052D' ? 1 : .8) * (1 - .35 * s.jam)) { n = d; b = m; } } if (!b) continue;
      this.sams.push(new Interceptor(s, b, AGAINST[b.kind][1] * (s.jam > .3 ? JAMMED_PK : 1))); busy.add(b); s.stock--; s.reload = rnd(3.6, 5.6); this.stats.shot++; this.launch(s); }
    this.sams = this.sams.filter(i => { const r = i.step(dt); if (r) { this.stats.stopped++; this.stopped(i.T); } return r === null; });
  }
  // missiles against aircraft
  shoot(dt, jets) {
    const G = this.G, inb = new Map(); for (const m of G.missiles) if (m.guide && !m.lost) inb.set(m.target, (inb.get(m.target) || 0) + 1);
    for (const s of this.alive) {
      s.gap -= dt; if (s.gap > 0 || s.stock <= 0 || s.out) continue; let b = null, n = s.c.sam; for (const j of jets) { const r = s.tracks.get(j), d = j.pos.distanceTo(s.pos); if (r?.ready && d < n && (inb.get(j) || 0) < (j === G.player ? 2 : 1)) { n = d; b = j; } } if (!b) continue;
      inb.set(b, (inb.get(b) || 0) + 1); s.stock--; s.gap = rnd(7, 11); const m = G.fire(s, 'LRM', b, false, V().copy(s.pos).setY(s.c.deck + 3)); m.f.copy(b.pos).sub(m.pos).normalize(); m.f.y += .8; m.f.normalize(); m.speed = 400; m.range = s.c.sam * 1.25; m.life = 46; m.tm = 14; m.guide = s; m.mesh = 'SHIPSAM'; this.launch(s); if (b === G.player) { G.say(`${s.name}發射防空飛彈，降到 80 公尺以下擺脫`, true); this.awacs.say('sam'); } }
  }
  // a missile has hit something; called before the damage is counted
  hit(T, m) {
    if (T.own) return this.raid.hit(T, m);
    if (T.isShip) { T.last = m.mine ? 'mine' : 'wing'; this.stats.hit++; if (m.kind === 'JSOW' && T.kind === 'CV17' && T.hp > m.dmg) { this.deckOut = 60; this.awacs.say('shack'); this.G.say('敵方航母甲板受損，60 秒內無法起飛', true); } const left = Math.max(0, T.hp - m.dmg) / T.maxHp, s = m.kind === 'HARM' && !T.out ? (T.out = true, T.tracks.clear(), m.mine && (this.G.score += 400), `${T.name}雷達失效`) : `命中${T.name}，剩 ${Math.round(left * 100)}%`; if (left > 0) m.mine ? this.G.say(s) : this.radio(s); }
    else if (RED[T.key] && m.friend && T.hp > 0 && T.hp <= m.dmg) { this.flightKills++; this.radio(`隊友擊落一架${T.name}`); }
  }

  // ---- the player is shot down: go on in a wingman's aircraft, where it is and with what it still carries
  async takeover() {
    const G = this.G, L = this.wings.filter(w => w.alive); if (this.taking) return; if (!L.length) { G.dead = 1e9; return G.end(false, '兩個編隊全數損失'); } this.taking = true;
    const v = w => (w.airborne ? 16 : 0) + (w.role === this.role ? 8 : 0) + (w.state !== 'RTB' ? 4 : 0) + Math.min(3, w.jet.n.asm) + w.jet.hp / 1000, w = L.sort((a, b) => v(b) - v(a))[0], W = G.world; let craft, model;
    try { [craft, model] = await Promise.all([W.aircraft(w.kind, true, true, w.task), A.pit(w.kind)]); } catch (e) { console.error(e); this.taking = false; G.dead = 2; return; }
    if (G.strike !== this || !w.alive) { craft.dispose(); this.taking = false; if (G.strike === this) G.dead = .1; return; }
    this.wings = this.wings.filter(o => o !== w); this.role = w.role; G.role = w.task; const old = w.jet, up = w.airborne; G.become(w.kind, craft, model); const j = G.player; this.taking = false;
    if (up) { this.airStart(j, old.pos, old.f, old.speed); for (const k of ['srm', 'lrm', 'asm', 'flare', 'chaff']) j.n[k] = Math.min(j.n[k], old.n[k]); j.fuel = Math.min(j.fuel, old.fuel); j.hp = j.maxHp * Math.max(.3, old.hp / old.maxHp); for (const m of G.missiles) if (m.target === old) m.target = j; } else G.trip.ready();
    if (w.jam) this.jammer = w.jam; G.cut = .35; G.say(`接手${w.name}的戰機`);
  }
  // wakes of the four nearest ships
  wakes(u) { const c = this.G.world.cam.position, L = this.alive.sort((a, b) => a.pos.distanceToSquared(c) - b.pos.distanceToSquared(c)); const far = c.distanceTo(this.G.base) > 30000; for (let i = 0; i < 4; i++) { const s = L[i]; if (i === 3 && !far) u[3].set(0, -42, 0, 320); else if (s) u[i].set(s.pos.x, s.pos.z, Math.atan2(s.vd.x, -s.vd.z), s.len); else u[i].w = 0; } }
  draw(dt) {
    const W = this.G.world, c = W.cam.position; this.guns.draw(dt); this.raid.guns.draw(dt); if (!this.G.film) { const o = this.overlord, H = this.hawkeye; if (o.up) { H.g.visible = o.pos.distanceTo(c) < 9000; if (H.g.visible) H.show(o.pos, o.a + Math.PI / 2, 0, .209, false, this.clock); } else if (!o.wreck) H.g.visible = false; } for (const i of this.sams) { if (i.age < 9) W.glow(t.copy(i.pos).addScaledVector(i.f, -3), 1.2, 3.4, 2.1, 1, 3); i.tr = (i.tr || 0) + i.speed * dt; const s = W.q.puffs < 1500 ? 34 : 18; if (i.pos.distanceTo(c) < 14000 && i.age < 9) while (i.tr > s) { i.tr -= s; W.puff(t.copy(i.pos).addScaledVector(i.f, -i.tr - 3), t2.set(rnd(-2, 2), rnd(-1, 2), rnd(-2, 2)), 4.5, [.92, .92, .93], .5, 1.6, 7); } }
  }
}
