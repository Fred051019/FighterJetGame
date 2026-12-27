// What makes speed visible: streaks of air past the camera, vapour from the wingtips in hard turns, and camera shake.
import * as THREE from 'three';
import { V, clamp } from './sim.js';

// Sum of short impulses. The picture turns and shifts by the square of the energy, so that small knocks stay small.
export class Shake {
  constructor() { this.e = 0; this.t = 0; }
  kick(a) { this.e = Math.min(1, this.e + a); }
  step(dt) { this.e = Math.max(0, this.e - dt * (1.1 + 1.3 * this.e)); this.t += dt; }
  wave(k) { const t = this.t; return Math.sin(t * 61 + k * 2.1) * .55 + Math.sin(t * 97 + k * 5.3) * .3 + Math.sin(t * 37 + k) * .25; }
}

// Points that stand still in the air. They live in a box that travels with the camera and are drawn as lines along the flight path.
const BOX = 46, t = V(), t2 = V();
export class Airflow {
  constructor(world, n = 110) { this.W = world; this.P = Array.from({ length: n }, () => V(Math.random(), Math.random(), Math.random()).multiplyScalar(2 * BOX)); this.k = 0; }
  draw(j, on, dt) {
    const v = j.speed * j.scale, want = on ? clamp((j.speed - 380) / 420, 0, 1) * (.75 + .25 * j.burn) : 0; this.k += (want - this.k) * Math.min(1, dt * 2.5); if (this.k < .02) return; const W = this.W, c = W.cam.position, n = this.P.length * this.k, len = clamp(v * .018, 4, 17), wrap = (a, b) => { const d = (a - b) % (2 * BOX); return b + (d < 0 ? d + 2 * BOX : d) - BOX; };
    for (let i = 0; i < n; i++) {
      const p = this.P[i]; t.set(wrap(p.x, c.x), wrap(p.y, c.y), wrap(p.z, c.z)); const r = t2.copy(t).sub(c), a = r.dot(j.vd), off = Math.sqrt(Math.max(0, r.lengthSq() - a * a)); if (off < 7 || off > BOX) continue;      // the middle of the picture stays clear
      const f = .3 * Math.min(1, (BOX - off) / 12) * Math.min(1, (BOX - Math.abs(a)) / 12) * (.35 + .65 * this.k); if (f < .01) continue; W.glow(t, .028, .8 * f, .9 * f, f, .7, t2.copy(t).addScaledVector(j.vd, len)); }
  }
}

