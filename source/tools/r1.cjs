// ground and carrier crew: rearming, marshaller, catapult, arrest. env K = aircraft list, M = mission
module.exports = async ({ p, shot, begin }) => {
  const until = (ph, t = 0) => p.evaluate(([ph, t]) => { let i = 0; while (!(VD.game.trip.phase === ph && VD.game.trip.t >= t) && i++ < 20000) VD.step(1 / 60); return i; }, [ph, t]), M = +(process.env.M || 1);
  for (const k of (process.env.K || 'F15').split(',')) { await begin(M, k);
    await p.evaluate(() => { const g = VD.game, j = g.player; g.trip.phase = null; j.speed = 450; j.scale = 1; j.pos.set(-3000, 1500, 3000); j.n.srm = 0; j.n.lrm = 0; j.n.asm = 0; g.waves = () => {}; g.trip.start(true); g.trip.skip(); });
    const S = async (ph, t, n) => { await until(ph, t); await shot(`${k}_${n}`); };
    if (M === 2) { await S('FINAL', 6, '0final'); await S('ROLL', 1, '1wire'); }
    await S('IN', M === 2 ? 5 : 12, '2taxi'); for (const [t, n] of [[2.6, 'a'], [4.2, 'b'], [5.6, 'c'], [7.6, 'd']]) await S('REARM', t, '3arm' + n);
    await S('LINE', 1.5, '4line'); await S('TAKEOFF', .9, '5go'); await S('TAKEOFF', 4, '6up'); }
};
