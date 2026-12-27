// The pilots flown by the computer, both sides. A finite state machine on top of the same flight model the player uses (Jet.steer / Jet.control / Jet.physics):
//   PATROL   search, hold a post or a place beside a bomber
//   PURSUIT  get behind the target, lead for the gun, bring the missiles into their envelope; `leave` = short extension to win back speed
//   DEFEND   locked or under fire: barrel roll, hard break or dive across the beam, with flares and chaff
//   RECOVER  too low: roll level and pull up before anything else
import { V, clamp, rnd, pick, stealth, RED } from './sim.js';

export const PATROL = 'PATROL', PURSUIT = 'PURSUIT', DEFEND = 'DEFEND', RECOVER = 'RECOVER';
const UP = V(0, 1, 0), t1 = V(), FLOOR = 420, CEILING = 10500, SHELL = 1450;
// how a type likes to fight. bvr: reach of the radar missile, high: height it returns to, keep: speed (knots) below which it stops turning and runs
const STYLE = { J15: { bvr: 1.6, high: 8300, keep: 340, burn: 520 }, J31: { bvr: 1.05, high: 0, keep: 300, burn: 460 } }, PLAIN = { bvr: 1, high: 0, keep: 250, burn: 0 };

export class Pilot {
  constructor(jet, anchor, slot) {
    this.j = jet; this.anchor = anchor; this.slot = slot; this.style = STYLE[jet.key] || PLAIN; this.state = PATROL; this.t = 0; this.leave = 0; this.lockT = 0; this.side = pick([-1, 1]); this.bias = rnd(-60, 60); this.wait = rnd(2, 6); this.aim = null; this.think = 0; this.burst = 0; this.calm = rnd(0, 4); this.cm = 0; this.move = 'BREAK';
  }
  // ---- senses
  inbound(G) { const j = this.j; let b = null, n = 1e9; for (const m of G.missiles) if ((this.blue ? !m.mine && !m.friend : m.mine || m.friend) && m.target === j && !m.lost && !m.decoy) { const d = m.pos.distanceTo(j.pos); if (d < (m.kind === 'LRM' ? 5200 : 2300) && d < n) { n = d; b = m; } } return b; }
  painted(G) { const j = this.j; if (!this.blue && G.target === j && G.locked && G.player.pos.distanceTo(j.pos) < 11000) return true; for (const e of this.blue ? G.jets : G.strike?.wings || []) { const p = e.pilot; if (p !== this && p?.foe === j && p.locking && p.lockT > 1) return true; } return false; }
  low(G) { const j = this.j, w = G.world, p = j.pos, a = Math.min(p.y - w.height(p.x + j.vd.x * 900, p.z + j.vd.z * 900), p.y - w.height(p.x, p.z)); return Math.min(a - FLOOR - Math.max(0, -j.vd.y) * 900, a - j.pullOut(4.5) - 500); }

