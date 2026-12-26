// fleet strike: pictures of the opening film
module.exports = async ({ p, shot }) => {
  p.on('console', m => { if (m.type() === 'error') console.log('ERR', m.text()); }); p.on('pageerror', e => console.log('PAGEERR', e.stack));
  await p.evaluate(async () => { VD.set.mission = 3; VD.set.jet = 'EA18G'; VD.set.flight = 'SEAD'; await VD.start(); }); await p.waitForTimeout(300);
  let t = 0; for (const T of [4.4, 31, 36.4, 38.2, 38.9, 42, 44, 44.8]) { const e = await p.evaluate(async n => { try { for (let i = 0; i < n; i++) { VD.step(1 / 30); if (i % 15 === 0) await new Promise(r => setTimeout(r, 20)); } return VD.game.film?.name + ' ' + VD.game.film?.t.toFixed(1); } catch (e) { return e.stack; } }, Math.round((T - t) * 30)); t = T; await p.waitForTimeout(250); await shot('f' + String(Math.round(T * 10)).padStart(3, '0')); console.log(T, e); }
};
