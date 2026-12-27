// Flight model (forces in newtons), missiles, guns, enemy pilots. Ported from the PC version (aircraft.py 4.4, objects.py).
// Speeds are in knots; as on the PC an aircraft covers one metre per knot each second (jet.scale eases that near the ground).
import * as THREE from 'three';
import { atmosphere, liftDrag, engineThrust, G0, KNOT, RHO0, RAD } from './aero.js';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const rnd = (a, b) => a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
const UP = V(0, 1, 0), t1 = V(), t2 = V(), t3 = V(), q1 = new THREE.Quaternion(), mat = new THREE.Matrix4(), v1 = V(), v2 = V(), v3 = V(), LD = {};

// Real airframe data (public figures): mass kg, wing m2, thrust N. lim = angle-of-attack limit of the flight computer, crit = stall angle.
// Scales on the F-16 curves: lift, cd0, wave (transonic drag), ind (drag due to lift). vmax scales the 790-knot airframe limit.
export const JETS = {
  F22: { name: 'F-22 猛禽', role: '匿蹤空優', radar: 60000, sig: .62, srm: 2, lrm: 6, asm: 0, man: 1, pitch: 1, roll: 1, yaw: 1, g: 9, mass: 29410, wing: 78.04, dry: 232000, wet: 312000, lift: 1, cd0: .019, wave: .45, ind: 1.2, lim: 30, crit: 34, mach: 2.25, vmax: 1, ab: 14, abr: 12, tvc: 1, vref: 150, vrot: 160 },
  F16: { name: 'F-16 戰隼', role: '輕型多用途', radar: 50000, sig: 1, srm: 2, lrm: 4, asm: 0, man: .94, pitch: .95, roll: 1.02, yaw: .91, g: 9, mass: 12020, wing: 27.87, dry: 76300, wet: 131200, lift: 1, cd0: .0195, wave: 1, ind: 1, lim: 25, crit: 29, mach: 2.05, vmax: 1, ab: 12, abr: 11, vref: 146, vrot: 156 },
  F15: { name: 'F-15E 打擊鷹', role: '重型空優', radar: 50000, sig: 1.12, srm: 4, lrm: 8, asm: 0, man: .88, pitch: .9, roll: .9, yaw: .88, g: 9, mass: 20185, wing: 56.5, dry: 129800, wet: 211400, lift: .95, cd0: .02, wave: .65, ind: 1.05, lim: 26, crit: 30, mach: 2.5, vmax: 1, ab: 13, abr: 12, vref: 148, vrot: 162 },
  F35: { name: 'F-35C 閃電 II', role: '匿蹤艦載機', radar: 70000, sig: .48, srm: 2, lrm: 4, asm: 0, man: .92, pitch: .94, roll: .93, yaw: .93, g: 7.5, mass: 21200, wing: 62.1, dry: 125000, wet: 191000, lift: 1.05, cd0: .02, wave: 1.25, ind: 1.35, lim: 28, crit: 32, mach: 1.6, vmax: .9, ab: 12, abr: 12, vref: 142, vrot: 150 },
  F18: { name: 'F/A-18E 超級大黃蜂', role: '艦載多用途', radar: 56000, sig: .92, srm: 2, lrm: 6, asm: 0, man: .98, pitch: 1.02, roll: .98, yaw: .98, g: 7.5, mass: 21320, wing: 46.5, dry: 115600, wet: 195800, lift: 1.12, cd0: .021, wave: 1.25, ind: 1, lim: 30, crit: 34, mach: 1.6, vmax: .9, ab: 13, abr: 11, vref: 138, vrot: 145 },
};
Object.assign(JETS, {
  EA18G: { ...JETS.F18, name: 'EA-18G 咆哮者', role: '電子作戰', sig: 1, srm: 0, lrm: 2, gun: 0, roll: .86, cd0: .0285, mass: 23900 },
  J15: { name: '殲-15 飛鯊', role: '敵方艦載機', radar: 55000, sig: 1.1, srm: 4, lrm: 8, asm: 0, man: .92, pitch: .94, roll: .92, yaw: .92, g: 8, mass: 25500, wing: 67.84, dry: 150000, wet: 245000, lift: 1.08, cd0: .021, wave: .8, ind: 1.02, lim: 28, crit: 32, mach: 2.2, vmax: .95, ab: 13, abr: 12, vref: 148, vrot: 155 },
  J31: { name: '殲-31 鶻鷹', role: '敵方匿蹤艦載機', radar: 62000, sig: .55, srm: 2, lrm: 6, asm: 0, man: .96, pitch: .96, roll: 1, yaw: .94, g: 8, mass: 21500, wing: 50, dry: 114000, wet: 180000, lift: 1.02, cd0: .0165, wave: .85, ind: 1.05, lim: 28, crit: 32, mach: 1.8, vmax: .92, ab: 13, abr: 12, vref: 148, vrot: 155 },
});
export const RED = { J15: '殲-15', J31: '殲-31' };      // the Shandong's fighters
export const BOMBERS = {
  B52: { name: 'B-52', speed: 310, hp: 220, range: 5200, bombs: 4, sig: 1.35, alt: [4200, 6100], dmg: 32, cm: 8 },
  B1: { name: 'B-1B', speed: 455, hp: 165, range: 4700, bombs: 3, sig: 1.05, alt: [2700, 4700], dmg: 38, cm: 6 },
  B2: { name: 'B-2', speed: 350, hp: 185, range: 4300, bombs: 2, sig: .48, alt: [3900, 6100], dmg: 48, cm: 4 },
};

