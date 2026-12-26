// Opening of the fleet strike: the E-2D finds the enemy group, the alarm sounds, the first aircraft are launched. Same film as the PC version's opening.py.
import * as THREE from 'three';
import * as A from './assets.js';
import { V, clamp, rnd, Jet, Missile } from './sim.js';
import { LINES, WHO } from './awacs.js';
import { cruise } from './raid.js';
import { smooth } from './trip.js';

const HUB = [3.306, .954, 2.719], DOME = [0, 3.432, -2.826], WHEEL = 2.26, AHEAD = 9000, R = 4000, HIGH = 7600, SPEED = 150;
const turn = (q, chi, pitch = 0, bank = 0) => q.setFromEuler(new THREE.Euler(pitch, -chi, -bank, 'YXZ')), at = (o, x, y, z, out = V()) => { const c = Math.cos(o.chi), s = Math.sin(o.chi); return out.set(o.x + x * c + z * s, o.y + y, -(o.n - x * s + z * c)); };
// waist catapult 3 and bow catapult 2 of the carrier: start and end of the track, [right, ahead]
export const CATS = { 3: [[-30.1, 4], [-36.7, 92]], 2: [[-12.1, 95], [-14.8, 198]] };
export function catapult(n, y) { const [a, b] = CATS[n]; return { x: a[0], n: a[1], y, chi: Math.atan2(b[0] - a[0], b[1] - a[1]), len: Math.hypot(b[0] - a[0], b[1] - a[1]) }; }

export class Hawkeye {
  constructor(world, base, out) {
    this.world = world; this.mid = V().copy(base).setY(HIGH).addScaledVector(out, AHEAD); this.g = new THREE.Group(); this.props = []; this.t = 0; world.scene.add(this.g); this.g.visible = false;
    const put = async (k, o) => { for (const p of await A.model(k)) { const m = new THREE.Mesh(p.geo, p.mat); m.castShadow = p.kind !== 2; o.add(m); } }, sub = p => { const o = new THREE.Group(); o.position.set(p[0], p[1], -p[2]); this.g.add(o); return o; };
    put('E2D', this.g); put('E2DDOME', this.dome = sub(DOME)); for (const s of [1, -1]) { const o = sub([s * HUB[0], HUB[1], HUB[2]]); this.props.push(o); put('E2DPROP', o); } put('E2DGEAR', this.gear = sub([0, 0, 0])); this.gear.visible = false;
  }
  orbit(t) { const a = t * SPEED / R; return { p: V(Math.sin(a) * R, 0, -Math.cos(a) * R).add(this.mid), chi: a + Math.PI / 2 }; }
  show(p, chi, pitch, bank, wheels, t) { const g = this.g; g.position.copy(p); turn(g.quaternion, chi, pitch, bank); this.dome.rotation.y = -t * .63; for (const o of this.props) o.rotation.z = -t * 23; this.gear.visible = wheels; }
  station(t) { const { p, chi } = this.orbit(t); this.g.visible = p.distanceTo(this.world.cam.position) < 9000; if (this.g.visible) this.show(p, chi, 0, .209, false, t); }
  dispose() { this.world.scene.remove(this.g); }
}

// shot, seconds, voices: [second, line of awacs.js]
const SHOTS = [['DECK', 7, [[.7, 'f_deck']]], ['AIR', 5.5, [[.5, 'f_air']]], ['SCOPE', 8, [[1.2, 'f_new'], [4.4, 'f_group']]], ['FLEET', 6.5, [[.5, 'f_fleet']]], ['J15', 7, [[.6, 'f_j15']]], ['VAMPIRE', 5.5, [[.3, 'f_vampire']]], ['IMPACT', 8.5, [[.2, 'f_brace']]],
  ['ALARM', 7.5, [[1, 'f_alarm']]], ['WING1', 6, [[.5, 'f_wing1']]], ['WING2', 5.5, [[.5, 'f_wing2']]]];
