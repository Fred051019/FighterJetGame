import * as THREE from 'three';
import * as A from './assets.js';
import { World } from './world.js';
import { Game, MISSIONS } from './game.js';
import { Hud } from './hud.js';
import { Sound } from './audio.js';
import { Radio } from './radio.js';
import { Spectator, SIDES } from './spectate.js';
import { JETS, V, clamp, carry, LOADS, ROLES, ARM, asmRange, roleFor } from './sim.js';

const $ = s => document.querySelector(s), body = document.body, params = new URLSearchParams(location.search);
const phone = matchMedia('(pointer: coarse)').matches;
const set = { quality: phone ? 'medium' : 'high', expert: false, invert: false, sens: 1, volume: 1, mission: 0, jet: 'F22', load: { F35: 'AIR', F18: 'SEA' } };
try { const o = JSON.parse(localStorage.getItem('vd-mobile') || '{}'); Object.assign(set, o, { load: { ...set.load, ...o.load } }); } catch {}
if (params.get('q')) set.quality = params.get('q');
const save = () => { try { localStorage.setItem('vd-mobile', JSON.stringify(set)); } catch {} };
const input = { x: 0, y: 0, thr: .75, ab: false, gun: false, get expert() { return set.expert; } };
const audio = new Sound(), hud = new Hud($('#hud')); audio.volume = set.volume;
let world, game, mode = 'load', view = 'chase', orbit = { a: 0, e: .12, d: 22, on: false, back: 0 }, camQ = new THREE.Quaternion(), show = null, last = 0, busy = false;

function safe() { const c = getComputedStyle($('#probe')); return { l: parseFloat(c.paddingLeft) || 0, r: parseFloat(c.paddingRight) || 0, t: parseFloat(c.paddingTop) || 0, b: parseFloat(c.paddingBottom) || 0 }; }
function resize() { world?.resize(); hud.resize(innerWidth, innerHeight, safe()); body.classList.toggle('tall', innerHeight > innerWidth); }
addEventListener('resize', resize); addEventListener('orientationchange', () => setTimeout(resize, 300));
const screen_ = s => { mode = s; body.dataset.mode = s; };
const panel = id => { document.querySelectorAll('.panel').forEach(p => p.hidden = p.id !== id); body.classList.toggle('modal', !!id); };

// ---------------------------------------------------------------- touch
const stick = $('#stick'), knob = $('#knob'); let sid = null, so = null;
const R = 56, shape = v => { const m = Math.abs(v); return m < .06 ? 0 : Math.sign(v) * ((m - .06) / .94) ** 1.35; };
$('#padL').addEventListener('pointerdown', e => { if (sid !== null) return; sid = e.pointerId; so = [e.clientX, e.clientY]; stick.style.transform = `translate(${so[0]}px,${so[1]}px)`; stick.classList.add('on'); try { e.currentTarget.setPointerCapture(sid); } catch {} e.preventDefault(); });
const mv = e => { if (e.pointerId !== sid) return; let x = (e.clientX - so[0]) / R, y = (e.clientY - so[1]) / R; const l = Math.hypot(x, y); if (l > 1) { x /= l; y /= l; } knob.style.transform = `translate(${x * R}px,${y * R}px)`; input.x = clamp(shape(x) * set.sens, -1, 1); input.y = clamp(shape(y) * set.sens, -1, 1) * (set.invert ? -1 : 1); };
const up = e => { if (e.pointerId !== sid) return; sid = null; input.x = input.y = 0; knob.style.transform = ''; stick.classList.remove('on'); };
$('#padL').addEventListener('pointermove', mv); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) $('#padL').addEventListener(k, up);

const head = { a: 0, e: 0 }; let tap = 0; const cams = new Map(); let pinch = 0; const look = $('#padR');
look.addEventListener('pointerdown', e => { const n = performance.now(); if (n - tap < 300 && view === 'pit') { head.a = head.e = 0; } tap = n; cams.set(e.pointerId, [e.clientX, e.clientY]); try { look.setPointerCapture(e.pointerId); } catch {} pinch = 0; });
look.addEventListener('pointermove', e => { const p = cams.get(e.pointerId); if (!p) return; const dx = e.clientX - p[0], dy = e.clientY - p[1]; cams.set(e.pointerId, [e.clientX, e.clientY]); if (cams.size > 1) { const q = [...cams.values()], d = Math.hypot(q[0][0] - q[1][0], q[0][1] - q[1][1]); if (pinch) orbit.d = clamp(orbit.d * pinch / d, 12, 90); pinch = d; return; } if (view === 'pit' && game.inside) { head.a = clamp(head.a - dx * .006, -2.6, 2.6); head.e = clamp(head.e - dy * .005, -1, 1.2); return; } orbit.a -= dx * .008; orbit.e = clamp(orbit.e + dy * .006, -1.2, 1.35); orbit.on = true; orbit.back = 1.6; });
for (const k of ['pointerup', 'pointercancel']) look.addEventListener(k, e => { cams.delete(e.pointerId); pinch = 0; });