export class Body {
  constructor(key) { this.key = key; this.pos = V(); this.q = new THREE.Quaternion(); this.f = V(0, 0, -1); this.u = V(0, 1, 0); this.r = V(1, 0, 0); this.vd = V(0, 0, -1); this.speed = 300; this.hp = 100; this.maxHp = 100; this.sig = 1; this.scale = 1; }
  axes() { this.f.set(0, 0, -1).applyQuaternion(this.q); this.u.set(0, 1, 0).applyQuaternion(this.q); this.r.set(1, 0, 0).applyQuaternion(this.q); }
  face(dir, up = UP) { t1.copy(dir).normalize(); mat.lookAt(t2.set(0, 0, 0), t1, up); this.q.setFromRotationMatrix(mat); this.axes(); this.vd.copy(this.f); return this; }
  vel(o = V()) { return o.copy(this.vd).multiplyScalar(this.speed * this.scale); }
}

export class Jet extends Body {
  constructor(key) {
    super(key); const c = this.c = JETS[key]; this.sig = c.sig; this.thr = .75; this.ab = false; this.fuel = c.ab; this.lock = 0; this.pr = this.rr = this.yr = 0; this.gf = 1; this.aoa = 0; this.black = 0; this.stam = 1; this.engine = 1;
    this.max = { srm: c.srm, lrm: c.lrm, asm: c.asm, gun: 500, flare: 20, chaff: 16 }; this.n = { ...this.max }; this.cd = {}; this.gear = 0; this.burn = 0; this.tv = this.tr = 0; this.path = this.slip = this.brake = this.mach = this.ps = 0; this.trim = .5; this.auth = 1; this.lim = ''; this.stalled = false;
  }
  cooldown(dt) { for (const k in this.cd) this.cd[k] = Math.max(0, this.cd[k] - dt); }
  ready(k) { return !(this.cd[k] > 0); }

  // ---- what the flight computer measures
  air() { const A = atmosphere(this.pos.y), v = Math.max(0, this.speed) * KNOT; this.rho = A.rho; this.mach = v / A.a; this.qd = .5 * A.rho * v * v; }      // dynamic pressure q = 1/2 rho V^2
  flow() { this.aoa = Math.atan2(-this.vd.dot(this.u), this.vd.dot(this.f)) / RAD; this.slip = Math.asin(clamp(this.vd.dot(this.r), -1, 1)); this.stalled = this.aoa > this.c.crit; }
  // G that holds the present path (1 level, 0 at 90 degrees of bank), and the most the pilot and the airframe can take
  limits() { const y = this.u.y - this.vd.y * this.u.dot(this.vd), l = Math.sqrt(Math.max(1e-9, 1 - this.u.dot(this.vd) ** 2)); return [y / l, 1 + (this.c.g - 1.8 + .8 * this.stam) * (.45 + .55 * this.auth), -3]; }
  load(a) { liftDrag(this.c, a, this.mach, LD); return this.qd * this.c.wing * (LD.cl * Math.cos(a * RAD) + LD.cd * Math.sin(a * RAD)) / (this.c.mass * G0); }
  // angle of attack that gives a load factor; this.short = the wing cannot make that much
  alphaFor(n) {
    let lo = -12, hi = this.c.lim, l = this.load(lo) - n, h = this.load(hi) - n; this.short = h <= 0 || l >= 0; if (h <= 0) return hi; if (l >= 0) return lo; let a = lo;
    for (let i = 0; i < 7; i++) { a = lo - l * (hi - lo) / (h - l); const e = this.load(a) - n; if (Math.abs(e) < .004) break; if (e < 0) { lo = a; l = e; h *= .6; } else { hi = a; h = e; l *= .6; } } return a;
  }
  stickFor(n) { const [hold, hi, lo] = this.limits(), d = n - hold; return clamp(d >= 0 ? d / Math.max(.5, hi - hold) : d / Math.max(.5, hold - lo), -1, 1); }
  margin() { this.air(); liftDrag(this.c, this.c.lim, this.mach, LD); return Math.sqrt(this.qd * this.c.wing * LD.cl / (this.c.mass * G0)); }      // speed divided by the 1 G stalling speed
  // tightest turn available right now, rad/s: omega = g sqrt(n^2 - 1) / V
  best() { this.air(); const n = Math.max(1.02, Math.min(this.limits()[1], this.load(this.c.lim))); this.nmax = n; return G0 * Math.sqrt(n * n - 1) / Math.max(30, this.speed * KNOT); }

