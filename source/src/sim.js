// Flight model, missiles, guns, enemy pilots. Ported from the PC version's rules (aircraft.py, objects.py).
// Speeds are in knots; as on the PC an aircraft covers one metre per knot each second (jet.scale eases that near the ground).
import * as THREE from 'three';

export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const clamp = (v, a, b) => v < a ? a : v > b ? b : v;
export const rnd = (a, b) => a + Math.random() * (b - a);
export const pick = a => a[Math.random() * a.length | 0];
const UP = V(0, 1, 0), t1 = V(), t2 = V(), t3 = V(), q1 = new THREE.Quaternion(), mat = new THREE.Matrix4();

export const JETS = {
  F22: { name: 'F-22 猛禽', role: '匿蹤空優', radar: 60000, sig: .62, srm: 2, lrm: 6, asm: 0, man: 1, pitch: 1, roll: 1, g: 10, dry: 1, wet: 1, top: 1, corner: 470, lift: 1.166, drag: .00225, ind: 4.1, ab: 14, abr: 12, tvc: 1, vref: 150, vrot: 160 },
  F16: { name: 'F-16 戰隼', role: '輕型多用途', radar: 50000, sig: 1, srm: 2, lrm: 4, asm: 0, man: .94, pitch: .95, roll: 1.02, g: 9.3, dry: .93, wet: .95, top: .97, corner: 435, lift: .92, drag: .00235, ind: 4.55, ab: 12, abr: 11, vref: 146, vrot: 156 },
  F15: { name: 'F-15E 打擊鷹', role: '重型空優', radar: 50000, sig: 1.12, srm: 4, lrm: 8, asm: 0, man: .88, pitch: .9, roll: .9, g: 9, dry: 1.05, wet: 1.08, top: 1.02, corner: 465, lift: 1.086, drag: .0026, ind: 4.95, ab: 13, abr: 12, vref: 148, vrot: 162 },
  F35: { name: 'F-35C 閃電 II', role: '匿蹤艦載機', radar: 70000, sig: .48, srm: 2, lrm: 4, asm: 0, man: .92, pitch: .94, roll: .93, g: 9, dry: .98, wet: 1.02, top: .95, corner: 445, lift: 1.166, drag: .0023, ind: 4.15, ab: 12, abr: 12, vref: 142, vrot: 150 },
  F18: { name: 'F/A-18E 超級大黃蜂', role: '艦載反艦', radar: 56000, sig: .92, srm: 2, lrm: 4, asm: 2, man: .98, pitch: 1.02, roll: .98, g: 8.2, dry: .96, wet: 1, top: .92, corner: 420, lift: 1.345, drag: .00255, ind: 4.35, ab: 13, abr: 11, vref: 138, vrot: 145 },
};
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
    this.max = { srm: c.srm, lrm: c.lrm, asm: c.asm, gun: 500, flare: 20, chaff: 16 }; this.n = { ...this.max }; this.cd = {}; this.gear = 0; this.burn = 0; this.tv = this.tr = 0;
  }
  cooldown(dt) { for (const k in this.cd) this.cd[k] = Math.max(0, this.cd[k] - dt); }
  ready(k) { return !(this.cd[k] > 0); }

  // pitch: +1 nose up, roll: +1 right wing down, yaw: +1 right
  control(pitch, roll, yaw, dt) {
    const c = this.c, k = Math.max(100, this.speed), mps = Math.max(55, k * .5144), auth0 = Math.max(.18, (.38 + .62 * this.stam) * (1 - .78 * this.black));
    let a = (.68 + .34 * Math.exp(-(((k - c.corner) / Math.max(120, c.corner * .42)) ** 2))) * clamp((1420 - k) / 460, .58, 1) * clamp(k / Math.max(180, c.corner * .62), .42, 1);
    if (this.ab) a *= 1.2; if (c.tvc) a = Math.max(a, .8);
    const cap = Math.max(.035, (c.g - 1) * 9.81 / mps) * Math.max(.78, a) * (this.ab ? 1.12 : 1) * (c.tvc && k < 600 ? 1.35 + (this.pilot ? 0 : .6 * clamp((600 - k) / 250, 0, 1) * Math.max(this.thr, this.burn)) : 1), down = .5 * cap;
    const p = clamp(pitch * .7 * c.pitch * a * auth0 * c.man * 1.7, -down, cap), r = roll * 1.72 * c.roll * Math.max(.46, 1 / (1 + k / 1350)) * auth0 * c.man * a * (this.ab ? 1.15 : 1) * (this.aoa > 15 ? .7 : 1), y = yaw * .32 * a * auth0 / (1 + k / 850);
    if (c.tvc) { const f = clamp(1.25 - k / 1100, .3, 1) * .35, e = Math.min(1, 9 * dt); this.tv += (clamp(pitch, -1, 1) * f - this.tv) * e; this.tr += (clamp(roll, -1, 1) * f * .35 - this.tr) * e; }      // nozzles: 20 degrees up or down
    this.pr += (p - this.pr) * Math.min(1, 6 * dt); this.rr += (r - this.rr) * Math.min(1, 7 * dt); this.yr += (y - this.yr) * Math.min(1, 4 * dt);
    const w = t1.set(this.pr * dt, -this.yr * dt, -this.rr * dt), l = w.length();
    if (l > 1e-7) { q1.setFromAxisAngle(w.divideScalar(l), l); this.q.multiply(q1).normalize(); this.axes(); }
  }
  // bank and pull so that the nose turns by the wanted rates (rad/s): right (level), up
  turn(right, up, dt, limit = 1) {
    const lvl = t2.crossVectors(this.f, UP); if (lvl.lengthSq() < .01) lvl.copy(this.r); lvl.normalize(); const top = t3.crossVectors(lvl, this.f);
    const want = Math.atan2(right, Math.max(up, -.8 * Math.abs(right)) + .07), bank = Math.atan2(-this.r.dot(top), this.r.dot(lvl)); let e = want - bank; e = Math.atan2(Math.sin(e), Math.cos(e));
    const pull = right * this.u.dot(lvl) + up * this.u.dot(top), cap = .7 * 1.7 * this.c.pitch * this.c.man * .9;
    this.control(clamp(pull / cap * 1.1, -limit, limit), clamp(e * 2.1, -1, 1), clamp((right * this.r.dot(lvl) + up * this.r.dot(top)) * 1.5, -.6, .6), dt); this.bank = bank;
  }
  steer(dir, gain, dt, limit = 1) {
    const lvl = t2.crossVectors(this.f, UP).normalize(), a = dir.dot(this.f), x = dir.dot(lvl), y = dir.dot(t3.crossVectors(lvl, this.f)), m = Math.hypot(x, y), ang = Math.atan2(m, a), k = m > 1e-5 ? ang / m * gain : 0;
    this.turn(m < .02 && a < 0 ? gain * 3 : x * k, y * k, dt, limit);
  }
  physics(dt) {
    const c = this.c;
    if (this.abCmd && this.fuel > 0 && !(this.lock > 0)) { this.ab = true; this.fuel -= dt; if (this.fuel <= 0) { this.abCmd = false; this.lock = 5; } }
    else { this.ab = false; this.lock = Math.max(0, this.lock - dt); this.fuel = Math.min(c.ab, this.fuel + dt * c.ab / c.abr); }
    this.burn += ((this.ab ? 1 : 0) - this.burn) * Math.min(1, 5 * dt);
    const rho = clamp(Math.exp(-Math.max(0, this.pos.y) / 8500), .42, 1), thr = this.ab ? 1 : this.thr, k = this.speed, mps = Math.max(1, Math.max(100, k) * .5144), tr = clamp((k - 700) / 380, 0, 1);
    let acc = (thr * (this.ab ? 3300 * c.wet : 1250 * c.dry) * (.74 + .26 * rho) * this.engine - c.drag * (1 + .85 * tr * tr) * k * k) * .18; if (this.ab) acc += 46;
    this.speed = clamp(this.speed + acc * dt, 100, (this.ab ? 1500 : 920) * c.top);
    const old = t3.copy(this.vd), ang = Math.acos(clamp(old.dot(this.f), -1, 1)); let gl = Math.max(.03, (c.g - 1) * 9.81 / mps) * Math.max(.44, c.lift * (.58 + .44 * Math.exp(-(((k - c.corner) / Math.max(130, c.corner * .46)) ** 2))) * (.72 + .28 * rho));
    if (this.ab) gl *= 1.15; if (c.tvc && k < 600) gl *= 1.4;
    const step = Math.min(gl, ang * (3.65 + .7 * c.lift)) * dt; if (ang > 1e-5) { const w = Math.min(1, step / ang), s = Math.sin(ang) || 1; this.vd.multiplyScalar(Math.sin((1 - w) * ang) / s).addScaledVector(this.f, Math.sin(w * ang) / s).normalize(); }
    const rest = Math.acos(clamp(this.vd.dot(this.f), -1, 1)); this.aoa = rest * 57.3;
    const gf = 1 + clamp(t1.copy(this.vd).sub(old).multiplyScalar(mps / Math.max(dt, 1e-4)).dot(this.u) / 9.81, -4, c.g); this.gf += (gf - this.gf) * Math.min(1, 9 * dt);
    if (this.gf > 5.5) this.stam -= (this.gf - 5.5) / 4.5 * .16 * dt; else if (this.gf < 4) this.stam += .13 * dt; this.stam = clamp(this.stam, 0, 1);
    this.black = clamp(this.black + (this.gf > 8.4 ? (this.gf - 8.4) * .22 : this.stam < .18 && this.gf > 5 ? .22 : -.34) * dt, 0, 1);
    const drag = Math.max(0, Math.abs(this.gf) - 1) ** 1.55 * c.ind * (this.ab ? .88 : 1) + Math.sin(rest) ** 2 * (72 + .074 * k) * .62 + tr * tr * 35 + (k > 1120 ? ((k - 1120) / 180) ** 2 * 24 : 0);
    this.speed = Math.max(100, this.speed - drag * dt - this.vd.y * 14.7 * dt);
    this.pos.addScaledVector(this.vd, this.speed * this.scale * dt);
  }
}

