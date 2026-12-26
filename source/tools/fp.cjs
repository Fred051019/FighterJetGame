// fleet strike pictures: close views of the ships, a wingman, a J-15, the cockpit, and the change to a wingman after a loss
module.exports = async ({ p, shot }) => { const K = process.env.KIND || 'EA18G', R = process.env.ROLE || 'SEAD';
  await p.evaluate(() => { VD.set.mission = 3; }); await p.evaluate(async ([k, r]) => { VD.set.jet = k; VD.set.load[k] = r; document.querySelectorAll('#missions button')[3].click(); }, [K, R]); await p.waitForTimeout(2000); await shot('a_menu');
  await p.evaluate(async ([k, r]) => { VD.set.jet = k; VD.set.load[k] = r; await VD.start(); }, [K, R]); await p.waitForTimeout(500);
  const step = n => p.evaluate(n => { for (let i = 0; i < n; i++) VD.step(1 / 30); }, n);
  await step(30); await shot('b_start');
  const at = async (i, dx, dy, dz, n) => { await p.evaluate(([i, dx, dy, dz]) => { const g = VD.game, s = g.strike.ships[i], j = g.player; j.pos.copy(s.pos); j.pos.x += dx; j.pos.y = dy; j.pos.z += dz; g.strike.shipT = s; j.hp = j.maxHp; }, [i, dx, dy, dz]); await step(3); await shot(n); };
  for (const [i, n] of [[0, 'c_cv'], [1, 'd_055'], [2, 'e_052'], [4, 'f_054'], [6, 'g_901']]) await at(i, 30, 130, 420, n);
  console.log(await p.evaluate(() => { const g = VD.game, q = g.jets[0]; if (!q) return 'no j15'; const j = g.player; q.pos.set(j.pos.x + 14, 3000, j.pos.z - 32); j.pos.y = 2995; g.target = q; return Object.keys(q).join(' ').slice(0, 300); })); await step(1); await shot('h_j15');
  console.log(await p.evaluate(() => { const g = VD.game, w = g.strike.wings.find(w => w.airborne), j = g.player; w.jet.pos.copy(j.pos); w.jet.pos.x += 16; w.jet.pos.z -= 28; return w.name + ' ' + w.jet.key; })); await step(1); await shot('i_wing');
  await p.evaluate(() => { VD.game.player.pos.set(0, 6000, 0); document.querySelector('#view').click(); }); await step(10); await shot('j_view2');
  await p.evaluate(() => { VD.game.player.hp = 1; VD.game.player.pos.y = 5; }); for (let k = 0; k < 6; k++) { await step(30); await p.waitForTimeout(300); console.log(await p.evaluate(() => { const g = VD.game; return `${g.time | 0} dead ${g.dead} key ${g.key} hp ${g.player.hp} alt ${g.player.pos.y | 0} over ${g.over?.why} msg ${g.msg?.s} wings ${g.strike.wings.length}`; })); } await shot('k_takeover');
};