  // Fly-by-wire. pitch: +1 nose up, roll: +1 right wing down, yaw: +1 right. The stick asks for G: centred holds the path, full back
  // asks for the most that wing (slow: angle-of-attack limit), airframe (fast: G limit) and pilot allow.
  control(pitch, roll, yaw, dt) {
    this.stick = [pitch, roll, yaw];
    const c = this.c; this.auth = Math.max(.18, (.38 + .62 * this.stam) * (1 - .78 * this.black)); this.air(); const A = this.auth * c.man, grip = clamp(this.qd / 9300, .06, 1), post = !!(c.tvc && this.post), slow = clamp((26000 - this.qd) / 20000, 0, 1);
    let tv = 0; if (c.tvc) { tv = slow * Math.min(1.3, .25 + .75 * this.thr + (this.ab ? .32 : 0)) * (post ? 1 : .35); const e = Math.min(1, (post ? 18 : 6.5) * dt), f = .35 * Math.min(1, tv); this.tv += (clamp(pitch, -1, 1) * f - this.tv) * e; this.tr += (clamp(roll, -1, 1) * f * .35 - this.tr) * e; }      // nozzles: 20 degrees up or down
    const [hold, hi, lo] = this.limits(); let a = this.alphaFor(hold + pitch * (pitch >= 0 ? hi - hold : hold - lo)); const short = this.short; if (post && pitch > .35 && short) a = c.lim + ((this.ab ? 64 : 56) - c.lim) * (pitch - .35) / .65 * slow;      // vectored thrust holds the nose past the stall: it points, it does not turn tighter
    this.lim = this.stalled ? 'STALL' : pitch > .3 && short ? 'AOA' : pitch > .9 ? 'G' : '';
    const wild = this.stalled && !post, cap = .95 * c.pitch * A * Math.max(grip, .85 * Math.min(1, tv)) * (wild ? .55 : 1), p = clamp(this.path + (3 + 1.2 * Math.min(1, tv)) * (a - this.aoa) * RAD, -(wild ? Math.max(cap, .45) : cap), cap);      // a stalled nose falls through by itself
    let r = roll * 2.05 * c.roll * A * Math.max(.3, grip) * clamp(1 - (Math.abs(this.aoa) - 12) / 34, .3, 1); if (wild) { this.rock = (this.rock || 0) + dt; r += .45 * Math.sin(this.rock * 3.1); }
    const y = yaw * .32 * c.yaw * A * grip + 2.4 * this.slip * Math.max(.15, grip);      // the fin turns the nose into the airflow
    this.pr += (p - this.pr) * Math.min(1, (8.5 + 3 * Math.min(1, tv)) * dt); this.rr += (r - this.rr) * Math.min(1, 6 * (.4 + .6 * grip) * dt); this.yr += (y - this.yr) * Math.min(1, 4 * (.4 + .6 * grip) * dt);
    q1.copy(this.q).invert(); t1.copy(this.aoa < 60 ? this.vd : this.f).applyQuaternion(q1).multiplyScalar(this.rr * dt); t1.x += this.pr * dt; t1.y -= this.yr * dt; const l = t1.length();      // roll about the flight path, so that rolling does not turn into sideslip
    if (l > 1e-7) { q1.setFromAxisAngle(t1.divideScalar(l), l); this.q.multiply(q1).normalize(); this.axes(); }
  }
  // Bank to turn: the wanted turn needs a sideways pull of V * omega, plus the 1 G that holds the aircraft up. `want` = turn rate vector (rad/s, square to the path).
  pullTo(want, dt, most) {
    const p = want.multiplyScalar(this.speed * KNOT / G0); p.y += 1; p.addScaledVector(this.vd, -p.dot(this.vd)); const e = Math.atan2(p.dot(this.r), p.dot(this.u)), k = Math.max(0, Math.cos(e)); this.bank = e;
    this.control(clamp(this.stickFor(Math.min(p.length(), most) * k * k), -.35, 1), clamp(e * 1.6, -1, 1), 0, dt);
  }
  // rates in rad/s: right (level), up
  turn(right, up, dt) { const lvl = t2.crossVectors(this.vd, UP); if (lvl.lengthSq() < .01) lvl.copy(this.r); lvl.normalize(); t3.crossVectors(lvl, this.vd); this.pullTo(t1.set(0, 0, 0).addScaledVector(lvl, right).addScaledVector(t3, up), dt, 20); }
  steer(dir, gain, dt, limit = 1) {
    const m = this.margin(); if (m < 1.9 && dir.y > .45 * (m - 1.2)) { dir.y = .45 * (m - 1.2); dir.normalize(); } if (m < 1.9) { this.abCmd = true; this.thr = 1; }      // too slow to climb or pull hard: lower the nose first
    const a = clamp(dir.dot(this.f), -1, 1), w = t1.copy(dir).addScaledVector(this.f, -a), l = w.length(); if (l < 1e-4) w.copy(this.r); else w.divideScalar(l);
    this.pullTo(w.multiplyScalar(Math.min(gain * .75 * Math.acos(a), .62)), dt, 1 + (this.c.g - 1) * limit);
  }
  // Point-mass flight: thrust, drag, lift and gravity in newtons, added as vectors and divided by mass.
  physics(dt) {
    const c = this.c;
    if (this.abCmd && this.fuel > 0 && !(this.lock > 0)) { this.ab = true; this.fuel -= dt; if (this.fuel <= 0) { this.abCmd = false; this.lock = 5; } }
    else { this.ab = false; this.lock = Math.max(0, this.lock - dt); this.fuel = Math.min(c.ab, this.fuel + dt * c.ab / c.abr); }
    this.burn += ((this.ab ? 1 : 0) - this.burn) * Math.min(1, 5 * dt); this.air(); this.flow();
    const h = this.pos.y, qS = this.qd * c.wing, vel = v1.copy(this.vd).multiplyScalar(this.speed * KNOT); liftDrag(c, this.aoa, this.mach, LD); this.brake += ((this.thr < .04 && !this.ab ? 1 : 0) - this.brake) * Math.min(1, 2.5 * dt);      // speed brakes open at idle
    const D = qS * (LD.cd + .055 * this.brake), L = qS * LD.cl; let T = engineThrust(c, this.thr, this.ab, this.mach, h) * this.engine; if (T > 0) T *= clamp(1 - Math.max((this.speed * Math.sqrt(this.rho / RHO0) - 790 * c.vmax) / 20, (this.mach - c.mach + .03) / .06), 0, 1);      // never-exceed limits: pressure low down, heat high up
    const ld = v2.copy(this.u).addScaledVector(this.vd, -this.u.dot(this.vd)).normalize(), F = v3.set(0, 0, 0).addScaledVector(this.f, T).addScaledVector(this.vd, -D).addScaledVector(ld, L).addScaledVector(this.r, -qS * 1.1 * Math.sin(this.slip)).divideScalar(c.mass);
    const gf = F.dot(this.u) / G0; this.gf += (gf - this.gf) * Math.min(1, 12 * dt); F.y -= G0;      // the G meter reads every force except gravity
    vel.addScaledVector(F, dt); const v = Math.max(1, vel.length()); this.path = F.dot(ld) / v; if (v > 10) this.vd.copy(vel).divideScalar(v); this.speed = Math.max(20, v / KNOT); this.flow();
    const i = engineThrust(c, 0, false, this.mach, h), m = engineThrust(c, 1, false, this.mach, h); this.trim = clamp((D - i) / Math.max(1, m - i), 0, 1); this.ps = (T - D) * v / (c.mass * G0);      // specific excess power, m/s: energy gained or lost
    const g = this.gf; if (g > 5.5) this.stam -= (g - 5.5) / 4.5 * .2 * dt; else if (g > -.5 && g <= 4) this.stam += .13 * dt; this.stam = clamp(this.stam, 0, 1);
    this.black = clamp(this.black + (g > 8.2 ? (g - 8.2) * .24 : this.stam < .18 && g > 5 ? .22 : -.34) * dt, 0, 1);
    this.pos.addScaledVector(this.vd, this.speed * this.scale * dt);
  }
  roll0() { const c = this.c; this.air(); liftDrag(c, 0, this.mach, LD); return (engineThrust(c, this.thr, this.abCmd && this.fuel > 0, this.mach, this.pos.y) - this.qd * c.wing * LD.cd) / c.mass - .02 * G0; }      // take-off run, m/s2
  // height needed to pull out of the present dive, in metres of game world
  pullOut(n) { if (this.vd.y >= 0) return 0; const v = this.speed; return v * v * KNOT / (G0 * Math.max(.6, n - 1)) * (1 - Math.sqrt(Math.max(0, 1 - this.vd.y ** 2))) * this.scale + 1.2 * -this.vd.y * v * this.scale; }
}

