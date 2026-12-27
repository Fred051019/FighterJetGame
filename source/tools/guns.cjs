// close-in guns of every enemy ship type and the parked aircraft, close up. M = 2 or 3
module.exports = async ({ p, shot }) => {
  const M = +(process.env.M || 3);
  await p.evaluate(async M => { VD.game.filmSeen = true; VD.set.mission = M; VD.set.jet = 'F18'; await VD.start(); for (let i = 0; i < 20; i++) { VD.step(1 / 30); await new Promise(r => setTimeout(r, 60)); } VD.seeOpen(); }, M);
  const L = await p.evaluate(() => VD.see.list.map(s => s.side + ' ' + s.name)); console.log(M, L.map((s, i) => i + ' ' + s).join('; '));
  const look = (n, e, a) => p.evaluate(([e, a]) => { const c = VD.world.cam; c.position.set(...e); c.up.set(0, 1, 0); c.lookAt(...a); c.near = .5; c.fov = 50; c.updateProjectionMatrix(); VD.world.render(0); }, [e, a]).then(() => shot(`g${M}_${n}`));
  const S = await p.evaluate(() => { const o = []; const seen = new Set(); for (const s of VD.game.ships) { const c = VD.game.crafts.get(s), k = s.key + (s.len || ''); if (!c || seen.has(k)) continue; seen.add(k); for (const [i, g] of (c.guns || []).entries()) { g.turn.visible = true; const q = g.turn.getWorldPosition(new s.pos.constructor()), d = new s.pos.constructor(0, 0, -1).applyQuaternion(g.turn.getWorldQuaternion(new s.q.constructor())); o.push([k + '_' + i, q.toArray(), d.toArray()]); } } return o; });
  for (const [n, q, d] of S) await look(n, [q[0] + d[0] * 7 - d[2] * 5, q[1] + 4, q[2] + d[2] * 7 + d[0] * 5], [q[0], q[1] + 1.4, q[2]]);
  await look('deck', [2, 26, 55], [28, 19, 5]);
};