  // ---- which state
  decide(G, dt, seen, d) {
    const j = this.j; this.t -= dt; this.calm -= dt; this.leave = Math.max(0, this.leave - dt); const room = this.low(G);
    if (room < 0) { this.state = RECOVER; return; } if (this.state === RECOVER && (room < 260 || j.vd.y < -.02)) return;
    const m = this.inbound(G), lock = !m && this.calm <= 0 && this.painted(G);
    if (this.state !== DEFEND && (m || lock)) { if (m || Math.random() < .55) { this.state = DEFEND; this.threat = m; this.t = m ? rnd(2.4, 3.8) : rnd(1.6, 2.6); this.side = pick([-1, 1]); this.cm = rnd(0, .35); this.shots = m ? 3 : 1; this.move = room > 1500 && j.margin() > 1.7 && (!m || m.kind === 'SRM') ? pick(['ROLL', 'BREAK']) : room > 2600 ? pick(['BREAK', 'DIVE']) : 'BREAK'; return; } this.calm = rnd(3, 6); }
    if (this.state === DEFEND) { if (this.t > 0) return; this.calm = rnd(5, 9); }
    this.state = seen && !(this.anchor?.hp > 0 && d >= 7000) ? PURSUIT : PATROL;
  }
  // ---- what to do in it: direction, gain, speed, share of the G limit
  defend(G, dt) {
    const j = this.j, right = V().crossVectors(j.vd, UP).normalize(); j.abCmd = true;
    if (this.shots > 0 && (this.cm -= dt) <= 0) { const k = !this.threat ? pick(['flare', 'chaff']) : this.threat.kind === 'SRM' ? 'flare' : 'chaff'; this.shots--; this.cm = rnd(.35, .6); if (j.n[k] > 0 && Math.random() < .8) { j.n[k]--; G.decoy(j, k === 'chaff'); } }
    if (this.move === 'ROLL' && this.t > .5) return null;      // flown by hand in update()
    const g = right.multiplyScalar(this.side).addScaledVector(j.vd, .22); g.y += this.move === 'DIVE' ? -.42 : Math.sin(this.t * 2.1) * .35; return [g, 3, 620, .95];
  }
  patrol(G, dt) {
    const j = this.j, a = this.anchor; j.abCmd = false;
    if (a && a.hp > 0) { const s = V().crossVectors(a.vd, UP).normalize(), g = V().copy(a.pos).addScaledVector(s, this.slot[0]).addScaledVector(a.vd, 900 - this.slot[1]); g.y += 180; const gap = V().copy(a.pos).addScaledVector(a.vd, -this.slot[1]).sub(j.pos).dot(a.vd); return [g.sub(j.pos), .9, clamp(a.speed + gap * .25, 260, 640), .6]; }
    this.ring = (this.ring ?? rnd(0, 6.28)) + dt * .06; return [V(G.base.x + Math.sin(this.ring) * 7000, 3200, G.base.z + Math.cos(this.ring) * 7000).sub(j.pos), 1.5, 480 + this.bias, .6];      // everybody has a place of his own on the ring
  }
  pursue(G, dt, P, d, front) {
    const j = this.j, S = this.style, right = V().crossVectors(j.vd, UP).normalize();
    if (this.leave > 0) { const g = V().copy(j.vd).addScaledVector(right, this.side * .25); g.y = S.high ? .16 : .1; j.abCmd = !!S.high && j.speed < S.burn; return [g, 1.5, 620, .6]; }
    if ((this.think -= dt) <= 0 || !this.aim) {      // pure pursuit far out, lead for the gun close in
      this.think = rnd(.1, .2); const gun = d < 1500, lead = gun ? d / SHELL : Math.min(2.4, d / 1200) * rnd(.35, .7), e = gun ? 7 : 24; this.aim = V().copy(P.pos).addScaledVector(P.vd, P.speed * (P.scale ?? 1) * lead).add(t1.set(rnd(-e, e), rnd(-e, e), rnd(-e, e)));
      if (!gun && P.f && d < 3200 && P.f.dot(t1.copy(j.pos).sub(P.pos).divideScalar(d)) > -.3) this.aim.addScaledVector(P.vd, -600);      // not on his tail yet: aim behind him
    }
    const g = this.aim.clone().sub(j.pos); if (S.high && d > 6500) g.y = Math.max(g.y, clamp((S.high - j.pos.y) * 1.4, -.05 * d, .3 * d));
    j.abCmd = d > 9000 || (front < .2 && d < 4000) || j.speed < S.burn;
    if (d < 520 || (front < -.2 && d < 1500 && Math.random() < dt * .4) || (j.speed < S.keep && d < 5000)) { this.leave = rnd(3, 5.5); this.side = pick([-1, 1]); }
    this.circle = d < 3000 ? (front < .98 ? (this.circle || 0) + dt : 0) : d < 5000 && !this.locking ? (this.circle || 0) + dt : 0; if (this.circle > 14) { this.circle = 0; this.leave = rnd(5, 8); this.side = pick([-1, 1]); }      // two aircraft circling each other for ever
    return [g, 1.5, clamp(P.speed + (d > 5000 ? 140 : d > 1800 ? 40 : -20) + this.bias, 360, 720), d < 2600 ? .9 : .6];
  }

