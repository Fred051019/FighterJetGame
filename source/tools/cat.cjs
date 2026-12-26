// the view on the catapult during the first seconds
module.exports = async ({ p, shot }) => { await p.evaluate(async () => { VD.game.filmSeen = true; VD.set.mission = 3; VD.set.jet = 'F18'; await VD.start(); });
  for (const n of [1, 15, 45]) { console.log(await p.evaluate(n => { for (let i = 0; i < n; i++) { VD.step(1 / 30); VD.render(); } const c = VD.world.cam.position, j = VD.game.player.pos; return JSON.stringify({ cam: c.toArray().map(v => +v.toFixed(1)), jet: j.toArray().map(v => +v.toFixed(1)), ph: VD.game.trip.phase }); }, n)); await shot('c' + n); } };
