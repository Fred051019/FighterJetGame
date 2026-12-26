// Opening of the fleet strike: the E-2D finds the enemy group, the alarm sounds, the first aircraft are launched. Same film as the PC version's opening.py.
import * as THREE from 'three';
import * as A from './assets.js';
import { V, clamp, rnd } from './sim.js';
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

const SHOTS = [['DECK', 7, '飛行甲板', '鷹眼一號，准許起飛'], ['AIR', 6.5, '鷹眼一號', '抵達 7,600 公尺，雷達開始搜索'], ['SCOPE', 8.5, '鷹眼一號', ''], ['FLEET', 6, '鷹眼一號', '確認目標：山東艦，六艘護航艦'],
  ['ALARM', 7.5, '艦長', '全艦戰鬥部署，兩個編隊立即升空'], ['WING1', 6, '飛行甲板', ''], ['WING2', 5.5, '飛行甲板', '']];
const HOLD = 2.2, STROKE = 2.6, SWEEP = 2.4;

export class Opening {
  constructor(G) { this.G = G; this.S = G.strike; this.i = 0; this.t = 0; this.found = []; this.cat = catapult(2, G.site.y); const d = V().copy(this.S.guide).sub(G.base); this.bearing = Math.atan2(d.x, -d.z); this.km = Math.hypot(d.x, d.z) / 1000; this.heard = []; this.enter(); }
  get name() { return SHOTS[this.i][0]; }
  get hidesPlayer() { return this.i < 4; }
  play(n, v = .8) { const s = this.G.audio.play(n, v); if (s) this.heard.push(s); }
  enter() {
    const n = this.name; if (n === 'DECK') this.play('hawkeye'); else if (n === 'AIR' || n === 'FLEET') this.play('radio'); else if (n === 'ALARM') this.play('klaxon');
    else if (n[0] === 'W') { this.wing = this.S.nextToLaunch(); this.wing?.launch(n === 'WING1' ? 3 : 2, this.S); }
  }
  // the sweep passes the ship's bearing for the second time
  seenAt(s) { const d = V().copy(s.pos).sub(this.G.base), a = (Math.atan2(d.x, -d.z) + 6.2832) % 6.2832; return (a + (a < .8 ? 6.2832 : 0)) / SWEEP + .1; }
  update(dt) {
    this.t += dt; if (this.name[0] === 'W') { for (const w of this.S.wings) if (w.state === 'LAUNCH') w.update(dt, this.S); if (this.wing && this.wing.run > 1.5 && !this.wing.lit) { this.wing.lit = true; this.play('burner_light', 1); } }
    else if (this.name === 'SCOPE') this.S.ships.forEach((s, k) => { if (!this.found.some(f => f.k === k) && this.t > this.seenAt(s)) { this.play(this.found.length ? 'lock_seeking' : 'radio', .5); this.found.push({ k, t: this.t }); } });
    if (this.t >= SHOTS[this.i][1]) { this.t = 0; if (++this.i >= SHOTS.length) { this.i--; this.end(); } else this.enter(); }
  }
  end() { if (this.done) return; this.done = true; for (const s of this.heard) try { s.stop(); } catch {} this.S.hawkeye.g.visible = false; this.G.film = null; this.G.cut = .35; this.S.openingDone(); }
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
    const c = hud.x, { w, h, safe: s } = hud, bar = Math.max(38, h * .115), [n, sec, who, line] = SHOTS[this.i]; let text = line; c.lineWidth = 1; if (n === 'SCOPE') this._scope(hud);
    c.fillStyle = '#000'; c.fillRect(0, 0, w, bar); c.fillRect(0, h - bar, w, bar);
    if (n === 'SCOPE') text = this.found.length === 7 ? `水面艦隊，方位 ${String(Math.round((this.bearing * 57.296 + 360) % 360)).padStart(3, '0')}，距離 ${Math.round(this.km)} 公里` : this.found.length ? '發現新目標' : '第一輪掃描，沒有發現'; else if (n[0] === 'W' && this.wing) text = `${this.wing.name}，${n === 'WING1' ? '三' : '二'}號彈射器，彈射`;
    if (this.t > .35) { const y = h - bar / 2 - s.b * .3, z = 15; c.font = `700 ${z}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`; const a = c.measureText(who).width, b = c.measureText(text).width, x = (w - a - b - 16) / 2; hud.text(who, x, y, z, '#ffc65c', 'left'); hud.text(text, x + a + 16, y, z, '#eef2f4', 'left'); }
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
    if (this.found.length === 7 && (this.t * 3 | 0) % 2) { c.strokeStyle = '#ffcd46'; c.beginPath(); c.arc(X + mid.x / 1e5 * r, Y + mid.z / 1e5 * r, 18, 0, 7); c.stroke(); }
  }
}