const SPEC = {      // speed, top, boost, sustain, boost s, motor s, life, damage, fuse, turn, terminal turn, range, coast drag, turn loss, terminal range
  SRM: [650, 1740, 900, 250, 2, 5.1, 12.5, 90, 20, 72, 108, 5000, 34, .105, 1800], LRM: [820, 2240, 820, 300, 2.4, 8.6, 31, 100, 26, 30, 52, 15000, 25, .085, 5600],
  JSOW: [450, 600, 0, 0, 0, 0, 240, 215, 32, 9, 20, 90000, 0, 0, 4000],      // AGM-154C-1: no motor, see glide()
  HARM: [700, 1500, 420, 110, 2.6, 9, 75, 45, 34, 22, 34, 62000, 9, .05, 6000],      // AGM-88: small warhead, a hit takes the ship's radar out
  ASM: [310, 520, 150, 55, 3, 16, 90, 165, 34, 12, 20, 38000, 8, .025, 4500], SSM: [240, 290, 60, 20, 1.5, 400, 200, 24, 45, 10, 20, 45000, 0, .01, 3000],
};
export class Missile {
  constructor(kind, pos, dir, target, mine) {
    const s = SPEC[kind]; this.kind = kind; this.key = kind; this.pos = pos.clone(); this.f = dir.clone().normalize(); this.vd = this.f; this.q = new THREE.Quaternion(); this.target = target; this.mine = mine; this.age = 0; this.gone = 0; this.drop = 0; this.scale = 1; this.sig = .55; this.hp = 1; this.maxHp = 1;
    [this.speed, this.top, this.boost, this.sustain, this.tb, this.tm, this.life, this.dmg, this.fuse, this.t0, this.t1, this.range, this.coast, this.loss, this.term] = s;
  }
  // returns null while flying, 'hit', 'miss'
  step(dt, decoys) {
    this.age += dt; this.life -= dt; if (this.hp <= 0) return 'shot'; if (this.life <= 0) return 'miss';
    let T = this.target && this.target.hp > 0 && !this.lost ? this.target : null; if (this.kind === 'JSOW') return this.glide(dt, T);
    if (T && (this.kind === 'SRM' || this.kind === 'LRM') && T.vd && !T.isShip) {
      this.chk = (this.chk ?? .1) - dt; if (this.decoy && this.decoy.life <= 0) this.decoy = null;
      if (!this.decoy && this.chk <= 0) {
        const ir = this.kind === 'SRM'; this.chk = ir ? .14 : .25; const d = T.pos.distanceTo(this.pos), los = t1.copy(T.pos).sub(this.pos).divideScalar(d || 1), beam = Math.abs(T.vd.dot(los)) < .3 && T.speed > 120;
        for (const x of decoys) { if (x.chaff === ir) continue; const r = t2.copy(x.pos).sub(this.pos), l = r.length(); if (ir ? l > 560 || r.dot(this.f) < .1 * l : d < 600 || x.pos.distanceTo(T.pos) > 420) continue; if (Math.random() < (ir ? .5 : beam ? .22 : .06)) { this.decoy = x; break; } }
        if (!ir && beam && d > 600 && Math.random() < .05) this.lost = true;
      }
      if (this.decoy) T = this.decoy;
    }
    let turned = 0;
    if (T) {
      const r = t1.copy(T.pos).sub(this.pos), d = r.length(); if (d < this.fuse + this.speed * dt * .5) return T === this.target ? 'hit' : 'miss';
      const lr = this.kind === 'LRM', go = Math.min(lr ? 7 : 2.4, d / Math.max(lr ? 760 : 620, this.speed)), lead = lr ? (d > this.term ? .68 : .42) : d > this.term ? .46 : .3;
      if (T.vd) r.addScaledVector(T.vd, T.speed * (T.scale ?? 1) * go * lead); else if (T.v) r.addScaledVector(T.v, go * lead);
      if (this.kind === 'HARM' && d > 14000) r.y += Math.min(1650, (d - 14000) * .12 + 280);
      if (lr && d > 8500) r.y += Math.min(1650, (d - 8500) * .12 + 280);
      if ((this.kind === 'ASM' || this.kind === 'SSM') && d > this.term * .35) { r.y = d * clamp(((this.kind === 'ASM' ? 22 : 18) - this.pos.y) / Math.min(d, 1300), -.26, .06); }
      r.normalize(); const ang = Math.acos(clamp(r.dot(this.f), -1, 1)), max = (d < this.term ? this.t1 : this.t0) / 57.3 * clamp(this.speed / (this.top * .62), .48, 1) * dt * (this.age < .35 ? .25 : 1);
      if (ang > 1e-5) { const w = Math.min(1, max / ang), s = Math.sin(ang) || 1; turned = w * ang; this.f.multiplyScalar(Math.sin((1 - w) * ang) / s).addScaledVector(r, Math.sin(w * ang) / s).normalize(); }
    }
    this.speed = this.age < this.tb ? Math.min(this.top, this.speed + this.boost * dt) : this.age < this.tm ? Math.min(this.top, this.speed + this.sustain * dt) : Math.max(this.kind === 'SSM' ? 240 : 520, this.speed - this.coast * dt);
    if (turned && this.kind !== 'SSM' && this.kind !== 'ASM') this.speed = Math.max(500, this.speed - this.speed * this.loss * turned);
    this.pos.addScaledVector(this.f, this.speed * dt); this.gone += this.speed * dt;
    this.q.setFromUnitVectors(t1.set(0, 0, -1), this.f); return this.gone > this.range ? 'miss' : null;
  }
  // Unpowered flight by its energy balance: dV/ds = g / V (sin(descent) - D/L), lift to drag 9. Speeds are knots flown as m/s, like the aircraft's.
  glide(dt, T) {
    let v = Math.max(60, this.speed * KNOT), slope = v < 120 ? -.22 : v < 185 ? -1 / 9 : -.02, end = false; const h = t2.set(this.f.x, 0, this.f.z);      // fast: stretch the glide, slow: hold the speed
    if (T) {
      const r = t1.copy(T.pos).sub(this.pos); r.y += 6; const d = r.length(); if (d < this.fuse) return 'hit'; if (T.vd) r.addScaledVector(T.vd, T.speed * (T.scale ?? 1) * Math.min(20, d / this.speed));
      const flat = Math.hypot(r.x, r.z), sight = r.y / Math.max(1, flat); h.set(r.x, 0, r.z); end = d < this.term || sight < -.3; if (end || sight < slope * 2.2) slope = sight;
    }
    if (this.age < .8) slope = -.1; h.normalize(); h.y = slope; h.normalize(); const a = Math.acos(clamp(h.dot(this.f), -1, 1)), m = (end ? this.t1 : this.t0) / 57.3 * dt;      // falls clear before the wings open
    if (a > 1e-5) { const w = Math.min(1, m / a), s = Math.sin(a) || 1; this.f.multiplyScalar(Math.sin((1 - w) * a) / s).addScaledVector(h, Math.sin(w * a) / s).normalize(); }
    const step = this.speed * dt; v += G0 / v * (-this.f.y - 1 / 9) * step; this.speed = clamp(v, 60, 290) / KNOT; this.pos.addScaledVector(this.f, step); this.gone += step; this.q.setFromUnitVectors(t1.set(0, 0, -1), this.f); return this.gone > this.range ? 'miss' : null;
  }
}

