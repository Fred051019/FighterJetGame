// landing gear, seen from below-front and from the side, at several stages
module.exports = async ({ p, shot, begin }) => {
  const K = (process.env.K || 'F22,F16,F15,F35,F18').split(',');
  for (const k of K) { await begin(k === 'F35' || k === 'F18' ? 2 : 0, k);
    await p.evaluate(() => { const g = VD.game, j = g.player; g.trip.phase = null; g.waves = () => {}; g.jets.length = g.bombers.length = 0; j.pos.set(0, 1500, 0); j.q.identity(); j.axes(); document.querySelectorAll('body > *:not(#scene)').forEach(e => e.style.visibility = 'hidden'); });
    for (const v of (process.env.G || '1,.8,.55,.3,.1,0').split(',')) for (const c of (process.env.C || 'a').split('')) { await p.evaluate(([v, c]) => { const g = VD.game, j = g.player, C = VD.world.cam; j.gear = +v; g.draw(.016); const o = { a: [7, -5, -9], b: [11, -1.5, 0], c: [6, -5, 8] }[c]; C.position.copy(j.pos).add(new j.pos.constructor(...o)); C.up.set(0, 1, 0); C.lookAt(j.pos.clone().add(new j.pos.constructor(0, -1, 0))); C.fov = 50; C.near = .5; C.updateProjectionMatrix(); }, [v, c]); await shot(`${k}_${c}_${(9 - v * 9).toFixed(1)}`); } }
};
