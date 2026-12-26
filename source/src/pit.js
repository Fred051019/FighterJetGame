// The cockpit round the pilot: glare shield, panel, consoles, seat, canopy frame and four live displays.
import * as THREE from 'three';
import * as A from './assets.js';
import { V } from './sim.js';

const S = 256, BG = '#04090a', GRN = '#46ff82', DIM = '#1c683e', CYN = '#5ad7ff', AMB = '#ffc83c', RED = '#ff463c', WHT = '#e8f0f0', RANGE = 24000, d = V();
export class Pit {
  constructor(world, key, model) {
    this.world = world; this.key = key = A.body(key); this.eye = A.index.eye[key]; const g = this.g = new THREE.Group(); g.visible = false; world.scene.add(g); this.in = new THREE.Group(); this.in.position.set(this.eye[0], this.eye[1], -this.eye[2]); g.add(this.in);
    this.pages = [0, 1, 2, 3].map(() => { const c = document.createElement('canvas'); c.width = c.height = S; const t = new THREE.CanvasTexture(c); t.flipY = false; t.colorSpace = THREE.SRGBColorSpace; t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; return { x: c.getContext('2d'), t }; }); this.n = 0; this.w = 0; this.fresh = true;
    this.mats = [];
    for (const p of model.parts) {
      const m = p.part >= 10 ? new THREE.MeshBasicMaterial({ map: this.pages[p.part - 10].t, toneMapped: false, side: THREE.DoubleSide, fog: false }) : p.part === 7 ? new THREE.MeshStandardMaterial({ map: model.print, roughness: .8, side: THREE.DoubleSide }) : p.part === 2 ? new THREE.MeshBasicMaterial({ color: 0xbfe8d4, transparent: true, opacity: .055, depthWrite: false, side: THREE.DoubleSide, fog: false }) : new THREE.MeshStandardMaterial({ vertexColors: true, roughness: .78, side: THREE.DoubleSide });
      this.mats.push(m); const o = new THREE.Mesh(p.geo, m); o.frustumCulled = false; if (p.part === 2) o.renderOrder = 50; this.in.add(o);
    }
  }
  dispose() { this.world.scene.remove(this.g); for (const m of this.mats) m.dispose(); for (const p of this.pages) p.t.dispose(); }
  update(G, on, dt) {
    this.g.visible = on; if (!on) { this.fresh = true; return; } const j = G.player; this.g.position.copy(j.pos); this.g.quaternion.copy(j.q);
    this.w -= dt; if (!this.fresh && this.w > 0) return; this.w = .05; for (const i of this.fresh ? [0, 1, 2, 3] : [this.n = (this.n + 1) % 4]) { const p = this.pages[i], x = p.x; x.setTransform(1, 0, 0, 1, 0, 0); x.fillStyle = BG; x.fillRect(0, 0, S, S); x.lineWidth = 1.5; this[['radar', 'stores', 'horizon', 'engine'][i]](x, G, j); p.t.needsUpdate = true; } this.fresh = false;
  }
  text(x, s, X, Y, c = GRN, size = 19, al = 'left') { x.font = `700 ${size}px ui-monospace, Menlo, Consolas, monospace`; x.textAlign = al; x.textBaseline = 'top'; x.fillStyle = c; x.fillText(s, X, Y); }
  line(x, c, w, ...q) { x.strokeStyle = c; x.lineWidth = w; x.beginPath(); for (let i = 0; i < q.length; i += 2) i ? x.lineTo(q[i], q[i + 1]) : x.moveTo(q[i], q[i + 1]); x.stroke(); }
  radar(x, G, j) {
    const X = 128, Y = 176, r = 150, h = Math.atan2(j.f.x, -j.f.z), c = Math.cos(h), s = Math.sin(h); x.strokeStyle = DIM; for (const k of [1 / 3, 2 / 3, 1]) { x.beginPath(); x.arc(X, Y, r * k, 0, 7); x.stroke(); } for (const a of [-1.047, 0, 1.047]) this.line(x, DIM, 1.5, X, Y, X + Math.sin(a) * r, Y - Math.cos(a) * r);
    const spot = p => { const e = p.x - j.pos.x, n = j.pos.z - p.z; return [X + (e * c - n * s) / RANGE * r, Y - (e * s + n * c) / RANGE * r]; }, seen = ([a, b]) => a > 4 && a < S - 4 && b > 24 && b < S - 4;
    if (!G.strike) for (const q of G.ships) { const p = spot(q.pos), st = q.radar.state; if (st === 'SEARCH') continue; const c = st === 'LOCK' ? RED : AMB; x.strokeStyle = c; x.lineWidth = 2; x.setLineDash([5, 5]); x.beginPath(); x.arc(...p, 11000 / RANGE * r, 0, 7); x.stroke(); x.setLineDash([]); this.line(x, c, st === 'LOCK' ? 3 : 1.5, ...p, X, Y); }      // ship radar on us, and its missile range
    for (const { h: e } of G.seen || []) { const p = spot(e.pos); if (!seen(p)) continue; const T = e === G.target, w = Math.atan2(e.vd?.x ?? 0, -(e.vd?.z ?? -1)) - h; x.save(); x.translate(...p); x.rotate(w); x.fillStyle = T ? AMB : RED; x.beginPath(); x.moveTo(0, -8); x.lineTo(5, 6); x.lineTo(-5, 6); x.fill(); x.restore(); if (T) { x.strokeStyle = AMB; x.lineWidth = 2; x.strokeRect(p[0] - 11, p[1] - 11, 22, 22); } }
    for (const m of G.missiles) { const p = spot(m.pos); if (seen(p)) { x.fillStyle = m.mine ? CYN : '#ff78dc'; x.beginPath(); x.arc(...p, 3, 0, 7); x.fill(); } }
    x.fillStyle = CYN; x.beginPath(); x.moveTo(128, 167); x.lineTo(134, 184); x.lineTo(122, 184); x.fill(); if (G.strike) { for (const s of G.strike.alive) { const p = spot(s.pos), T = s === G.strike.shipT; if (seen(p)) { x.strokeStyle = T ? AMB : s.out ? DIM : RED; x.lineWidth = 2; x.strokeRect(p[0] - 5, p[1] - 5, 10, 10); } } for (const w of G.strike.wings) if (w.airborne) { const p = spot(w.jet.pos); if (seen(p)) { x.fillStyle = CYN; x.fillRect(p[0] - 3, p[1] - 3, 6, 6); } } } this.text(x, 'TSD', 8, 5); this.text(x, '24KM', S - 8, 5, DIM, 19, 'right'); this.text(x, String((Math.round(h * 57.3) + 360) % 360).padStart(3, '0'), 128, 5, WHT, 19, 'center'); if (G.target) this.text(x, `TGT ${(G.target.pos.distanceTo(j.pos) / 1000).toFixed(1)}KM`, 8, S - 24, AMB);
  }
  stores(x, G, j) {
    const n = j.n, k = 15.5, X = 128, Y = 118, out = [[0, 7.6], [.8, 4.6], [1.5, 1.8], [6, -2.4], [6, -3.6], [2.2, -3.6], [3.6, -6.4], [1, -5.6]], bay = G.craft?.bay || 0; this.text(x, 'SMS', 8, 5); this.text(x, G.trip.phase === 'REARM' ? 'LOADING' : 'RDY', S - 8, 5, G.trip.phase === 'REARM' ? AMB : GRN, 19, 'right');
    x.strokeStyle = DIM; x.beginPath(); out.forEach(([a, b], i) => x[i ? 'lineTo' : 'moveTo'](X + a * k, Y - b * k * .84)); out.slice().reverse().forEach(([a, b]) => x.lineTo(X - a * k, Y - b * k * .84)); x.closePath(); x.stroke();
    for (const b of A.index.bays[this.key] || []) { const c = b.cut, a = X + c[0] * k, e = X + (c[0] + c[2] * Math.abs(c[4])) * k; x.strokeStyle = bay > .01 ? AMB : DIM; x.strokeRect(Math.min(a, e), Y - c[6] * k * .84, Math.max(6, Math.abs(e - a)), (c[6] - c[5]) * k * .84); }
    const st = this.st; for (const [q, c] of [['SRM', CYN], ['LRM', GRN], ['ASM', AMB]]) (st[q] || []).forEach((p, i) => { const a = X + p[0] * k, b = Y - p[2] * k * .84; if (i < n[q.toLowerCase()]) this.line(x, c, 4, a, b - 11, a, b + 11); else { x.strokeStyle = DIM; x.lineWidth = 1; x.beginPath(); x.arc(a, b, 3, 0, 7); x.stroke(); } });
    this.text(x, `9X ${n.srm}`, 8, 206, CYN); this.text(x, `120 ${n.lrm}`, 74, 206); this.text(x, `GUN ${n.gun}`, 150, 206, WHT); this.text(x, `FLR ${n.flare}`, 8, 230, AMB); this.text(x, `CHF ${n.chaff}`, 100, 230, AMB); if (j.max.asm) this.text(x, `${({ JSOW: 154, HARM: 88 })[j.arm] || 84} ${n.asm}`, 184, 230, AMB);
  }
  horizon(x, G, j) {
    const pitch = Math.asin(Math.max(-1, Math.min(1, j.f.y))) * 57.3, roll = Math.atan2(-j.r.y, j.u.y), k = 3.4; x.fillStyle = '#1a4e8c'; x.fillRect(0, 0, S, S); x.save(); x.translate(128, 122); x.rotate(-roll); x.translate(0, pitch * k); x.fillStyle = '#5c3e22'; x.fillRect(-500, 0, 1000, 900); this.line(x, WHT, 2, -400, 0, 400, 0);
    for (let a = -80; a <= 80; a += 10) if (a && Math.abs(a - pitch) < 26) { const w = a % 20 ? 20 : 34; this.line(x, WHT, 2, -w, -a * k, w, -a * k); if (a % 20 === 0) this.text(x, Math.abs(a), 50, -a * k - 8, WHT, 15, 'center'); } x.restore();
    this.line(x, AMB, 4, 84, 122, 112, 122, 120, 132, 128, 122, 136, 132, 144, 122, 172, 122); x.fillStyle = BG; x.fillRect(0, 0, 70, 50); x.fillRect(186, 0, 70, 50); x.fillRect(0, S - 30, S, 30);
    this.text(x, 'KT', 6, 3, '#2f9a5e', 15); this.text(x, Math.round(j.speed), 6, 22, WHT); this.text(x, 'FT', 192, 3, '#2f9a5e', 15); this.text(x, Math.round(j.pos.y * 3.28084), 190, 22, WHT, 18); this.text(x, 'HDG ' + String((Math.round(Math.atan2(j.f.x, -j.f.z) * 57.3) + 360) % 360).padStart(3, '0'), 6, S - 25); this.text(x, `M${(j.speed / 661.5).toFixed(2)}`, 108, S - 25); this.text(x, `G${j.gf.toFixed(1)}`, 190, S - 25, j.gf > 7 ? AMB : GRN);
  }
  engine(x, G, j) {
    const hp = Math.max(0, j.hp / j.maxHp), fuel = Math.max(0, j.fuel / j.c.ab), dial = (X, n, v, c) => { x.lineWidth = 9; x.strokeStyle = DIM; x.beginPath(); x.arc(X, 88, 44, 2.356, 7.069); x.stroke(); if (v > .01) { x.strokeStyle = c; x.beginPath(); x.arc(X, 88, 44, 2.356, 2.356 + 4.712 * Math.min(1, v)); x.stroke(); } this.text(x, Math.round(v * 100), X, 74, WHT, 30, 'center'); this.text(x, n, X, 124, c, 19, 'center'); };
    this.text(x, 'ENG', 8, 5); dial(70, 'THR', j.ab ? 1 : j.thr, j.ab ? AMB : GRN); dial(186, 'HULL', hp, hp > .5 ? GRN : hp > .25 ? AMB : RED); this.text(x, j.burn > .3 ? 'AFTERBURNER' : 'DRY THRUST', 128, 158, j.burn > .3 ? AMB : DIM, 19, 'center'); x.fillStyle = DIM; x.fillRect(48, 184, 160, 8); x.fillStyle = fuel > .3 ? GRN : AMB; x.fillRect(48, 184, 160 * fuel, 8); this.text(x, `V/S ${Math.round(j.vd.y * j.speed * (j.scale ?? 1) * 101.27)} FPM`, 128, 204, GRN, 19, 'center'); this.text(x, `AOA ${(j.aoa || 0).toFixed(1)}`, 128, 228, GRN, 19, 'center');
  }
}
