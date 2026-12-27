// Spectator view: look at every aircraft and ship from any side while the world stands still. Same idea as the PC version's free_camera.py.
// The list holds everything that is in the mission now, then a display copy of every other type.
import * as THREE from 'three';
import * as A from './assets.js';
import { V, JETS, BOMBERS, clamp } from './sim.js';
import { ESCORTS } from './naval.js';
import { Hawkeye } from './opening.js';

const PLANES = ['F22', 'F16', 'F15', 'F35', 'F18', 'EA18G', 'J15', 'J31'], BIG = { B52: 49, B1: 45, B2: 46 };
const SHIPS = [...ESCORTS.map(e => [e.key, e.full, e.len]), ['SHANDONG', '山東艦', 305], ['DESTROYER', '055 驅逐艦', 180], ['FRIGATE', '054A 護衛艦', 134], ['SHIP901', '901 補給艦', 241]];
const WHEELS = { F22: 1, F16: 1, F15: 1, F35: 1, F18: 1, EA18G: 1, J15: 1, J31: 1, E2D: 1 };
// direction of the camera from the nose, height angle
export const SIDES = { front: ['前', 0, 4], rear: ['後', 180, 6], left: ['左', -90, 3], right: ['右', 90, 3], top: ['上', 180, 86], below: ['下', 0, -80] };
const name = k => JETS[k]?.name || BOMBERS[k].name, level = f => new THREE.Quaternion().setFromAxisAngle(V(0, 1, 0), Math.atan2(-f.x, -f.z));
const X = V(), Y = V(), Z = V();

