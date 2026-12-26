// loadouts of the fleet strike: both flights, menu, weapons changed on the deck
module.exports = async ({ p, shot }) => {
  const L = j => `${j.key} ${j.n.srm}/${j.n.lrm}/${j.n.asm}${j.arm || ''}`;
  for (const [k, r] of [['EA18G', 'SEAD'], ['F35', 'AIR'], ['F18', 'AIR'], ['F18', 'SEA'], ['F35', 'SEA']]) {
    await p.evaluate(([k, r]) => { VD.set.mission = 3; VD.set.jet = k; if (r !== 'SEAD') VD.set.load[k] = r; VD.game.filmSeen = true; document.querySelectorAll('#missions button')[3]?.click(); }, [k, r]); await p.waitForTimeout(700); if (r === 'AIR' || k === 'EA18G') await shot('menu_' + k);
    console.log(await p.evaluate(async src => { const L = eval(src); await VD.start(); const g = VD.game, S = g.strike; return `ME ${L(g.player)} role ${g.role} flight ${S.role} | ` + S.wings.map(w => `${w.name} ${w.task} ${L(w.jet)}`).join(', '); }, L.toString()));
    if (k === 'F18' && r === 'AIR') { await p.evaluate(() => { const g = VD.game; g.airTest = 1; for (let i = 0; i < 60; i++) VD.step(1 / 30); VD.render?.(); }); await shot('deck_F18');
      console.log(await p.evaluate(async src => { const L = eval(src), g = VD.game; g.trip.set('REARM'); const out = []; for (const [k, r] of [['F18', 'SEA'], ['F35', 'AIR'], ['EA18G', 'AIR'], ['F35', 'SEA']]) { const ok = await g.swap(k, r); g.refill(); out.push(`${ok} ${L(g.player)} role ${g.role} flight ${g.strike.role}`); } return out.join(' ; '); }, L.toString())); }
    await p.evaluate(() => document.querySelector('#quit').click()); await p.waitForTimeout(500);
  } };