const thr = $('#thr'); let tid = null; const tset = e => { const b = thr.getBoundingClientRect(); input.thr = clamp(1 - (e.clientY - b.top - 14) / (b.height - 28), 0, 1); };
thr.addEventListener('pointerdown', e => { tid = e.pointerId; try { thr.setPointerCapture(tid); } catch {} tset(e); }); thr.addEventListener('pointermove', e => { if (e.pointerId === tid) tset(e); }); for (const k of ['pointerup', 'pointercancel']) thr.addEventListener(k, () => tid = null);
const press = (id, down, upf) => { const b = $(id); b.addEventListener('pointerdown', e => { e.preventDefault(); b.classList.add('down'); try { b.setPointerCapture(e.pointerId); } catch {} down(); navigator.vibrate?.(8); }); for (const k of ['pointerup', 'pointercancel', 'lostpointercapture']) b.addEventListener(k, () => { b.classList.remove('down'); upf?.(); }); };
press('#gun', () => input.gun = true, () => input.gun = false); press('#srm', () => game.shoot('SRM')); press('#lrm', () => game.shoot('LRM')); press('#asm', () => game.shoot('ASM')); press('#cm', () => game.counter()); press('#jam', () => game.strike?.jam()); press('#order', () => game.strike?.toggle()); press('#ship', () => game.strike?.next());
press('#ab', () => { input.ab = !input.ab; if (input.ab) input.thr = 1; }); press('#next', () => game.cycle()); press('#view', () => { view = { chase: 'pit', pit: 'orbit', orbit: 'chase' }[view]; orbit.a = 0; orbit.e = view === 'orbit' ? .25 : .12; orbit.on = false; head.a = head.e = 0; game.say({ chase: '追尾視角', pit: '座艙視角，拖曳轉頭，點兩下回正', orbit: '環繞視角，拖曳畫面轉動' }[view]); });
press('#rtb', () => { const t = game.trip; if (game.dead) return; if (t.computer && t.phase !== 'TRANSIT' && t.phase !== 'FINAL') return game.say('地勤作業中，可按「快轉」'); if (t.phase === 'READY') return game.say('已在地面'); $('#rtbNo').textContent = t.phase ? '取消返航' : '繼續作戰'; panel('rtbP'); }); press('#swap', () => swapPage()); press('#skip', () => game.trip.skip()); press('#pause', () => pause(true)); press('#filmX', () => game.film?.end());
$('#rtbA').onclick = () => { panel(); game.trip.start(true); }; $('#rtbM').onclick = () => { panel(); if (game.trip.computer) game.trip.release('由你操控'); game.trip.start(false); }; $('#rtbNo').onclick = () => { panel(); if (game.trip.phase) game.trip.cancel(); };
// another aircraft between waves or during rearming; the game waits while the page is open
let swapping = false, swapRole = 'AIR';
function swapPage() {
  if (!game.swapReady()) return; swapRole = game.role === 'SEAD' ? 'AIR' : game.role; $('#upP').hidden = true; swapFill(); panel('swapP');
}
function swapFill() {
  const now = game.player.key, crew = game.trip.phase === 'REARM', arms = crew && game.mission.jets.some(k => LOADS[k]); $('#swapH').textContent = arms ? '戰機與武器搭配' : '換戰機';
  $('#swapS').textContent = arms ? '先選制空或制海，再點戰機。地勤會重新掛彈並全部裝滿。' : crew ? '地勤會把新戰機的彈藥全部裝滿。' : '空中換機會保留目前的彈藥、耐久比例，要補彈請返航。'; $('#swapR').innerHTML = arms ? roleRow(swapRole) : '';
  $('#swapJ').innerHTML = game.mission.jets.map(k => { const [a, n] = JETS[k].name.split(/ (.+)/), c = carry(k, swapRole), same = k === now && roleFor(k, swapRole) === game.role; return `<button data-k="${k}" aria-pressed="${same}"><b>${a}</b><span>${n}</span><span>${c.srm ? `AIM-9X ${c.srm}　` : ''}AIM-120 ${c.lrm}${c.asm ? `　${ARM[c.arm]} ${c.asm}` : ''}</span><span>${same ? '目前駕駛' : k === now ? '改掛這組武器' : `最大過載 ${JETS[k].g} G`}</span></button>`; }).join('');
}
$('#swapR').onclick = e => { const r = e.target.closest('button')?.dataset.role; if (r && !swapping) { swapRole = r; swapFill(); } };
const swapEnd = () => { panel(); if (game.upgrade) $('#upP').hidden = false; last = performance.now(); };
$('#swapNo').onclick = () => { if (!swapping) swapEnd(); };
$('#swapJ').onclick = async e => { const k = e.target.closest('button')?.dataset.k; if (!k || swapping) return; if (k === game.player.key && roleFor(k, swapRole) === game.role) return swapEnd(); swapping = true; $('#swapS').textContent = k === game.player.key ? '改掛中' : '換機中';
  try { if (await game.swap(k, swapRole)) { set.jet = k; if (set.load[k]) set.load[k] = game.role; save(); asmButton(); head.a = head.e = 0; } swapEnd(); } catch (err) { console.error(err); $('#swapS').textContent = '載入失敗，請確認網路後再試一次'; } swapping = false; };