export class Spectator {
  constructor(G) {
    this.G = G; this.W = G.world; this.copies = []; this.gear = false; this.at = V(); this.yaw = this.el = 0; this.dist = 30; this.off = V(); this.i = 0; this.gone = false; this.list = this.gather(); this.show(0);
  }
  get now() { return this.list[this.i]; }
  // ---- what there is to see
  gather() {
    const G = this.G, L = [], seen = new Set(), jet = (j, side, title) => { seen.add(j.key); L.push({ name: title || name(j.key), side, len: 18, key: j.key, jet: j, where: () => [j.pos, j.q] }); };
    const ship = (s, title, side, len, h = 9) => { seen.add(s.key); L.push({ name: title, side, len, key: s.key, ship: true, h, where: () => [s.pos, s.q] }); }, title = Object.fromEntries(SHIPS.map(s => [s[0], s[1]]));
    if (!G.dead) { jet(G.player, '你的戰機'); L[0].mine = true; } const S = G.strike;
    if (S) for (const w of S.wings) if (w.shown) jet(w.jet, '隊友', w.name);
    for (const j of G.jets) if (j.hp > 0) jet(j, '敵機');
    for (const b of G.bombers) if (b.hp > 0) { seen.add(b.key); L.push({ name: name(b.key), side: '敵機', len: BIG[b.key], key: b.key, where: () => [b.pos, b.q] }); }
    if (S) { seen.add('E2D'); const h = S.hawkeye; L.push({ name: 'E-2D 預警機', side: '友軍', len: 22, key: 'E2D', where: () => [h.g.position, h.g.quaternion] }); }
    if (G.site.ship) {
      const base = V(0, 0, 0), q = new THREE.Quaternion(); L.push({ name: '甘迺迪號航空母艦', side: '友軍', len: 333, key: 'CARRIER', ship: true, h: 16, where: () => [base, q] });
      for (const s of S ? S.raid.escorts : G.friends) if (s.hp > 0) ship(s, s.full, '友軍', s.len); for (const s of G.ships) if (s.hp > 0) ship(s, S ? s.name : title[s.key], '敵艦', s.len || (s.key === 'FRIGATE' ? 134 : 155));
    }
    this.more(L, seen, G.site.ship); return L;
  }
  // display copies: aircraft in clear air, ships on open water near the player
  more(L, seen, sea) {
    const G = this.G, W = this.W, p = G.player.pos, q = level(G.player.f), put = (x, z) => V(x, 0, -z).applyQuaternion(q).add(p); let n = 0;
    for (const k of [...PLANES, ...Object.keys(BIG), 'E2D']) {
      if (seen.has(k)) continue; const pos = put(420 + 90 * (n % 4), 260 + 110 * (n / 4 | 0)); n++; pos.y = Math.max(p.y + 160, W.height(pos.x, pos.z) + 400); const s = { name: k === 'E2D' ? 'E-2D 預警機' : name(k), side: '展示', len: k === 'E2D' ? 22 : BIG[k] || 18, key: k, copy: true, where: () => [pos, q] }; L.push(s);
    }
    if (!sea) return; const taken = L.filter(s => s.ship).map(s => s.where()[0]), free = c => taken.every(o => Math.hypot(o.x - c.x, o.z - c.z) > 650);
    for (const [k, title, len] of SHIPS) {
      if (seen.has(k)) continue; let pos = null; for (const d of [1800, 2700, 3600, 4500]) for (let i = 0; i < 9 && !pos; i++) { const a = .4 + i * .69, c = put(Math.sin(a) * d, Math.cos(a) * d).setY(0); if (free(c)) pos = c; }
      if (!pos) return; taken.push(pos); L.push({ name: title, side: '展示', len, key: k, ship: true, copy: true, h: 9, where: () => [pos, q] });
    }
  }
  // the models of a display copy are fetched when it is looked at
  async build(s) {
    if (s.asked) return; s.asked = true; const W = this.W; let c;
    try {
      if (s.key === 'E2D') { const h = new Hawkeye(W, V(), V(0, 0, -1)); h.g.visible = true; c = { update: (p, q, o) => { h.g.position.copy(p); h.g.quaternion.copy(q); h.gear.visible = o.gear > .5; }, dispose: () => h.dispose() }; }
      else if (s.ship) c = await W.ship(s); else { c = await W.aircraft(s.key, true, false, s.key === 'EA18G' ? 'SEAD' : 'AIR'); c.nearD = 400; c.setStores({ SRM: 9, LRM: 12, ASM: 9 }); }
    } catch (e) { console.warn('spectator', e); s.asked = false; return; }
    if (this.gone) return c.dispose(); s.craft = c; this.copies.push(c);
  }
  // an aircraft of the mission that has only its distant model gets the full one
  async refine(s) {
    const G = this.G, j = s.jet, M = G.crafts, c = M?.get(j); if (!j || s.mine || s.asked || !c || c.has) return; s.asked = true;
    try { const n = await this.W.aircraft(j.key, true, false, j.wing?.task); n.nearD = 130; if (M === G.crafts && M.get(j) === c) { c.dispose(); M.set(j, n); } else n.dispose(); } catch { s.asked = false; }
  }
  // ---- camera: turns about the point that is looked at
  show(i, turn = 35, up = 12) {
    const n = this.list.length; this.i = (i + n) % n; const s = this.now, [, q] = s.where(), wide = innerWidth / innerHeight, low = up < -45 && (s.ship || (s.mine && this.G.trip.ground)); if (s.copy) this.build(s); else this.refine(s);
    if (low) { turn = s.ship ? 30 : 13; up = s.ship ? 1 : -4; }      // no view from under water or from under the runway
    if (s.ship && up > 45) turn = 90;      // the length of a ship lies along the wide side of the screen
    this.yaw = turn / 57.3; this.el = up / 57.3; this.off.set(0, 0, 0); this.dist = s.len * (s.ship ? .85 : s.len < 30 ? 1.2 : 1) * (!s.ship && Math.abs(up) > 45 ? 1.3 : 1) / Math.min(1, wide / 1.7); this.min = s.ship ? 12 : 4; this.base = level(X.set(0, 0, -1).applyQuaternion(q)).clone();
  }
  side(k) { this.show(this.i, SIDES[k][1], SIDES[k][2]); }
  turn(dx, dy) { this.yaw += dx * .007; this.el = clamp(this.el + dy * .006, -1.5, 1.5); }
  zoom(k) { this.dist = clamp(this.dist * k, this.min, 1500); }
  // two fingers: the scene follows the fingers
  move(dx, dy) { const C = this.W.cam, k = 2 * Math.tan(C.fov / 114.6) * this.dist / innerHeight; this.off.addScaledVector(X.setFromMatrixColumn(C.matrixWorld, 0), -dx * k).addScaledVector(Y.setFromMatrixColumn(C.matrixWorld, 1), dy * k); const m = this.now.len * 4 + 200; if (this.off.length() > m) this.off.setLength(m); }
  get wheels() { const s = this.now; return s.copy && !!WHEELS[s.key]; }
  tick() {
    const s = this.now, G = this.G, C = this.W.cam; for (const o of this.list) if (o.craft) o.craft.update(...o.where(), { gear: this.gear ? 1 : 0 });
    const f = this.at.copy(s.where()[0]).add(this.off); f.y += s.h || 0; const e = this.el, d = Z.set(Math.sin(this.yaw) * Math.cos(e), Math.sin(e), -Math.cos(this.yaw) * Math.cos(e)).applyQuaternion(this.base);
    C.position.copy(f).addScaledVector(d, this.dist); const p = C.position; let low = this.W.height(p.x, p.z) + (G.site.ship ? .8 : 1); if (G.site.ship && p.x > -43 && p.x < 37 && -p.z > -121 && -p.z < 207 && f.y > G.site.y - 1) low = G.site.y + .4; else if (!G.site.ship && Math.hypot(p.x, p.z) < 1500) low = Math.max(low, G.site.y + .4);
    if (p.y < low) p.y = low; C.up.set(0, 1, 0); C.lookAt(f); if (C.fov !== 45 || C.near !== .5) { C.fov = 45; C.near = C.userData.n = .5; C.updateProjectionMatrix(); }
  }
  dispose() { this.gone = true; for (const c of this.copies) c.dispose(); }
}