// Weapon loadouts of the carrier fighters: AIR air superiority (air-to-air missiles only), SEA anti-ship; the AGM-88 belongs to the EA-18G alone (SEAD). "asm" counts either anti-ship weapon.
export const LOADS = {
  F35: { AIR: { srm: 2, lrm: 4, asm: 0 }, SEA: { srm: 2, lrm: 2, asm: 2, arm: 'JSOW' } },
  F18: { AIR: { srm: 2, lrm: 10, asm: 0 }, SEA: { srm: 2, lrm: 2, asm: 4, arm: 'ASM' } },
  EA18G: { SEAD: { srm: 0, lrm: 2, asm: 2, arm: 'HARM' } },
};
export const ROLES = { AIR: '制空', SEA: '制海' }, ARM = { ASM: 'AGM-84', JSOW: 'AGM-154', HARM: 'AGM-88' };
// the role an aircraft really has: the EA-18G knows one only
export const roleFor = (key, role) => !LOADS[key] ? 'AIR' : LOADS[key][role] ? role : Object.keys(LOADS[key])[0];
export const carry = (key, role) => LOADS[key]?.[roleFor(key, role)] || JETS[key];
// an F-35 with air-to-air missiles only is found later by every radar (share of the reach)
export const stealth = j => j.key === 'F35' && !j.max?.asm ? .84 : 1;
// how far the anti-ship weapon reaches from here: the glide bomb lives on the height and speed it is released with
export const asmRange = j => j.arm === 'HARM' ? (j.pos.y < 3000 ? 26000 + 16000 * clamp((j.pos.y - 100) / 2900, 0, 1) : 42000 + 16000 * clamp((j.pos.y - 3000) / 6000, 0, 1)) : j.arm === 'JSOW' ? clamp(9 * .85 * (j.pos.y + ((j.speed * KNOT) ** 2 - 25600) / 19.62), 2500, 60000) : 38000;

