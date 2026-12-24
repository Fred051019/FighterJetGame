module.exports = async ({ p, shot, begin }) => {
  await shot('0menu'); await begin(0, 'F22'); const run = n => p.evaluate(n => { for (let i = 0; i < n * 60; i++) VD.step(1 / 60); const g = VD.game, j = g.player; return [g.time.toFixed(1), j.pos.toArray().map(Math.round), Math.round(j.speed), j.hp, g.jets.length, g.msg && g.msg.s]; }, n);
  console.log(await run(1)); await shot('1fly'); console.log(await run(3)); await p.evaluate(() => { VD.orbit().on = true; VD.orbit().back = 99; VD.orbit().a = 2.4; VD.orbit().d = 18; VD.step(1 / 60); }); await shot('2orbit'); await p.evaluate(() => { VD.orbit().back = 0.01; VD.setView('pit'); }); await run(.1); await shot('3pit');
  await begin(1, 'F16'); await run(.2); await shot('4base'); await p.evaluate(() => { VD.input.thr = 1; }); console.log(await run(5)); await shot('5roll');
  await begin(2, 'F18'); await run(.2); await shot('6ship');
};
