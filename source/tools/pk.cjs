// parked aircraft on the carrier's deck and the 054A's radars. M = 2 or 3
module.exports = async ({ p, shot }) => {
  const M = +(process.env.M || 3);
  await p.evaluate(async M => { VD.game.filmSeen = true; VD.set.mission = M; VD.set.jet = 'F18'; await VD.start(); for (let i = 0; i < 20; i++) { VD.step(1 / 30); await new Promise(r => setTimeout(r, 60)); } }, M);
  await shot(`p${M}_start`);
  await p.evaluate(() => VD.seeOpen());
  const look = (n, e, a) => p.evaluate(([e, a]) => { const c = VD.world.cam; c.position.set(...e); c.up.set(0, 1, 0); c.lookAt(...a); c.near = .5; c.fov = 50; c.updateProjectionMatrix(); VD.world.render(0); return VD.world.r?.info.render.calls + ' calls ' + VD.world.r?.info.render.triangles; }, [e, a]).then(async s => { console.log(M, n, s); await shot(`p${M}_${n}`); });
  await look('f35', [8, 24, -34], [28, 20, -58]); await look('f18', [10, 21, 28], [28, 20, 12]); await look('low', [16, 19.6, 82], [28, 20, 90]); await look('all', [-60, 60, 10], [28, 18, 10]); await look('far', [-420, 60, 40], [28, 18, 10]);
  if (M === 3) { const q = await p.evaluate(() => { const s = VD.game.ships.find(s => s.key === 'FRIGATE'); const c = s && VD.game.crafts.get(s); if (!c) return null; const f = (x, y, z) => c.g.localToWorld(new s.pos.constructor(x, y, z)).toArray(); return [f(6, 18, 27), f(0, 14.5, 36)]; }); if (q) await look('dome', ...q); else console.log('no frigate'); }
};