  update(G, dt) {
    const j = this.j, P = this.foe || G.player, me = P === G.player, to = V().copy(P.pos).sub(j.pos), d = to.length(), front = j.f.dot(to.divideScalar(d || 1)), seen = (!me || !G.playerSafe) && P.hp > 0; j.cooldown(dt); this.wait -= dt; this.decide(G, dt, seen, d);
    let o; if (this.state === RECOVER) { const f = V().copy(j.vd).setY(0); if (f.lengthSq() < .01) f.copy(j.f).setY(0); f.normalize(); f.y = .6; j.abCmd = true; o = [f, 3, 560, 1]; } else o = this.state === DEFEND ? this.defend(G, dt) : this.state === PATROL ? this.patrol(G, dt) : this.pursue(G, dt, P, d, front);
    if (!o) { j.thr = 1; j.control(.62, this.side, 0, dt); }      // barrel roll: steady pull with full aileron
    else { const [g, gain, sp, hard] = o; g.normalize(); if (j.pos.y > CEILING) g.y = Math.min(g.y, -.1); j.thr = clamp(j.trim + (sp - j.speed) * .0035, .12, 1); if (j.speed > sp + 60) j.abCmd = false; else if (sp - j.speed > 130) j.abCmd = true; j.steer(g.normalize(), gain, dt, hard); }
    j.physics(dt); j.pos.y = Math.max(j.pos.y, G.world.height(j.pos.x, j.pos.z) + 25); this.weapons(G, dt, P, me, seen, d, front);
  }
  weapons(G, dt, P, me, seen, d, front) {
    const j = this.j, S = this.style, sig = P.sig * stealth(P) * (P.ab ? 1.18 : 1), ir = d < 4200 && front > .86, reach = 13500 * S.bvr * Math.min(1.1, .55 + sig * .5), rad = d < Math.min(this.sight || 1e9, reach) && front > .8, on = this.state === PURSUIT && this.leave <= 0; this.locking = false;
    if (seen && (ir || rad) && on) {
      this.lockT += dt * (this.dull || 1); this.locking = true;
      if (this.lockT > (ir ? 2 : 3.6) && (!me || G.shotGap <= 0) && this.wait <= 0) {
        const k = ir && j.n.srm > 0 ? 'srm' : rad && d > 2500 && j.n.lrm > 0 ? 'lrm' : null; if (k) {
          j.n[k]--; this.wait = S.bvr > 1.3 && k === 'lrm' ? rnd(7, 11) : rnd(9, 15); this.lockT = 0; if (me) G.shotGap = G.gap; const m = G.fire(j, k.toUpperCase(), P, false); if (k === 'lrm' && S.bvr > 1) { m.range *= S.bvr * 1.15; m.life *= 1.3; } if (this.blue) m.friend = true; else if (RED[j.key]) m.mesh = k === 'srm' ? 'PL10' : 'PL15';
          if (S.high && k === 'lrm' && d > 6000) { this.leave = rnd(2.5, 4.5); this.side = pick([-1, 1]); }      // J-15: shoot from far away, turn off, keep the height
        } }
    } else this.lockT = Math.max(0, this.lockT - dt * 2);
    if (seen && d < 1100 && front > .95 && !(this.blue && !j.n.gun) && on) {      // one-second bursts at the lead point
      this.trig = (this.trig ?? 0) + dt; this.burst -= dt; if (this.trig > 3.4) this.trig = 0;
      if (this.trig < 1 && this.burst <= 0) { this.burst = .09; const e = .015, a = V().copy(P.pos).addScaledVector(P.vd, P.speed * (P.scale ?? 1) * d / SHELL).sub(j.pos).normalize(); if (a.dot(j.f) > .97) G.bullet(j, a.add(t1.set(rnd(-e, e), rnd(-e, e), rnd(-e, e))).normalize(), false, me ? null : P); }
    }
  }
}
