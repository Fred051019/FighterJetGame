// People and vehicles around the parked aircraft: marshaller, loaders, fuel truck, catapult crew, blast deflector.
// Positions are "right, up, forward" of a spot, the same layout as the PC version's recovery.py.
import * as THREE from 'three';
import * as A from './assets.js';
import { V, clamp } from './sim.js';
import { MISSILE } from './world.js';
import { smooth } from './trip.js';

const t = V(), t2 = V(), R = s => (Math.random() - .5) * 2 * s;
export class Crew {
  constructor(world) { this.world = world; this.g = new THREE.Group(); world.scene.add(this.g); this.pool = {}; this.jbd = 0; }
  begin() { for (const k in this.pool) this.pool[k].n = 0; }
  end() { for (const k in this.pool) this.pool[k].forEach((m, i) => m.visible = i < this.pool[k].n); }
  dispose() { this.world.scene.remove(this.g); }
  // o: { x, n, y, chi } ground position and heading of the spot
  at(o, x, y, z, out = V()) { const c = Math.cos(o.chi), s = Math.sin(o.chi); return out.set(o.x + x * c + z * s, o.y + y, -(o.n - x * s + z * c)); }
  put(name, o, x, y, z, turn = 0, tilt = 0) { const L = this.pool[name] ??= Object.assign([], { n: 0 }); let m = L[L.n++]; if (!m) { m = A.kitMesh(name); L.push(m); this.g.add(m); } this.at(o, x, y, z, m.position); m.rotation.set(tilt, -(o.chi + turn), 0, 'YXZ'); return m; }
  hose(a, b, r = .045) { const L = this.pool.hose ??= Object.assign([], { n: 0 }); let m = L[L.n++]; if (!m) { m = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 7).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color: 0x17181a, roughness: .7 })); m.castShadow = true; L.push(m); this.g.add(m); } m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(r, r, a.distanceTo(b)); m.lookAt(b); }

  marshal(o, left, time) { this.put('CREW:yellow:' + (left < 3 ? 'up' : (time * 2.4 | 0) % 2 ? 'wave' : 'up2'), o, 0, 0, 15.5, Math.PI); }

  rearm(o, w, time, ship) {
    const u = time - 2, leave = smooth((time - (w.total - 2.6)) / 2.4), team = ship ? 'red' : 'olive', far = ship ? 9.6 : 11.6;
    for (const side of [1, -1]) {
      const jobs = w.jobs[side], i = u >= 0 ? u / w.cycle | 0 : 0, q = u >= 0 ? u / w.cycle % 1 : 0, job = u >= 0 ? jobs[i] : null; let x1 = far, y1 = 1, z = w.z[side], near = 0, lift = 0;
      this.put('TRAILER', o, side * (ship ? 13.2 : 15.8), 0, -1.5);
      if (job) {
        x1 = Math.abs(job.p[0]); y1 = job.p[1] + 3; const z0 = i ? jobs[i - 1].p[2] : job.p[2]; near = q < .8 ? smooth(q / .34) : 1 - smooth((q - .8) / .2); lift = q < .7 ? smooth((q - .34) / .26) : 1 - smooth((q - .7) / .12); z = q < .34 ? z0 + (job.p[2] - z0) * near : job.p[2]; w.z[side] = z;
      }
      const tip = far + (x1 - far) * near, h = .92 + (y1 - .19 - .92) * lift, a = Math.asin(clamp((h - .8) / 2.45, -.5, .62)), face = -side * Math.PI / 2, bx = tip + 2.7 + 5 * leave;
      this.put('LOADER', o, side * bx, 0, z, face); this.put('LARM', o, side * (bx - .25), .8, z, face, a);
      const ex = side * (bx - .25 - 2.45 * Math.cos(a)), ey = .8 + 2.45 * Math.sin(a); this.put('LTABLE', o, ex, ey, z); if (job && q < .66) this.put(job.mesh, o, ex, ey + ({ AGM84: .27, AGM154: .32 }[job.mesh] || .19), z);
      this.put(`CREW:${team}:${lift > .5 ? 'work' : 'stand'}`, o, side * (Math.max(x1, 1.2) + .9 + 2.6 * (1 - lift) + 6 * leave), 0, z + 1.9, face);
      this.put(`CREW:${team}:stand`, o, side * ((ship ? 11 : 13.6) + 2 * leave), 0, -3.6, face + .4);
    }
    this.put('CREW:yellow:stand', o, 1.6 + 5 * leave, 0, 12.6, Math.PI); this.put(`CREW:${ship ? 'brown' : 'olive'}:${time < w.total - 3 ? 'work' : 'stand'}`, o, -2.6 - 4 * leave, 0, -4.4, Math.PI / 2);
    if (!ship) this.put('TRUCK', o, -8.5, 0, -14, 70 / 57.3);
    if (leave < .5 && time > .8) { const P = [ship ? [-12, .1, -9] : [-6.8, .8, -11.6], [-3.6, .07, -6.2], [-2.3, .1, -4], [-1.7, 1.35, -3.4]].map(p => this.at(o, ...p)); for (let i = 0; i < 3; i++) this.hose(P[i], P[i + 1]); }
  }

  // o: the catapult; run: metres already covered
  catapult(o, dt, phase, time, run, len) {
    const up = phase === 'LINE' || phase === 'READY' || (phase === 'TAKEOFF' && time < 1.6) ? 1 : 0; this.jbd += clamp(up - this.jbd, -dt / 1.6, dt / 1.2);
    if (this.jbd > .01) this.put('JBD', o, 0, .05, -12, 0, -52 / 57.3 * smooth(this.jbd));
    if (phase === 'OUT') return; const go = phase === 'TAKEOFF' || run > .5;
    this.put('CREW:yellow:' + (go || (phase === 'LINE' && time > 1.4) ? 'point' : 'up'), o, -7.6, 0, 10.5, go ? 0 : Math.PI / 2); this.put('CREW:green:kneel', o, -5.4, 0, 3.6, Math.PI / 2);
    if (run < len + 60) for (let i = 0; i < 2; i++) if (Math.random() < dt * 45) { const z = go ? Math.max(0, run - 45) + Math.random() * Math.min(48, run + 3) : Math.random() * 14; if (z < len + 3) this.world.puff(this.at(o, R(.3), .1, z, t), t2.set(R(.8), 1.6, R(.8)), 1.7, [.9, .9, .92], .3, .4, 2.8, 0, .5); }
  }
}
