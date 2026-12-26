// Anti-ship hits, a sinking ship and the close-in guns. MODE = hit | sink | guns
module.exports = async ({ p, shot, begin }) => { const M = process.env.MODE; await begin(2, 'F18');
  await p.evaluate(M => { const g = VD.game, j = g.player; for (const q of ['#play', '#hud']) document.querySelector(q).style.display = 'none'; g.waves = () => {}; g.jets = []; g.bombers = []; g.trip.phase = null; g.fly = () => {}; j.pos.set(4000, 2500, 4000); g.say = s => console.warn('SAY', s);
    const s = g.ships[0]; g.ships = M === 'guns' ? [] : [s]; if (s) { s.ssm = s.sam = 0; s.pos.set(0, 0, -12000); s.face(new j.pos.constructor(1, 0, 0)); }
    window.CAM = M === 'guns' ? [[75, 50, -50], [-6, 14, -190]] : [[150, 45, -11790], [10, 18, -12000]]; const C = g.world.cam; const r = g.world.render.bind(g.world); g.world.render = d => { C.position.set(...CAM[0]); C.up.set(0, 1, 0); C.near = 1; C.lookAt(...CAM[1]); C.updateProjectionMatrix(); r(d); };
    window.go = (n, d = 1 / 30) => { for (let i = 0; i < n; i++) { VD.step(d); VD.world.uni.uTime.value += d; } };
    if (M !== 'guns') { const m = g.fire(j, 'ASM', s, true, new j.pos.constructor(0, 60, -9500)); m.f.set(0, 0, -1); m.speed = 430; m.age = 5; if (M === 'sink') s.hp = 10; window.S = s; window.MM = m; let k = 0; while (!m.dead && k++ < 900) VD.step(1 / 60); console.warn('hit after', k / 60, 'hp', s.hp, m.pos.toArray().map(Math.round) + ''); CAM[0][0] += s.pos.x; CAM[1][0] += s.pos.x; }
    else for (let k = 0; k < 3; k++) { const m = g.fire({ f: new j.pos.constructor(-.5, 0, .85) }, 'SSM', g.sites[0], false, new j.pos.constructor(900 + 200 * k, 20, -1500 - 150 * k)); m.speed = 260; m.age = 5; }
  }, M);
  const T = M === 'sink' ? [.1, .8, 1.5, 6, 18, 14] : M === 'hit' ? [.1, .4, .8, 1.5, 4, 5] : [1, 1, 1, 1, 1, 1]; let i = 0;
  for (const s of T) { console.log(await p.evaluate(s => { go(Math.round(s * 30)); const g = VD.game; return JSON.stringify([g.missiles.map(m => Math.round(m.pos.length())), g.guns.rounds.length, g.sinking.length]); }, s)); await shot(M + i++); } };