const pause = on => { if (mode !== 'play' || game.over?.done) return; if (!$('#swapP').hidden || (on && !$('#upP').hidden)) return; panel(on ? 'pauseP' : null); audio.quiet(on); if (on) game.strike?.awacs.voice.stop(); if (!on) last = performance.now(); };
$('#resume').onclick = () => pause(false); $('#restart').onclick = () => { audio.quiet(false); start(); }; $('#quit').onclick = $('#endMenu').onclick = () => { audio.quiet(false); menu(); }; $('#again').onclick = () => start();
// spectator view: opened from the pause page, the game stands still
let see = null; const seeN = () => { const s = see.now; $('#seeN').textContent = s.name; $('#seeI').textContent = `${s.side}，${see.i + 1} / ${see.list.length}`; $('#seeG').hidden = !see.wheels; $('#seeG').setAttribute('aria-pressed', see.gear); };
const seeOpen = () => { if (game.film || game.over || see) return; panel(null); body.classList.add('see'); $('#see').hidden = false; $('#see').classList.remove('bare'); see = new Spectator(game); seeN(); };
const seeEnd = () => { if (!see) return; see.dispose(); see = null; $('#see').hidden = true; body.classList.remove('see'); game.cut = .1; panel('pauseP'); };
$('#seeS').innerHTML = Object.entries(SIDES).map(([k, [n]]) => `<button data-s="${k}">${n}</button>`).join(''); $('#lookB').onclick = seeOpen; $('#seeX').onclick = seeEnd;
$('#seeP').onclick = () => { see.show(see.i - 1); seeN(); }; $('#seeQ').onclick = () => { see.show(see.i + 1); seeN(); }; $('#seeS').onclick = e => { const k = e.target.closest('button')?.dataset.s; if (k) see.side(k); }; $('#seeG').onclick = () => { see.gear = !see.gear; seeN(); };
{ const F = new Map(), v = $('#seeV'); let went = 0, many = false;
  v.addEventListener('pointerdown', e => { if (!F.size) { went = 0; many = false; } F.set(e.pointerId, [e.clientX, e.clientY]); many ||= F.size > 1; try { v.setPointerCapture(e.pointerId); } catch {} });
  v.addEventListener('pointermove', e => { const p = F.get(e.pointerId); if (!p || !see) return; const q = [e.clientX, e.clientY], dx = q[0] - p[0], dy = q[1] - p[1]; went += Math.abs(dx) + Math.abs(dy); if (F.size === 1) see.turn(dx, dy); else if (F.size === 2) { const o = [...F].find(f => f[0] !== e.pointerId)[1], a = Math.hypot(p[0] - o[0], p[1] - o[1]), b = Math.hypot(q[0] - o[0], q[1] - o[1]); if (a > 8 && b > 8) see.zoom(a / b); see.move(dx / 2, dy / 2); } F.set(e.pointerId, q); });
  for (const k of ['pointerup', 'pointercancel']) v.addEventListener(k, e => { if (F.delete(e.pointerId) && !F.size && !many && went < 8 && k === 'pointerup') $('#see').classList.toggle('bare'); }); v.addEventListener('wheel', e => see?.zoom(Math.exp(e.deltaY * .001)), { passive: true }); }