const SPEC = {      // speed, top, boost, sustain, boost s, motor s, life, damage, fuse, turn, terminal turn, range, coast drag, turn loss, terminal range
  SRM: [650, 1740, 900, 250, 2, 5.1, 12.5, 90, 20, 72, 108, 5000, 34, .105, 1800], LRM: [820, 2240, 820, 300, 2.4, 8.6, 31, 100, 26, 30, 52, 15000, 25, .085, 5600],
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
    let T = this.target && this.target.hp > 0 && !this.lost ? this.target : null;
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
      if (lr && d > 8500) r.y += Math.min(1650, (d - 8500) * .12 + 280);
      if ((this.kind === 'ASM' || this.kind === 'SSM') && d > this.term * .35) { r.y = (this.kind === 'ASM' ? 22 : 18) - this.pos.y; r.y = clamp(r.y, -d * .12, d * .06); }
      r.normalize(); const ang = Math.acos(clamp(r.dot(this.f), -1, 1)), max = (d < this.term ? this.t1 : this.t0) / 57.3 * clamp(this.speed / (this.top * .62), .48, 1) * dt * (this.age < .35 ? .25 : 1);
      if (ang > 1e-5) { const w = Math.min(1, max / ang), s = Math.sin(ang) || 1; turned = w * ang; this.f.multiplyScalar(Math.sin((1 - w) * ang) / s).addScaledVector(r, Math.sin(w * ang) / s).normalize(); }
    }
    this.speed = this.age < this.tb ? Math.min(this.top, this.speed + this.boost * dt) : this.age < this.tm ? Math.min(this.top, this.speed + this.sustain * dt) : Math.max(this.kind === 'SSM' ? 240 : 520, this.speed - this.coast * dt);
    if (turned && this.kind !== 'SSM' && this.kind !== 'ASM') this.speed = Math.max(500, this.speed - this.speed * this.loss * turned);
    this.pos.addScaledVector(this.f, this.speed * dt); this.gone += this.speed * dt;
    this.q.setFromUnitVectors(t1.set(0, 0, -1), this.f); return this.gone > this.range ? 'miss' : null;
  }
}