const FAST = 290, ECHELON = [[0, 0, 0], [-27, -2, -24], [27, 3, -24], [54, 5, -48]];      // YJ-83K, m/s; places of the four J-15s
const HOLD = 2.2, STROKE = 2.6, SWEEP = 2.4;

export class Opening {
  constructor(G) { this.G = G; this.S = G.strike; this.i = 0; this.t = 0; this.found = []; this.cat = catapult(2, G.site.y); const d = V().copy(this.S.guide).sub(G.base); this.bearing = Math.atan2(d.x, -d.z); this.km = Math.hypot(d.x, d.z) / 1000; this.heard = []; this.voice = this.S.awacs.voice; this.flight = [];
    this.ship = this.S.raid.escorts[0]; this.way = V().copy(this.ship.pos).sub(this.S.guide).setY(0).normalize(); this.side = V(-this.way.z, 0, this.way.x); this.jets = ECHELON.map(() => { const j = new Jet('J15'); j.gear = 0; return j; }); this.fly(); this.enter(); }
  get name() { return SHOTS[this.i][0]; }
  get hidesPlayer() { return this.i < 7; }
  play(n, v = .8) { const s = this.G.audio.play(n, v); if (s) this.heard.push(s); }
  enter() {
    const n = this.name; this.cues = [...SHOTS[this.i][2]]; this.line = null; this.flight = []; if (n === 'DECK') this.play('hawkeye');
    else if (n === 'VAMPIRE') this.flight = [[0, 0], [-17, 26], [-36, 58], [15, 82]].map(([x, z]) => this.missile(x, z - 11500));
    else if (n === 'IMPACT') { this.flight = [this.missile(-34, -FAST * 3.5), this.missile(10, -FAST * 4.4)]; this.flight[0].stops = true; }      // the guns stop the first one, the second one gets through
    else if (n === 'ALARM') this.play('klaxon');
    else if (n[0] === 'W') { this.wing = this.S.nextToLaunch(); this.wing?.launch(n === 'WING1' ? 3 : 2, this.S); }
  }
  // ---- the attack of the J-15s: they fly at our destroyer, 47 km away
  fly() { const t = this.t; this.jets.forEach((j, k) => { const [x, y, z] = ECHELON[k], sway = Math.sin(t * .9 + k * 1.7); j.pos.copy(this.G.base).setY(1500 + y + .5 * Math.cos(t * .7 + k)).addScaledVector(this.way, z - 47000 + 245 * t).addScaledVector(this.side, x + .6 * sway); turn(j.q, Math.atan2(this.way.x, -this.way.z), 0, .028 * sway); j.axes(); j.vd.copy(this.way); j.speed = 480; j.burn = 0; }); }
  missile(x, along) { const m = cruise(new Missile('SSM', V().copy(this.ship.pos).setY(9).addScaledVector(this.way, along).addScaledVector(this.side, x), this.way, this.ship, false)); m.q.setFromUnitVectors(V(0, 0, -1), this.way); m.age = 20; m.speed = FAST; return m; }
  attack(dt) {
    const n = this.name, G = this.G, W = G.world; if (n === 'J15') {
      this.fly(); this.jets.forEach((j, k) => { const m = this.flight[k] ??= Object.assign(this.missile(0, 0), { age: 0, speed: 245, fall: 0 }); if (this.t < 2.5 + .42 * k) { m.pos.set(0, -1.45, 1).applyQuaternion(j.q).add(j.pos); return; } if (!m.age && !(k & 1)) this.play('asm_launch', .9);
        m.age += dt; if (m.age < .55) m.fall = Math.min(26, m.fall + 9.81 * dt); else { m.fall *= Math.exp(-1.1 * dt); m.speed += 62 * dt; } m.pos.addScaledVector(m.f, m.speed * dt); m.pos.y -= m.fall * dt; });      // half a second of free fall, then the motor
    } else for (const m of this.flight) { m.age += dt; m.pos.addScaledVector(m.f, FAST * dt); G.fx.spray(m.pos, FAST * dt, m); }
    for (const m of this.flight) if (m.age > .55) { W.glow(V().copy(m.pos).addScaledVector(m.f, -2.4), .9, 3.4, 2, 1, 2.6); if (n === 'J15') for (let i = 0; i < 2; i++) W.puff(V().copy(m.pos).addScaledVector(m.f, -4 - 5 * i), V(rnd(-1, 1), rnd(-1, 1), rnd(-1, 1)), 2.6, [.86, .87, .9], .42, .8, 4.6); }
    if (n !== 'IMPACT') return; for (const m of this.S.raid.guns.update(dt, this.flight, [], [], (s, p) => G.audio.at(s, p, .9))) m.hp = 1;      // the film decides, not the dice
    this.flight = this.flight.filter(m => { const left = V().copy(this.ship.pos).sub(m.pos).dot(m.f); if (m.stops && left < 150) { W.blast(m.pos, 1.1); this.play('blast_near_0', .7); return false; } if (!m.stops && left < 9) { G.fx.hit(this.ship, m); this.play('ship_hit', 1); this.struck = this.t; return false; } return true; });
  }
  // the sweep passes the ship's bearing for the second time
  seenAt(s) { const d = V().copy(s.pos).sub(this.G.base), a = (Math.atan2(d.x, -d.z) + 6.2832) % 6.2832; return (a + (a < .8 ? 6.2832 : 0)) / SWEEP + .1; }
  update(dt) {
    this.t += dt; this.voice.update(dt); while (this.cues.length && this.t >= this.cues[0][0]) { this.line = this.cues.shift()[1]; this.voice.speak(this.line); } this.attack(dt); this.G.fx.update(dt);
    if (this.name[0] === 'W') { for (const w of this.S.wings) if (w.state === 'LAUNCH') w.update(dt, this.S); if (this.wing && this.wing.run > 1.5 && !this.wing.lit) { this.wing.lit = true; this.play('burner_light', 1); } }
    else if (this.name === 'SCOPE') this.S.ships.forEach((s, k) => { if (!this.found.some(f => f.k === k) && this.t > this.seenAt(s)) { this.play('lock_seeking', .4); this.found.push({ k, t: this.t }); } });
    if (this.t >= SHOTS[this.i][1]) { this.t = 0; if (++this.i >= SHOTS.length) { this.i--; this.end(); } else this.enter(); }
  }
  end() { if (this.done) return; this.done = true; for (const s of this.heard) try { s.stop(); } catch {} this.voice.stop(); this.flight = []; this.S.raid.guns.rounds = []; this.S.hawkeye.g.visible = false; this.G.film = null; this.G.cut = .35; this.S.openingDone(); }
  get noise() { const n = this.name, w = this.wing; return n === 'DECK' ? [.35, 0] : n === 'AIR' ? [.3, 0] : n[0] === 'W' && w ? [1, w.jet.burn * clamp(1.4 - w.jet.pos.distanceTo(this.G.world.cam.position) / 500, 0, 1)] : [0, 0]; }