// One enemy fighter pilot: attack runs, overshoot, break, evade; shots are rationed by game.shotGap.
export class Pilot {
  constructor(jet, anchor, slot) { this.j = jet; this.anchor = anchor; this.slot = slot; this.state = 'ATTACK'; this.t = 0; this.lockT = 0; this.side = pick([-1, 1]); this.bias = rnd(-60, 60); this.wait = rnd(2, 6); this.aim = null; this.think = 0; this.burst = 0; }
  update(G, dt) {
    const j = this.j, P = this.foe || G.player, me = P === G.player, to = V().copy(P.pos).sub(j.pos), d = to.length(), dir = to.clone().divideScalar(d || 1), front = j.f.dot(dir); j.cooldown(dt); this.t -= dt; this.wait -= dt;
    let goal = null, gain = 1.5, sp = 480 + this.bias, limit = .6; const seen = (!me || !G.playerSafe) && P.hp > 0;
    const inc = G.missiles.find(m => (this.blue ? !m.mine && !m.friend : m.mine || m.friend) && m.target === j && m.pos.distanceTo(j.pos) < (m.kind === 'LRM' ? 4200 : 1700));
    if (inc && this.state !== 'EVADE') { this.state = 'EVADE'; this.t = rnd(2.2, 3.6); this.side = pick([-1, 1]); if (Math.random() < .7) { const k = inc.kind === 'SRM' ? 'flare' : 'chaff'; if (j.n[k] > 0) { j.n[k]--; G.decoy(j, k === 'chaff'); } } }
    if (this.state !== 'ATTACK' && this.t <= 0) this.state = 'ATTACK';
    const right = V().crossVectors(j.vd, UP).normalize();
    if (this.state === 'EVADE') { goal = right.multiplyScalar(this.side).addScaledVector(j.vd, .25); goal.y += Math.sin(this.t * 2.1) * .35; gain = 3; limit = .9; sp = 600; j.abCmd = true; }
    else if (this.state === 'EXTEND') { goal = V().copy(j.vd).addScaledVector(right, this.side * .25); goal.y = .12; sp = 600; j.abCmd = false; }
    else if (this.anchor && this.anchor.hp > 0 && !(seen && d < 7000)) {      // escort: hold the slot beside the bomber
      const a = this.anchor, s = V().crossVectors(a.vd, UP).normalize(), g = V().copy(a.pos).addScaledVector(s, this.slot[0]).addScaledVector(a.vd, 900 - this.slot[1]); g.y += 180;
      const gap = V().copy(a.pos).addScaledVector(a.vd, -this.slot[1]).sub(j.pos).dot(a.vd); goal = g.sub(j.pos); sp = clamp(a.speed + gap * .25, 260, 640); gain = .9; j.abCmd = false;
    } else {
      this.think -= dt; if (!this.aim || this.think <= 0) { this.think = rnd(.1, .22); const lead = Math.min(2.4, d / 1200) * rnd(.35, .7); this.aim = V().copy(P.pos).addScaledVector(P.vd, P.speed * P.scale * lead).add(t1.set(rnd(-24, 24), rnd(-24, 24), rnd(-24, 24))); }
      if (d < 2600) limit = .85; goal = this.aim.clone().sub(j.pos); if (!seen) { this.ring = (this.ring ?? rnd(0, 6.28)) + dt * .06; goal = V(G.base.x + Math.sin(this.ring) * 7000, 3200, G.base.z + Math.cos(this.ring) * 7000).sub(j.pos); } sp = clamp(P.speed + (d > 5000 ? 140 : d > 1800 ? 40 : -20) + this.bias, 360, 720); j.abCmd = d > 9000 || (front < .2 && d < 4000);
      if (d < 520 || (front < -.2 && d < 1500 && Math.random() < dt * .4)) { this.state = 'EXTEND'; this.t = rnd(3, 5.5); this.side = pick([-1, 1]); }
    }
    // two aircraft circling each other forever: leave and come back
    this.circle = this.state === 'ATTACK' && (d < 3000 ? front < .98 : d < 5000 && !this.locking) ? (this.circle || 0) + dt : 0; if (this.circle > 14) { this.circle = 0; this.state = 'EXTEND'; this.t = rnd(5, 8); this.side = pick([-1, 1]); }
    // stay out of the ground
    const agl = j.pos.y - G.world.height(j.pos.x + j.vd.x * 900, j.pos.z + j.vd.z * 900), low = Math.min(agl, j.pos.y - G.world.height(j.pos.x, j.pos.z)); goal.normalize();
    if (low < 420 + Math.max(0, -j.vd.y) * 900 || low - j.pullOut(4.5) < 500) { goal.y = Math.max(goal.y, .55); goal.normalize(); gain = 3; limit = 1; }
    if (j.pos.y > 10500) goal.y = Math.min(goal.y, -.1);
    j.thr = clamp(j.trim + (sp - j.speed) * .0035, .12, 1); if (j.speed > sp + 60) j.abCmd = false; else if (sp - j.speed > 130) j.abCmd = true;
    j.steer(goal.normalize(), gain, dt, limit); j.physics(dt); j.pos.y = Math.max(j.pos.y, G.world.height(j.pos.x, j.pos.z) + 25);
    // weapons
    const sig = P.sig * stealth(P) * (P.ab ? 1.18 : 1), ir = d < 4200 && front > .86, rad = d < Math.min(this.sight || 1e9, 13500 * Math.min(1.1, .55 + sig * .5)) && front > .8; this.locking = false;
    if (seen && (ir || rad) && this.state === 'ATTACK') {
      this.lockT += dt * (this.dull || 1); this.locking = true;
      if (this.lockT > (ir ? 2 : 3.6) && (!me || G.shotGap <= 0) && this.wait <= 0) { const k = ir && j.n.srm > 0 ? 'srm' : rad && d > 2500 && j.n.lrm > 0 ? 'lrm' : null; if (k) { j.n[k]--; this.wait = rnd(9, 15); this.lockT = 0; if (me) G.shotGap = G.gap; const m = G.fire(j, k.toUpperCase(), P, false); if (this.blue) m.friend = true; else if (RED[j.key]) m.mesh = k === 'srm' ? 'PL10' : 'PL15'; } }
    } else this.lockT = Math.max(0, this.lockT - dt * 2);
    if (seen && d < 1100 && front > .95 && !(this.blue && !j.n.gun) && this.state === 'ATTACK') {      // one-second bursts at the lead point
      this.trig = (this.trig ?? 0) + dt; this.burst -= dt; if (this.trig > 3.4) this.trig = 0;
      if (this.trig < 1 && this.burst <= 0) { this.burst = .09; const e = .015, a = V().copy(P.pos).addScaledVector(P.vd, P.speed * P.scale * d / 1450).sub(j.pos).normalize(); if (a.dot(j.f) > .97) G.bullet(j, a.add(t1.set(rnd(-e, e), rnd(-e, e), rnd(-e, e))).normalize(), false, me ? null : P); }
    }
  }
}