// One enemy fighter pilot: attack runs, overshoot, break, evade; shots are rationed by game.shotGap.
export class Pilot {
  constructor(jet, anchor, slot) { this.j = jet; this.anchor = anchor; this.slot = slot; this.state = 'ATTACK'; this.t = 0; this.lockT = 0; this.side = pick([-1, 1]); this.bias = rnd(-60, 60); this.wait = rnd(2, 6); this.aim = null; this.think = 0; this.burst = 0; }
  update(G, dt) {
    const j = this.j, P = G.player, to = V().copy(P.pos).sub(j.pos), d = to.length(), dir = to.clone().divideScalar(d || 1), front = j.f.dot(dir); j.cooldown(dt); this.t -= dt; this.wait -= dt;
    let goal = null, gain = 1.5, sp = 480 + this.bias, limit = .6; const seen = !G.playerSafe && P.hp > 0;
    const inc = G.missiles.find(m => m.mine && m.target === j && m.pos.distanceTo(j.pos) < (m.kind === 'LRM' ? 4200 : 1700));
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
      goal = this.aim.clone().sub(j.pos); if (!seen) { this.ring = (this.ring ?? rnd(0, 6.28)) + dt * .06; goal = V(G.base.x + Math.sin(this.ring) * 7000, 3200, G.base.z + Math.cos(this.ring) * 7000).sub(j.pos); } sp = clamp(P.speed + (d > 5000 ? 140 : d > 1800 ? 40 : -20) + this.bias, 360, 720); j.abCmd = d > 9000 || (front < .2 && d < 4000);
      if (d < 520 || (front < -.2 && d < 1500 && Math.random() < dt * .4)) { this.state = 'EXTEND'; this.t = rnd(3, 5.5); this.side = pick([-1, 1]); }
    }
    // two aircraft circling each other forever: leave and come back
    this.circle = this.state === 'ATTACK' && (d < 3000 ? front < .98 : d < 5000 && !this.locking) ? (this.circle || 0) + dt : 0; if (this.circle > 14) { this.circle = 0; this.state = 'EXTEND'; this.t = rnd(5, 8); this.side = pick([-1, 1]); }
    // stay out of the ground
    const agl = j.pos.y - G.world.height(j.pos.x + j.vd.x * 900, j.pos.z + j.vd.z * 900), low = Math.min(agl, j.pos.y - G.world.height(j.pos.x, j.pos.z)); goal.normalize();
    if (low < 420 + Math.max(0, -j.vd.y) * 1700) { goal.y = Math.max(goal.y, .55); goal.normalize(); gain = 3; limit = 1; }
    if (j.pos.y > 10500) goal.y = Math.min(goal.y, -.1);
    j.thr = clamp((sp - j.speed) / 120 + .5, .15, 1); if (j.speed > sp + 60) j.abCmd = false;
    j.steer(goal.normalize(), gain, dt, limit); j.physics(dt); j.pos.y = Math.max(j.pos.y, G.world.height(j.pos.x, j.pos.z) + 25);
    // weapons
    const sig = P.sig * (P.ab ? 1.18 : 1), ir = d < 4200 && front > .86, rad = d < 13500 * Math.min(1.1, .55 + sig * .5) && front > .8; this.locking = false;
    if (seen && (ir || rad) && this.state === 'ATTACK') {
      this.lockT += dt; this.locking = true;
      if (this.lockT > (ir ? 2 : 3.6) && G.shotGap <= 0 && this.wait <= 0) { const k = ir && j.n.srm > 0 ? 'srm' : rad && d > 2500 && j.n.lrm > 0 ? 'lrm' : null; if (k) { j.n[k]--; this.wait = rnd(9, 15); this.lockT = 0; G.shotGap = G.gap; G.fire(j, k.toUpperCase(), P, false); } }
    } else this.lockT = Math.max(0, this.lockT - dt * 2);
    if (seen && d < 1100 && front > .95 && this.state === 'ATTACK') {      // one-second bursts at the lead point
      this.trig = (this.trig ?? 0) + dt; this.burst -= dt; if (this.trig > 3.4) this.trig = 0;
      if (this.trig < 1 && this.burst <= 0) { this.burst = .09; const e = .015, a = V().copy(P.pos).addScaledVector(P.vd, P.speed * P.scale * d / 1450).sub(j.pos).normalize(); if (a.dot(j.f) > .97) G.bullet(j, a.add(t1.set(rnd(-e, e), rnd(-e, e), rnd(-e, e))).normalize(), false); }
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