document.addEventListener('visibilitychange', () => { if (document.hidden) { if (see) return; if (mode === 'play') pause(true); else audio.quiet(true); } else if (mode !== 'play') audio.quiet(false); });
for (const k of ['pointerup', 'touchend', 'keydown']) addEventListener(k, () => { audio.unlock(); (audio.radio ??= new Radio(audio)).unlock(); }, { passive: true });
for (const k of ['contextmenu', 'gesturestart', 'dblclick', 'selectstart']) addEventListener(k, e => e.preventDefault()); addEventListener('touchmove', e => { if (!e.target.closest('.scroll')) e.preventDefault(); }, { passive: false });

// ---------------------------------------------------------------- keyboard, for trying it on a computer
const order = n => { if (!game.strike) return false; if (!n) { const o = $('#cmd'); o.hidden = !o.hidden; } else { game.strike.overlord.order(n); $('#cmd').hidden = true; } return true; };
press('#cmdB', () => order(0)); $('#cmd').addEventListener('pointerdown', e => { const n = e.target.closest('button')?.dataset.n; if (n) { e.preventDefault(); order(+n); } });
const keys = new Set(); addEventListener('keydown', e => { if (see) { const f = { Escape: seeEnd, ArrowLeft: () => $('#seeP').click(), ArrowRight: () => $('#seeQ').click() }[e.code]; f?.(); return; } if (mode !== 'play' || e.repeat || (game.film && e.code !== 'Enter' && e.code !== 'Escape')) return; keys.add(e.code); const f = { Digit1: () => order(1) || game.shoot('LRM'), Digit2: () => order(2) || game.shoot('SRM'), Digit3: () => order(3) || game.shoot('ASM'), Digit4: () => order(4), KeyQ: () => game.shoot('LRM'), KeyE: () => game.shoot('SRM'), KeyG: () => game.shoot('ASM'), KeyC: () => order(0), KeyF: () => game.counter(), KeyX: () => { input.ab = !input.ab; if (input.ab) input.thr = 1; }, Tab: () => game.cycle(), KeyT: () => game.cycle(), KeyV: () => $('#view').dispatchEvent(new PointerEvent('pointerdown')), KeyR: () => $('#rtb').dispatchEvent(new PointerEvent('pointerdown')), Enter: () => game.film ? game.film.end() : game.trip.skip(), Digit5: () => swapPage(), KeyJ: () => game.strike?.jam(), KeyN: () => game.strike?.toggle(), KeyY: () => game.strike?.next(), Escape: () => pause($('#pauseP').hidden) }[e.code]; if (f) { f(); e.preventDefault(); } });
addEventListener('keyup', e => keys.delete(e.code)); addEventListener('blur', () => { keys.clear(); input.gun = false; });
function keyFly(dt) { const k = c => keys.has(c); const any = ['KeyW', 'KeyS', 'KeyA', 'KeyD', 'ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].some(k); if (any || input.kb) { const x = (k('KeyD') || k('ArrowRight') ? 1 : 0) - (k('KeyA') || k('ArrowLeft') ? 1 : 0), y = (k('KeyS') || k('ArrowDown') ? 1 : 0) - (k('KeyW') || k('ArrowUp') ? 1 : 0); input.x += (x - input.x) * Math.min(1, 8 * dt); input.y += (y - input.y) * Math.min(1, 8 * dt); input.kb = any; if (!any) input.x = input.y = 0; } if (k('ShiftLeft')) input.thr = Math.min(1, input.thr + dt * .6); if (k('ControlLeft')) input.thr = Math.max(0, input.thr - dt * .6); if (k('Space') !== !!input.sp) { input.sp = k('Space'); input.gun = input.sp; } }

// ---------------------------------------------------------------- menu
const roleOf = () => roleFor(set.jet, set.load[set.jet]);
const roleRow = now => `<div class="role" role="group" aria-label="武器搭配">${Object.entries(ROLES).map(([r, n]) => `<button data-role="${r}" aria-pressed="${r === now}">${n}</button>`).join('')}</div>`;
const asmButton = () => { const j = game.player; body.classList.toggle('noasm', !j.max.asm); $('#asm').firstChild.data = ARM[j.arm] || ''; body.classList.toggle('growler', j.key === 'EA18G'); body.classList.toggle('strike', !!game.strike); $('#cmd').hidden = true; };
$('#spec').onclick = e => { const r = e.target.closest('button')?.dataset.role; if (r) { set.load[set.jet] = r; fill(); save(); showJet(); } };
const row = (k, v) => `<dt>${k}</dt><dd>${v}</dd>`;
function fill() {
  $('#missions').innerHTML = MISSIONS.map((m, i) => `<button data-i="${i}" aria-pressed="${i === set.mission}"><img src="img/${m.id}-s.jpg" alt=""><span><b>${m.name}</b><span>${m.text}</span></span></button>`).join(''); const J = MISSIONS[set.mission].jets; if (!J.includes(set.jet)) set.jet = J[0];
  $('#jets').innerHTML = J.map(k => { const [a, n] = JETS[k].name.split(/ (.+)/); return `<button data-k="${k}" aria-pressed="${k === set.jet}"><b>${a}</b><span>${n}</span></button>`; }).join(''); const c = JETS[set.jet], L = carry(set.jet, roleOf());
  $('#spec').innerHTML = `<b>${c.role}</b><dl>${row('極速', ({ F22: 2.23, F16: 2.03, F15: 2.21, F35: 1.57, F18: 1.59, EA18G: 1.55 })[set.jet].toFixed(1) + ' 馬赫')}${row('最大過載', c.g + ' G')}${L.srm ? row('AIM-9X', L.srm) : ''}${row('AIM-120', L.lrm)}${L.asm ? row(ARM[L.arm], L.asm) : ''}${set.jet === 'EA18G' ? row('ALQ-99', 3) : ''}</dl>${set.load[set.jet] ? roleRow(set.load[set.jet]) : ''}`;
}
$('#missions').onclick = e => { const b = e.target.closest('button'); if (b) { set.mission = +b.dataset.i; fill(); save(); showJet(); } }; $('#jets').onclick = e => { const b = e.target.closest('button'); if (b) { set.jet = b.dataset.k; fill(); save(); showJet(); } };
let showN = 0; async function showJet() { const n = ++showN, k = set.jet, c = await world.aircraft(k, true, false, roleOf()); if (n !== showN || mode !== 'menu') return c.dispose(); show?.dispose(); show = c; show.setStores({ SRM: 9, LRM: 9, ASM: 9 }); number(k); }
// the aircraft's type number, painted on the sky behind it
let num = null, spin = { a: 0, drag: null };
function number(k) { const c = document.createElement('canvas'); c.width = 1024; c.height = 640; const x = c.getContext('2d'); x.font = '900 760px Stencil, Impact, sans-serif'; x.textAlign = 'center'; x.textBaseline = 'alphabetic'; x.fillStyle = '#14191c'; x.fillText(k === 'EA18G' ? '18G' : k.slice(1), 512, 590, 1000); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; if (!num) { num = new THREE.Mesh(new THREE.PlaneGeometry(1, .625), new THREE.MeshBasicMaterial({ transparent: true, opacity: .82, toneMapped: false, fog: false, depthWrite: false })); num.frustumCulled = false; world.scene.add(num); } num.material.map?.dispose(); num.material.map = t; num.material.needsUpdate = true; num.visible = true; }
$('#menu').addEventListener('pointerdown', e => { if (e.target.closest('button')) return; spin.drag = [e.pointerId, e.clientX]; }); addEventListener('pointermove', e => { if (spin.drag?.[0] === e.pointerId) { spin.a -= (e.clientX - spin.drag[1]) * .008; spin.drag[1] = e.clientX; } }); for (const k of ['pointerup', 'pointercancel']) addEventListener(k, () => spin.drag = null);
function menu() { game.clear(); game.over = null; audio.silence(); panel(); screen_('menu'); fill(); showJet(); }
const tryFull = () => { const d = document.documentElement; if (phone && !document.fullscreenElement && d.requestFullscreen) d.requestFullscreen({ navigationUI: 'hide' }).then(() => screen.orientation?.lock?.('landscape').catch(() => {})).catch(() => {}); };
$('#go').onclick = () => { audio.unlock(); tryFull(); start(); };
const art = id => { document.querySelector('#load source')?.remove(); $('#art').src = `img/${id}.jpg`; $('#art').style.objectPosition = '50% 25%'; };
async function start() {
  if (busy) return; busy = true; panel(); showN++; art(MISSIONS[set.mission].id); screen_('load'); $('#bar').style.width = '4%'; $('#loadT').textContent = `前往${MISSIONS[set.mission].name}`;
  try { await game.load(set.mission, set.jet, f => $('#bar').style.width = f * 100 + '%'); show?.dispose(); show = null; if (num) num.visible = false; await game.begin(set.mission, set.jet, roleOf()); view = 'chase'; head.a = head.e = 0; camQ.copy(game.player.q); orbit = { a: 0, e: .12, d: 22, on: false, back: 0 }; asmButton(); last = performance.now(); screen_('play'); world.scale = 1; world.slow = 1 / 60; world.hold = 5; }
  catch (e) { console.error(e); $('#loadT').textContent = '載入失敗，請確認網路後重新整理頁面'; } busy = false;
}
$('#helpB').onclick = () => panel('helpP'); $('#setB').onclick = $('#setB2').onclick = () => { opts(); panel('setP'); }; $('#credB').onclick = () => panel('credP'); document.querySelectorAll('.close').forEach(b => b.onclick = () => panel(mode === 'play' ? 'pauseP' : null));
function opts() { for (const g of document.querySelectorAll('[data-set]')) { const k = g.dataset.set; for (const b of g.children) { b.setAttribute('aria-pressed', String(set[k]) === b.dataset.v); b.onclick = () => { let v = b.dataset.v; v = v === 'true' ? true : v === 'false' ? false : isNaN(v) ? v : +v; const ch = set[k] !== v; set[k] = v; save(); if (k === 'volume') { audio.volume = v; if (audio.out) audio.out.gain.value = v; } opts(); if (k === 'quality' && ch) $('#setNote').textContent = '畫質會在重新整理頁面後套用。'; }; } } }

// ---------------------------------------------------------------- camera
let rush = 0;      // 0 calm, 1 full afterburner at high speed: widens the view from 60 to 85 degrees
const c1 = V(), c2 = V(), q1 = new THREE.Quaternion(), e1 = new THREE.Euler();
const FILM = { TRANSIT: [.5, .22, 30], FINAL: [2.5, .1, 26], ROLL: [2.2, .14, 30], IN: [-.8, .3, 26], REARM: [.9, .28, 17], OUT: [.7, .25, 24], LINE: [2.7, .12, 20], TAKEOFF: [2.35, .08, 27] };
function camera(dt) {
  if (game.film) { game.inside = false; game.film.camera(world.cam); camQ.copy(game.player.q); return; }
  const j = game.player, C = world.cam, trip = game.trip; if (game.cut > 0) camQ.copy(j.q); const want = clamp((j.burn * .55 + clamp((j.speed - 420) / 400, 0, 1) * .45) * (trip.phase && trip.phase !== 'GUIDE' ? .4 : 1), 0, 1); rush += (want - rush) * (1 - Math.exp(-dt * (want > rush ? 1.5 : 1.1))); game.looking = orbit.on; let fov = 62, film = trip.computer && !orbit.on && view !== 'pit'; game.view = view;
  if (orbit.back > 0 && !cams.size) { orbit.back -= dt; if (orbit.back <= 0 && view !== 'orbit') { orbit.on = false; } } if (trip.computer && view === 'orbit') film = !orbit.on;
  if (game.dead) { C.position.y += dt * 4; C.lookAt(j.pos); return; }
  // the pilot's own eye point inside the canopy; the head stays where it was turned (double tap: look ahead)
  game.inside = view === 'pit' && !trip.ground || (view === 'pit' && trip.phase === 'READY');
  if (game.inside) {
    const p = game.pit.eye, a = head.a, w = 1 - Math.min(1, Math.abs(a) / 1.2); C.position.copy(c1.set(p[0] - Math.sin(a) * .1, p[1] - .05 * (1 - Math.cos(a)), -p[2]).applyQuaternion(j.q).add(j.pos)); e1.set(head.e - .087 * w, a, 0, 'YXZ'); C.quaternion.copy(j.q).multiply(q1.setFromEuler(e1)); fov = 60 + rush * 16; world.cam.near = .1; if (j.burn > .3) { C.position.y += (Math.random() - .5) * .0015 * j.burn; }
  } else {
    world.cam.near = 1;
    if (film || view === 'orbit' || orbit.on || (view === 'pit')) {
      let a = orbit.a, e = orbit.e, d = orbit.d; const h = Math.atan2(-j.f.x, -j.f.z); if (film) { const f = FILM[trip.phase] || [.5, .2, 26]; a = f[0] + trip.t * .045; e = f[1]; d = f[2]; }
      if (view === 'orbit' && !orbit.on && !film) { orbit.a += dt * .12; }
      c1.set(Math.sin(h + a) * Math.cos(e), Math.sin(e), Math.cos(h + a) * Math.cos(e)).multiplyScalar(d).add(j.pos); C.position.copy(c1); C.up.set(0, 1, 0); C.lookAt(j.pos); camQ.copy(j.q);
    } else {
      camQ.slerp(j.q, 1 - Math.exp(-5.5 * dt)); const back = 21 - rush * 4.5; c1.set(0, 5.2, back).applyQuaternion(camQ).add(j.pos); C.position.copy(c1); C.quaternion.copy(camQ).multiply(q1.setFromAxisAngle(c2.set(1, 0, 0), -.075)); orbit.a = 0; orbit.e = .12; fov = 60 + rush * 25;
    }
    const floor = Math.max(world.height(C.position.x, C.position.z) + 1.6, trip.phase && Math.hypot(C.position.x, C.position.z) < (game.site.ship ? 130 : 1500) ? game.site.y + 1.5 : -99); if (C.position.y < floor) { C.position.y = floor; if (film || orbit.on || view === 'orbit') C.lookAt(j.pos); }
  }
  if (game.shake.e > .01) { const S = game.shake, k = S.e * S.e, a = k * (game.inside ? .011 : .03), m = k * (game.inside ? .004 : .55); C.quaternion.multiply(q1.setFromEuler(e1.set(S.wave(1) * a, S.wave(2) * a, S.wave(3) * a * 1.3))); C.position.add(c2.set(S.wave(4) * m, S.wave(5) * m, 0).applyQuaternion(C.quaternion)); }
  if (Math.abs(C.fov - fov) > .05 || C.near !== C.userData.n) { C.fov += (fov - C.fov) * Math.min(1, 5 * dt); C.userData.n = C.near; C.updateProjectionMatrix(); }
}

// ---------------------------------------------------------------- frame
const els = { srm: $('#srm i'), lrm: $('#lrm i'), asm: $('#asm i'), gun: $('#gun i'), cm: $('#cm i'), fill: $('#thr div'), pct: $('#thr span') }, put = (e, v) => { if (e.textContent !== v) e.textContent = v; };
function buttons() {
  body.classList.toggle('cinema', !!game.film); if (game.film) return;
  const j = game.player, t = game.trip, n = j.n; put(els.srm, '' + n.srm); put(els.lrm, '' + n.lrm); put(els.asm, '' + n.asm); put(els.gun, '' + n.gun); put(els.cm, `${n.flare}/${n.chaff}`); els.fill.style.height = input.thr * 100 + '%'; put(els.pct, Math.round(input.thr * 100) + '%');
  const T = game.target, d = T ? T.pos.distanceTo(j.pos) : 1e9, cl = (id, k, v) => $(id).classList.toggle(k, v); cl('#srm', 'ready', game.locked && d < 5000 && n.srm > 0 && !T?.isShip); cl('#lrm', 'ready', game.locked && d < 15000 && n.lrm > 0 && !T?.isShip); cl('#ab', 'lit', j.ab || (input.ab && t.phase === 'READY')); cl('#ab', 'out', j.lock > 0); cl('#cm', 'warn', !!game.incoming?.length && !game.playerSafe); cl('#rtb', 'warn', !!game.low && !t.phase); cl('#srm', 'none', !n.srm); cl('#lrm', 'none', !n.lrm); cl('#asm', 'none', !n.asm); if (j.lock > 0) input.ab = false; const f = Math.round(Math.max(0, j.fuel / j.c.ab) * 50) * 2; if (f !== buttons.f) { buttons.f = f; $('#ab').style.setProperty('--f', f + '%'); }
  const S = game.strike; if (S) { const J = S.jammer, e = $('#jam'); put(e.querySelector('i'), J.active ? `${Math.ceil(J.left)} 秒` : J.cool > 0 ? `冷卻 ${Math.ceil(J.cool)}` : '就緒'); e.classList.toggle('ready', J.active); e.classList.toggle('none', !J.active && !J.ready); put($('#order'), S.order === 'HOLD' ? '隊友攻擊' : '隊友待命'); const s = S.shipT; $('#asm').classList.toggle('ready', !!s && n.asm > 0 && s.pos.distanceTo(j.pos) < asmRange(j)); }
  if (S) { const O = S.overlord; for (const b of $('#cmd').children) b.setAttribute('aria-pressed', O.cmd === b.dataset.k); $('#cmdB').classList.toggle('none', !O.up); if (!O.up) $('#cmd').hidden = true; }
  body.classList.toggle('film', !!t.computer); $('#swap').hidden = !game.swapReady(); $('#skip').hidden = !['TRANSIT', 'IN', 'REARM', 'OUT'].includes(t.phase);
}
export function step(dt) {
  if (see) { game.inside = false; world.sk = 0; see.tick(); game.draw(0); return; }
  if (mode === 'play' && !body.classList.contains('modal') && !body.classList.contains('tall')) { keyFly(dt); const n = dt > 1 / 45 ? 2 : 1; for (let i = 0; i < n; i++) { world.sk = 0; game.update(dt / n); } sounds(); buttons(); }
  if (mode === 'play') camera(dt);
}
function sounds() { const j = game.player, t = game.trip; if (!audio.c) return; audio.listener = world.cam; if (game.film) { audio.engine(...game.film.noise); audio.alarms(false, false, 0); return; } if (!game.dead) audio.engine(t.computer ? { TRANSIT: .6, FINAL: .3, ROLL: .1, IN: .15, REARM: .03, OUT: .15, LINE: .9, TAKEOFF: 1 }[t.phase] : j.thr, j.burn, j.speed * j.scale, view === 'pit'); audio.alarms(!!game.incoming?.length && !game.playerSafe && !game.dead ? game.danger : 0, game.beingLocked && !game.dead, (t.phase === 'ROLL' || t.phase === 'READY' || t.phase === 'TAKEOFF') && j.pos.y < game.site.y + 3.2 ? Math.min(.5, t.v / 90) : 0); if (game.pull && game.time - (audio.pt || -9) > 1.6) { audio.pt = game.time; audio.play('altitude_warning', .7); } }
export function render(dt) {
  if (mode === 'menu' && show) { if (!spin.drag) spin.a += dt * .1; const a = spin.a + 2.45, C = world.cam; const p = V(0, 3000, 0); C.near = 1; C.fov = 40; C.updateProjectionMatrix(); C.position.set(Math.sin(a) * 31, 3005, Math.cos(a) * 31); C.lookAt(p); const w = innerWidth; C.setViewOffset(w, innerHeight, -w * .05, innerHeight * .03, w, innerHeight); if (num) { num.quaternion.copy(C.quaternion); num.position.copy(p).addScaledVector(c1.copy(p).sub(C.position).normalize(), 24).add(c2.set(0, 3.2, 0)); num.scale.setScalar(46 * Math.min(1, C.aspect / 2.16) ** .9); } show.update(p, q1.identity(), {}); world.shadowAt(p, true); world.sk = 0; world.render(dt); C.clearViewOffset(); hud.clear(); return; }
  if (see) { world.shadowAt(see.at, true); world.render(0); hud.clear(); world.sk = 0; return; }
  if (mode === 'play') { const j = game.player; world.shadowAt(j.pos, true); world.render(body.classList.contains('modal') ? 0 : dt); hud.draw(game, world.cam); world.sk = 0; }
}
function loop(now) { requestAnimationFrame(loop); if (document.hidden) return; const dt = Math.min(.05, (now - last) / 1000 || .016); if (mode === 'play' && !see && now - last < 200) world.adapt((now - last) / 1000); last = now; step(dt); render(dt); }

(async () => {
  try {
    if (!window.DecompressionStream || !document.createElement('canvas').getContext('webgl2')) throw new Error('old');
    screen_('load'); await A.loadIndex(); world = new World($('#scene'), set.quality); game = new Game(world, audio, input); resize(); game.onJet = () => { asmButton(); head.a = head.e = 0; camQ.copy(game.player.q); }; game.onUpgrade = u => { $('#ups').innerHTML = u.map((x, i) => `<button data-i="${i}"><b>${x[0]}</b><span>${x[1]}</span></button>`).join(''); $('#upP').hidden = false; }; $('#ups').onclick = e => { const b = e.target.closest('button'); if (b) { game.choose(+b.dataset.i); $('#upP').hidden = true; } };
    game.onEnd = o => { $('#endT').textContent = o.win ? '任務成功' : '任務失敗'; $('#endP').className = 'panel ' + (o.win ? 'win' : 'lose'); $('#endS').textContent = o.why; $('#endD').innerHTML = row('擊落', game.kills) + (game.strike ? row('隊友擊落', game.strike.flightKills) + row('擊沉敵艦', `${game.strike.sunk} / 7`) + row('我方損失', game.strike.lost) : '') + row('得分', game.score.toLocaleString()); $('#upP').hidden = true; panel('endP'); audio.silence(); };
    window.VD = { seeOpen, seeEnd, get see() { return see; }, seeN, game, world, input, step, render, audio, get mode() { return mode; }, setView: v => view = v, head, set, start, orbit: () => orbit }; await Promise.all(['900 40px Stencil', '700 14px B612', '14px B612'].map(f => document.fonts.load(f))).catch(() => {}); if (params.has('still')) menu(); else { $('#loadBox').hidden = true; $('#startB').hidden = false; $('#startB').onclick = () => { audio.unlock(); tryFull(); $('#loadBox').hidden = false; $('#startB').hidden = true; menu(); }; } if (!params.has('still')) requestAnimationFrame(t => { last = t; loop(t); });
  } catch (e) { console.error(e); screen_('load'); $('#loadT').textContent = e.message === 'old' ? '這個瀏覽器太舊，請更新系統（iPhone 需要 iOS 16.4 以上）' : '載入失敗，請確認網路後重新整理頁面'; }
})();
