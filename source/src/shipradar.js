// Radar of the enemy ships: search, track, lock. Same rules as the PC version's ship_radar.py.
// A ship may fire surface-to-air missiles only after a steady lock, and each missile needs that lock all the way.
import { clamp, stealth } from './sim.js';

const REACH = { DESTROYER: 34000, FRIGATE: 27000 }, ANTENNA = 28, TRACK = .35, TO_LOCK = 9, FORGET = 5;      // m, m, share, s, s
export const CLUTTER = 80;      // m: below this the echo of an aircraft is lost in the waves; only at point-blank range the radar still holds it
export const hidden = (y, d) => y < CLUTTER && d > 3200;
const table = (x, X, Y) => { if (x <= X[0]) return Y[0]; for (let i = 1; i < X.length; i++) if (x < X[i]) return Y[i - 1] + (Y[i] - Y[i - 1]) * (x - X[i - 1]) / (X[i] - X[i - 1]); return Y[Y.length - 1]; };

// relative reach (fourth root of the radar cross-section), 1 = F/A-18E with stores; an open weapon bay shows
export const signature = (j, bay = 0) => (j.key === 'F35' ? .42 * stealth(j) + (j.n.srm > 0 ? .03 : 0) + .3 * bay : .86 + .014 * Math.min(10, j.n.lrm + 2 * j.n.asm)) * (j.ab ? 1.06 : 1);
export function reach(ship, j, bay) {
  const h = Math.max(1, j.pos.y), r = (REACH[ship.key] || 30000) * signature(j, bay) * table(h, [25, 60, 150, 450], [.22, .34, .62, 1]);      // reflections off the water hide a low aircraft
  return Math.min(r, 4120 * (Math.sqrt(ANTENNA) + Math.sqrt(h)));      // horizon over a 4/3 earth
}
export class ShipRadar {
  constructor() { this.reset(); }
  reset() { this.k = this.held = this.jam = 0; }
  get state() { return this.k >= 1 ? 'LOCK' : this.k >= TRACK ? 'TRACK' : 'SEARCH'; }
  get ready() { return this.held >= 1.6; }      // the illuminator settles before the first missile leaves
  update(dt, ship, j, exposed, decoys, range, bay) {
    this.jam = Math.max(0, this.jam - dt); if (!exposed) { this.reset(); return this.state; }
    const d = j.pos.distanceTo(ship.pos), R = reach(ship, j, bay), beam = j.speed > 120 && Math.abs((j.pos.x - ship.pos.x) * j.vd.x + (j.pos.y - ship.pos.y) * j.vd.y + (j.pos.z - ship.pos.z) * j.vd.z) / (d || 1) < .3;
    if (beam && this.k >= TRACK && !this.jam && decoys.some(q => q.chaff && q.life > 0 && q.pos.distanceTo(j.pos) < 420)) { this.jam = 5; this.k = Math.min(this.k, TRACK / 2); }      // chaff works while flying across the beam
    if (hidden(j.pos.y, d)) this.k = Math.max(0, this.k - dt / 1.6); else if (d < R && !this.jam) { const rate = (.45 + 1.1 * (1 - d / R)) / TO_LOCK * (beam ? .45 : 1), top = d < range * 1.12 ? 1 : .92; this.k = this.k <= top ? Math.min(top, this.k + rate * dt) : Math.max(top, this.k - dt / FORGET); }
    else this.k = clamp(this.k - dt / FORGET, 0, 1);
    this.held = this.k >= 1 ? this.held + dt : 0; return this.state;
  }
}