  _e2d() {
    if (this.name === 'AIR') { const o = this.S.hawkeye.orbit(this.t); return [o.p, o.chi, 0, .209, false]; }
    const c = this.cat, t = Math.max(0, this.t - HOLD), a = 2 * c.len / STROKE ** 2, k = Math.min(t, STROKE); let s = .5 * a * k * k, up = 0; if (t > STROKE) { const u = t - STROKE; s += a * k * u; up = 2.2 * u * u; }
    return [at(c, 0, WHEEL + up, s), c.chi, .157 * smooth((t - STROKE + .1) / 1.4), 0, true];
  }
  camera(C) {
    const n = this.name, q = this.t / SHOTS[this.i][1], G = this.G, y = G.site.y; let cam, aim;
    if (n === 'DECK') { cam = at(this.cat, -17, 2.4, 40); aim = this._e2d()[0].add(V(0, .8, 0)); }
    else if (n === 'AIR') { const [p, chi] = this._e2d(), a = chi + (150 - 95 * q) / 57.3, d = 30 - 5 * q; cam = V(Math.sin(a) * d, 6.5 - 5 * q, -Math.cos(a) * d).add(p); aim = p.clone().add(V(0, .8, 0)); }
    else if (n === 'SCOPE' || n === 'FLEET') { const s = this.S.ships[0], f = s.f, r = V(-f.z, 0, f.x); cam = V().copy(s.pos).addScaledVector(f, 330 - 70 * q).addScaledVector(r, 150 - 40 * q).setY(34 + 16 * q); aim = V().copy(s.pos).addScaledVector(f, 40).setY(22); }
    else if (n === 'J15') { const p = this.jets[0].pos, e = smooth((this.t - 3) / 2.5); cam = V().copy(p).addScaledVector(this.way, 62 - 26 * q).addScaledVector(this.side, -30 - 4 * q).add(V(0, 9 - 11 * q, 0)); aim = V().copy(p).addScaledVector(this.side, 9).addScaledVector(this.way, 24 * e - 16).add(V(0, -2.5 * q, 0)); }
    else if (n === 'VAMPIRE') { const p = this.flight[0].pos; cam = V().copy(p).addScaledVector(this.way, 12 * q - 30).addScaledVector(this.side, 15 + 3 * q).add(V(0, 5 - 2 * q, 0)); aim = V().copy(p).addScaledVector(this.way, 34).add(V(0, .4, 0)); }
    else if (n === 'IMPACT') { const p = this.ship.pos, k = this.struck === undefined ? 0 : .8 * Math.exp(-2.4 * (this.t - this.struck)); cam = V().copy(p).addScaledVector(this.way, 24 * q - 225).addScaledVector(this.side, 112 - 10 * q).add(V(k * Math.sin(this.t * 47), 17 + 9 * q + k * Math.sin(this.t * 39), 0)); aim = V().copy(p).addScaledVector(this.way, -20).add(V(0, 14, 0)); }
    else if (n === 'ALARM') { cam = V(-34 + 10 * q, y + 13 - 7.5 * q, -(104 + 26 * q)); aim = V(9, y + 5 + 3 * (1 - q), -40); }
    else { const w = this.wing, o = w.cat, p = V().copy(w.jet.pos); if (n === 'WING1') { cam = at(o, 11.5, 2.2, 27); aim = p.setY(p.y + .3); } else { cam = at(o, 7.5, 6.2, -23 + 6 * q); aim = p.add(V(Math.sin(o.chi) * 6, 1, -Math.cos(o.chi) * 6)); } }
    C.position.copy(cam); C.up.set(0, 1, 0); C.lookAt(aim); C.near = 1; if (Math.abs(C.fov - 52) > .05 || C.userData.n !== 1) { C.fov = 52; C.userData.n = 1; C.updateProjectionMatrix(); }
  }
  // what moves in the picture besides the ships and the wingmen
  scene(dt, crew) {
    const H = this.S.hawkeye, n = this.name, c = this.cat, W = this.G.world; H.g.visible = this.i < 2; if (this.i < 2) H.show(...this._e2d(), this.t);
    if (n !== 'DECK' || !crew) return; crew.put('CREW:yellow:' + (this.t > 1.5 ? 'point' : 'up'), c, -14.5, 0, 12, Math.PI / 2); crew.put('CREW:green:kneel', c, -13.4, 0, 6, Math.PI / 2);
    if (this.t < 4.6) for (let i = 0; i < 2; i++) if (Math.random() < dt * 45) W.puff(at(c, rnd(-.4, .4), .1, rnd(0, 16)), V(rnd(-1, 1), 1.6, rnd(-1, 1)), 1.7, [.9, .9, .92], .3, .4, 2.8, 0, .5);
  }
  // ---- words, black bars and the radar scope, on the head-up display's canvas
  draw(hud) {
    const c = hud.x, { w, h, safe: s } = hud, bar = Math.max(38, h * .115), [n, sec] = SHOTS[this.i]; c.lineWidth = 1; if (n === 'SCOPE') this._scope(hud);
    c.fillStyle = '#000'; c.fillRect(0, 0, w, bar); c.fillRect(0, h - bar, w, bar);
    if (this.line) { const [k, text] = LINES[this.line], who = WHO[k]; const y = h - bar / 2 - s.b * .3, z = 15; c.font = `700 ${z}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`; const a = c.measureText(who).width, b = c.measureText(text).width, x = (w - a - b - 16) / 2; hud.text(who, x, y, z, '#ffc65c', 'left'); hud.text(text, x + a + 16, y, z, '#eef2f4', 'left'); }
    const k = Math.max(1 - this.t / .3, 1 - (sec - this.t) / .25, 0); if (k > 0) { c.fillStyle = `rgba(0,0,0,${Math.min(1, k)})`; c.fillRect(0, 0, w, h); }
  }
  _scope(hud) {
    const c = hud.x, { w, h } = hud, r = h * .335, X = w * .3, Y = h * .5, S = this.S, g = '#184a3a', P = (a, d) => [X + Math.sin(a) * d, Y - Math.cos(a) * d]; c.fillStyle = '#050e0f'; c.fillRect(0, 0, w, h); c.strokeStyle = g; for (const k of [1, 2, 3, 4]) { c.beginPath(); c.arc(X, Y, r * k / 4, 0, 7); c.stroke(); }
    for (let a = 0; a < 360; a += 30) { const q = a / 57.296; hud.line(...P(q, r * .96), ...P(q, r)); hud.text(String(a).padStart(3, '0'), ...P(q, r + 13), 9, '#3c8c69', 'center', 400); }
    const now = this.t * SWEEP; c.lineWidth = 2; for (let i = 0; i < 34; i++) { const k = 1 - i / 34; c.strokeStyle = `rgba(52,220,126,${k * k})`; hud.line(X, Y, ...P(now - i * .022, r)); } c.fillStyle = '#6ecdff'; c.beginPath(); c.arc(X, Y, 3.5, 0, 7); c.fill();
    const x = w * .56; let y = h * .2; hud.text('AN/APY-9 海面搜索', x, y, 14, '#5af08c', 'left'); hud.text('範圍 100 公里', x, y + 18, 11, '#3c8c69', 'left', 400); y += 44;
    const base = this.G.base, mid = V().copy(S.guide).sub(base); for (const { k, t } of this.found) {      // the group is drawn larger than to scale, or it would be one dot
      const s = S.ships[k], d = V().copy(s.pos).sub(base).sub(mid).multiplyScalar(2.6).add(mid), px = X + d.x / 1e5 * r, py = Y + d.z / 1e5 * r, fresh = this.t - t < .8, col = fresh ? '#ffcd46' : '#ff5c4e'; c.fillStyle = c.strokeStyle = col; c.lineWidth = 1.5; k ? c.strokeRect(px - 3, py - 3, 6, 6) : c.fillRect(px - 3.5, py - 3.5, 7, 7);
      const o = V().copy(s.pos).sub(base), deg = Math.round((Math.atan2(o.x, -o.z) * 57.296 + 360) % 360); hud.text(`${String(deg).padStart(3, '0')}　${Math.round(Math.hypot(o.x, o.z) / 1000)} 公里　${s.kind === 'CV17' || s.kind === 'T901' ? '大型艦' : '作戰艦'}`, x, y, 12, fresh ? '#ffcd46' : '#eef2f4', 'left', 400); y += 18; }
    if (this.found.length) { const v = S.course, x0 = X + mid.x / 1e5 * r, y0 = Y + mid.z / 1e5 * r; c.strokeStyle = '#ff5c4e'; c.setLineDash([5, 4]); hud.line(x0 + v.x * 20, y0 + v.z * 20, x0 + v.x * r * .62, y0 + v.z * r * .62); c.setLineDash([]); }      // it is coming at us
    if (this.found.length === 7 && (this.t * 3 | 0) % 2) { c.strokeStyle = '#ffcd46'; c.beginPath(); c.arc(X + mid.x / 1e5 * r, Y + mid.z / 1e5 * r, 18, 0, 7); c.stroke(); }
  }
}