export class Bomber extends Body {
  constructor(key, pos, base) { super(key); const c = this.c = BOMBERS[key]; this.pos.copy(pos); this.hp = this.maxHp = c.hp; this.sig = c.sig; this.speed = c.speed + rnd(-18, 18); this.big = true; this.cm = c.cm; this.cmT = 0; this.jink = 0; this.side = 1; this.left = c.bombs; this.gap = 0; this.face(t1.set(base.x - pos.x, 0, base.z - pos.z)); this.bank = 0; }
  update(G, dt) {
    const h = V(G.base.x - this.pos.x, 0, G.base.z - this.pos.z), d = h.length(); h.divideScalar(d || 1); this.cmT -= dt; this.jink -= dt;
    const m = G.missiles.find(m => m.mine && m.target === this && m.pos.distanceTo(this.pos) < 3200);
    if (m) { if (this.jink <= 0) { this.jink = 2.4; this.side *= -1; } if (this.cmT <= 0 && this.cm > 0) { this.cm--; this.cmT = 1.1; G.decoy(this, m.kind !== 'SRM'); } }
    let want = h; if (this.done) { this.esc = (this.esc || 0) + dt; want = this.esc > 4 ? h.negate().add(t1.set(h.z, 0, -h.x).multiplyScalar(.4)) : this.vd.clone(); if (d > 13500 && this.esc > 9) this.away = true; } else if (this.jink > 0) want.add(t1.set(h.z, 0, -h.x).multiplyScalar(.75 * this.side));
    want.normalize(); const e = clamp(Math.atan2(this.vd.z * want.x - this.vd.x * want.z, this.vd.x * want.x + this.vd.z * want.z), -1, 1), rate = clamp(e * .9, -.09, .09);      // + = left turn
    this.vd.applyAxisAngle(UP, rate * dt); this.bank += (clamp(-rate * 4.2, -.5, .5) - this.bank) * Math.min(1, dt); this.face(this.vd.clone()); this.q.multiply(q1.setFromAxisAngle(t1.set(0, 0, -1), this.bank)); this.axes(); this.vd.y = 0; this.vd.normalize();
    this.pos.addScaledVector(this.vd, this.speed * dt); if (!this.done && d < this.c.range) this.done = true;
    if (this.done && this.left > 0 && (this.gap -= dt) <= 0) { this.gap = rnd(.32, .55); this.left--; G.dropBomb(this); }
  }
}
