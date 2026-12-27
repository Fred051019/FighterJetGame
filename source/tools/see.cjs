// spectator view: M = mission, N = numbers of the vehicles (comma), S = sides
module.exports = async ({ p, shot }) => {
  const M = +(process.env.M || 0), S = (process.env.S || 'front').split(','), N = process.env.N;
  await p.evaluate(async M => { VD.game.filmSeen = true; VD.set.mission = M; VD.set.jet = ['F22', 'F22', 'F35', 'EA18G'][M]; await VD.start(); for (let i = 0; i < 30; i++) VD.step(1 / 30); VD.seeOpen(); }, M);
  const L = await p.evaluate(() => VD.see.list.map(s => s.side + ' ' + s.name)); console.log(M, L.map((s, i) => i + ' ' + s).join('; '));
  for (const i of N ? N.split(',').map(Number) : L.keys()) for (const s of S) {
    await p.evaluate(async ([i, s]) => { VD.see.gear = !!i && i % 2 === 0; VD.see.show(i); if (s !== 'front') VD.see.side(s); VD.seeN(); for (let k = 0; k < 40; k++) { VD.step(1 / 30); const w = VD.see.now; if (k > 3 && (!w.copy || w.craft)) break; await new Promise(r => setTimeout(r, 100)); } await new Promise(r => setTimeout(r, 500)); VD.step(1 / 30); VD.render(1 / 30); }, [i, s]);
    await shot(`m${M}_${String(i).padStart(2, '0')}_${s}`);
  }
};