// Vapour ribbons behind both wingtips while the wing pulls hard. One draw call for all aircraft.
const N = 42, STEP = .024;
export class Vapour {
  constructor(world, planes = 6) {
    this.W = world; this.n = planes; this.slots = Array.from({ length: planes * 2 }, () => ({ L: [], who: null })); const count = planes * 2 * N * 2, g = this.geo = new THREE.BufferGeometry(); this.p = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage); this.d = new THREE.BufferAttribute(new Float32Array(count * 3), 3).setUsage(THREE.DynamicDrawUsage); this.a = new THREE.BufferAttribute(new Float32Array(count * 2), 2).setUsage(THREE.DynamicDrawUsage);
    g.setAttribute('position', this.p); g.setAttribute('dir', this.d); g.setAttribute('w', this.a); const I = []; for (let s = 0; s < planes * 2; s++) for (let i = 0; i < N - 1; i++) { const o = (s * N + i) * 2; I.push(o, o + 1, o + 2, o + 2, o + 1, o + 3); } g.setIndex(I);
    this.m = new THREE.Mesh(g, new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, vertexShader: 'attribute vec3 dir; attribute vec2 w; varying float a, e; void main(){ vec4 p = viewMatrix * vec4(position, 1.); vec3 d = mat3(viewMatrix) * dir, s = cross(d, p.xyz); float l = length(s); p.xyz += (l > 1e-4 ? s / l : vec3(0.)) * w.x; a = w.y; e = sign(w.x); gl_Position = projectionMatrix * p; }', fragmentShader: 'varying float a, e; void main(){ float k = 1. - e * e; gl_FragColor = vec4(vec3(.93, .95, .97), a * k * (2. - k)); }' }));
    this.m.frustumCulled = false; this.m.renderOrder = 39; world.scene.add(this.m); this.clock = 0; this.m.visible = false;
  }
  // L: [aircraft, wingtip (right, up, ahead)] nearest first
  draw(L, dt) {
    this.clock += dt; const use = new Map(L.slice(0, this.n).map(x => [x[0], x[1]])), T = this.clock; for (let i = 0; i < this.n; i++) { const s = this.slots[i * 2]; if (s.who && !use.has(s.who) && !s.L.length) s.who = this.slots[i * 2 + 1].who = null; if (s.who) use.get(s.who) && (s.tip = use.get(s.who)); }
    for (const [j, tip] of use) if (!this.slots.some(s => s.who === j)) { const i = this.slots.findIndex((s, k) => !(k & 1) && !s.who); if (i >= 0) for (const s of [this.slots[i], this.slots[i + 1]]) { s.who = j; s.tip = tip; s.L = []; } }
    let any = false; const { p, d, a } = this; this.slots.forEach((s, k) => {
      const j = s.who, side = k & 1 ? -1 : 1, thick = j && use.has(j) && j.hp > 0 ? clamp((j.gf - 4.2) / 2.6, 0, 1) * clamp((j.speed - 180) / 160, 0, 1) * clamp((11000 - j.pos.y) / 5000, .25, 1) : 0; if (j) t.set(s.tip[0] * side, s.tip[1], -s.tip[2]).applyQuaternion(j.q).add(j.pos);
      if (thick > .02) { const h = s.L[0]; if (!h || T - h.t >= STEP || h.end) s.L.unshift({ p: t.clone(), t: T, a: thick }); else { h.p.copy(t); h.a = thick; } } else if (s.L[0]) s.L[0].end = true; while (s.L.length > N || (s.L.length && T - s.L[s.L.length - 1].t > .95)) s.L.pop(); if (s.L.length > 1) any = true;
      for (let i = 0; i < N; i++) {
        const o = (k * N + i) * 2, q = s.L[Math.min(i, s.L.length - 1)]; if (!q) { for (const e of [o, o + 1]) a.setXY(e, 0, 0); continue; } const n = s.L[Math.min(i + 1, s.L.length - 1)], b = s.L[Math.max(0, Math.min(i, s.L.length - 1) - 1)], age = T - q.t, w = .07 + .5 * age, al = i >= s.L.length || n.end && n !== q ? 0 : .62 * q.a * Math.max(0, 1 - age / .95) ** 1.4; t2.copy(b.p).sub(n.p);
        for (const [e, z] of [[o, 1], [o + 1, -1]]) { p.setXYZ(e, q.p.x, q.p.y, q.p.z); d.setXYZ(e, t2.x, t2.y, t2.z); a.setXY(e, w * z, al); } }
    }); this.m.visible = any; if (any) p.needsUpdate = d.needsUpdate = a.needsUpdate = true;
  }
  clear() { for (const s of this.slots) { s.who = null; s.L = []; } this.m.visible = false; }
}
// wingtip of a model: mean of the points furthest out on the right side
const TIPS = new Map();
export function wingtip(key, geo) { if (TIPS.has(key)) return TIPS.get(key); const p = geo.attributes.position, v = V(); let x = 0; for (let i = 0; i < p.count; i++) x = Math.max(x, p.getX(i)); const o = V(); let n = 0; for (let i = 0; i < p.count; i++) if (p.getX(i) > x - .12) { o.add(v.fromBufferAttribute(p, i)); n++; } o.divideScalar(n || 1); const r = [x, o.y, -o.z]; TIPS.set(key, r); return r; }
