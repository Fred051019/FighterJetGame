// enemy pilots against a circling player, no browser: node soak.mjs SEED
import { Jet, Pilot, V, clamp } from '../../src/sim.js';
let s = +process.argv[2] * 7919 + 1; Math.random = () => (s = (s * 16807) % 2147483647) / 2147483647;
const world = { height: (x, z) => 250 + 350 * Math.sin(x / 2500) * Math.cos(z / 3100) }, P = new Jet('F16'); P.pos.set(0, 2600, 0); P.speed = 450; P.scale = 1;
const G = { player: P, world, missiles: [], base: V(), shotGap: 8, gap: 8, shots: 0, fire() { this.shots++; }, bullets: 0, bullet() { this.bullets++; }, decoy() {} }; const J = [];
['F22', 'F16', 'F15'].forEach((k, i) => { const j = new Jet(k); j.pos.set(Math.sin(i * 2.1) * 11000, 2600, Math.cos(i * 2.1) * 11000); j.face(V().sub(j.pos).setY(0)); j.n = { srm: 9, lrm: 9, flare: 9, chaff: 9 }; j.pilot = new Pilot(j); J.push(j); });
const st = J.map(() => ({ stall: 0, hit: 0, min: 9e9, slow: 9e9, v: 0 })); let N = 0, near = 0;
for (let t = 0; t < 240; t += 1 / 60) { N++; G.shotGap -= 1 / 60; const w = P.best(); P.thr = .9; P.abCmd = P.speed < 330; P.turn(Math.sin(t / 14) * w * .6, clamp((2600 - P.pos.y) / 2500 - P.vd.y, -.1, .15), 1 / 60); P.physics(1 / 60);
  J.forEach((j, i) => { const g = world.height(j.pos.x, j.pos.z); j.pilot.update(G, 1 / 60); const a = j.pos.y - g, q = st[i]; if (a < 26) q.hit++; q.min = Math.min(q.min, a); q.slow = Math.min(q.slow, j.speed); q.v += j.speed; if (j.stalled) q.stall++; if (j.pos.distanceTo(P.pos) < 3000) near++; if (!isFinite(j.speed)) throw 'NaN'; }); }
console.log(process.argv[2], st.map((q, i) => `${J[i].key} stall ${q.stall} ground ${q.hit} min ${q.min | 0} slow ${q.slow | 0} mean ${q.v / N | 0}`).join(' | '), 'missiles', G.shots, 'bullets', G.bullets, 'near', (near / N / 3).toFixed(2), 'player', P.speed | 0, P.pos.y | 0);
