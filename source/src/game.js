// The three missions: rules, waves, weapons, damage. Drawing of moving things is fed from here.
import * as THREE from 'three';
import * as A from './assets.js';
import { V, clamp, rnd, pick, Body, Jet, Missile, Bomber, carry, asmRange, ARM, ROLES, LOADS, roleFor, RED } from './sim.js';
import { missileMesh, STATIONS, stations, loading } from './world.js';
import { ShipRadar } from './shipradar.js';
import { Trip, site } from './trip.js';
import { surfaces } from './surfaces.js';
import { Crew } from './crew.js';
import { Pit } from './pit.js';
import { CloseInGuns, NavalFx, ESCORTS } from './naval.js';
import { Strike, NAVAL } from './strike.js';
import { Opening } from './opening.js';
import { Pilot } from './brain.js';
import { hidden, CLUTTER } from './shipradar.js';
import { Shake, Airflow, Vapour, wingtip } from './feel.js';

export const MISSIONS = [
  { id: 'dogfight', name: '空戰', text: '擊落三波敵機', jets: ['F22', 'F16', 'F15'] },
  { id: 'base', name: '空軍基地防衛', text: '攔截轟炸機，保住指揮中心', jets: ['F22', 'F16', 'F15'] },
  { id: 'carrier', name: '航母打擊', text: '擊沉敵艦，保護航母', jets: ['F35', 'F18'] },
  { id: 'strike', name: '進攻航母戰鬥群', text: '帶領編隊，擊沉山東艦', jets: ['EA18G', 'F35', 'F18'] },
];
const t = V(), t2 = V(), ZERO = V(), SAM_REACH = 11000;
const NAMES = { F22: 'F-22', F16: 'F-16', F15: 'F-15' };
const UPS = { air: [['加掛 AIM-120', '容量 +2，下次補給時裝上', G => G.bonus.lrm += 2], ['強化機體', '最大耐久 +20', G => { G.bonus.hp += 20; G.player.maxHp += 20; G.player.hp += 20; }], ['干擾彈莢艙', '熱焰彈 +10、干擾絲 +8，下次補給時裝上', G => { G.bonus.flare += 10; G.bonus.chaff += 8; }]],
  base: [['搶修設施', '所有設施恢復 35%', G => G.sites.forEach(f => { if (f.hp > 0) f.hp = Math.min(f.maxHp, f.hp + f.maxHp * .35); })], ['升級防空飛彈', '射程 +25%，裝填快 30%', G => { G.sam.range *= 1.25; G.sam.rate *= .7; }], ['加掛彈藥', 'AIM-120 +2、AIM-9X +1，下次補給時裝上', G => { G.bonus.lrm += 2; G.bonus.srm += 1; }]] };

export class Game {
  constructor(world, audio, input) { this.world = world; this.audio = audio; this.input = input; this.state = 'menu'; this.stage = []; this.msgs = []; this.trip = new Trip(this); this.shake = new Shake(); this.air = new Airflow(world); this.vapour = new Vapour(world); this.tips = {}; this.passT = 0; world.onBlast = (p, k) => { const d = p.distanceTo(world.cam.position), R = 420 * k; if (d < R) this.shake.kick(.85 * (1 - d / R) ** 1.6 * Math.min(1.3, k)); }; }
  get playerSafe() { return this.trip.safe || this.dead > 0; }
  // a missile that was after the player has lost the way
  evaded(m) { if (m.told || this.dead || this.playerSafe) return; m.told = true; this.evade = 1.7; this.evades++; this.audio.play('lock_solid', .5, 1.5); }
  say(s, bad = false) { this.msg = { s, bad, t: bad ? 3.5 : 3 }; }
  setThrottle(v) { this.input.thr = v; this.player.thr = v; }

  async load(mi, key, step = () => {}) {
    const W = this.world, need = [...new Set([key, ...(mi === 3 ? ['F18', 'F35', 'J15', 'J31', 'DESTROYER', 'FRIGATE'] : mi === 0 ? ['F22', 'F16', 'F15'] : ['F22', 'F16', 'F15', 'B52', 'B1', 'B2']), ...(mi === 2 ? ['DESTROYER', 'FRIGATE'] : []), ...(mi >= 2 ? ESCORTS.map(e => e.key) : [])])]; let n = 0; const all = need.length + 3, tick = p => p.then(r => (step(++n / all), r));
    await Promise.all([tick(W.loadTerrain()), tick(mi >= 2 ? A.model('CARRIER') : A.batch('airbase').then(b => this._air ??= b)), tick(mi >= 2 ? A.batch('deck').then(b => this._deck ??= b) : Promise.resolve()), A.loadKit(), A.pit(key), ...(mi === 3 ? [this.audio.voices(A).catch(e => console.warn('voice', e)), ...['SHANDONG', 'E2D', 'E2DDOME', 'E2DPROP', 'E2DGEAR'].map(k => A.model(k)), ...(W.q.puffs >= 1500 ? [A.model('J15')] : []), A.model('F18'), A.model('F35'), A.pit('F18'), A.pit('F35')] : []), ...need.map(k => tick(Promise.all([A.farModel(k), k === key || k[0] === 'B' ? A.model(k).catch(() => null) : null])))]);
    W.clouds(); W.particles();
  }
  async begin(mi, key, role = 'AIR') {
    this.clear(); this.role = roleFor(key, role); this.shipState = 'SEARCH'; this.shipK = 0; const W = this.world; this.mi = mi; this.key = key; this.mission = MISSIONS[mi]; const ship = mi >= 2; W.ocean = ship; W.uni.uOcean.value = ship ? 1 : 0;
    this.site = ship ? site.ship() : site.base(A.index.base_y); this.base = ship ? V(0, 18, 0) : V(0, A.index.base_y, 0);
    if (ship) { const g = new THREE.Group(); for (const p of await A.model('CARRIER')) { const m = new THREE.Mesh(p.geo, p.mat); m.receiveShadow = true; g.add(m); } g.add(this._deck); this.add(g); this.add(this._parked ??= await W.parked(A.index.parked)); if (mi === 2) for (const e of ESCORTS) this.friends.push({ ...e, pos: V(e.at[0], 0, -e.at[1]), q: new THREE.Quaternion(), craft: await W.ship(e) }); } else this.add(this._air);
    this.lamps = A.index.lights[ship ? 'deck' : 'airbase'].map(l => ({ p: V(l[0], l[1], l[2]), c: [l[3] / 255, l[4] / 255, l[5] / 255] }));
    const f = (k, name, x, y, z, hp, r) => Object.assign({ k, name, pos: V(x, this.base.y + y, -z), hp, maxHp: hp, r });
    this.sites = mi === 3 ? [] : ship ? [Object.assign(f('command', '航母', 0, -4, 40, 260, 60), { isShip: true })] : mi === 1 ? [f('command', '指揮中心', 420, 10, -290, 140, 52), f('runway', '跑道', 0, 0, 0, 180, 210), f('radar', '雷達站', -520, 14, 360, 100, 42)] : [];
    this.sam = { range: 8200, rate: 1, cd: [2, 3], at: [V(-750, this.base.y + 14, -520), V(780, this.base.y + 14, 460)] };
    this.jets = []; this.bombers = []; this.ships = []; this.bombs = []; this.missiles = []; this.bullets = []; this.decoys = []; this.bonus = { lrm: 0, srm: 0, hp: 0, flare: 0, chaff: 0 };
    this.over = null; this.wrecks = []; this.sinking = []; this.low = ''; this.gearWant = undefined; this.score = 0; this.kills = 0; this.wave = 0; this.lives = 3; this.time = 0; this.shotGap = 8; this.gap = 8; this.rest = 0; this.target = null; this.lockT = 0; this.locked = false; this.msg = null; this.cut = 0; this.shake.e = 0; this.vapour.clear(); this.evade = 0; this.evades = 0; this.danger = 0; this.flash = 0; this.hitMark = 0; this.dead = 0; this.upgrade = null; this.ciws = 0; this.lowTold = '';
    this.craft?.dispose(); this.craft = await W.aircraft(key, true, true, this.role); this.crew = new Crew(W); this.guns = mi === 2 ? new CloseInGuns(W) : null; if (this.guns) this.guns.wear = (x, d) => this.hurt(x, d, 'CIWS'); this.gunsTold = 0; this.fx = new NavalFx(this); this.pit = new Pit(W, key, await A.pit(key)); this.pit.st = loading(key, this.role); this.crafts = new Map(); this.marks = new Map(); this.newJet(true); if (mi === 3) { this.wave = 1; this.strike = new Strike(this); this.sites = [this.strike.raid.carrier]; } else this.nextWave(); this.state = 'play';
    if (mi === 3) { if (this.filmSeen) this.strike.openingDone(); else { this.filmSeen = true; this.film = new Opening(this); } return; }      // the film is shown once per visit
    this.say(mi === 0 ? '第 1 波：攔截敵機' : ship ? '油門推到底，彈射起飛' : '油門推到底，加速後把搖桿往後拉起飛');
  }
  add(o) { this.world.scene.add(o); this.stage.push(o); }
  clear() { for (const s of this.friends || []) s.craft.dispose(); this.friends = []; if (this.film) { this.film.done = true; for (const s of this.film.heard) try { s.stop(); } catch {} this.film = null; } for (const o of this.stage) this.world.scene.remove(o); this.stage = []; for (const c of this.crafts?.values() || []) c.dispose(); for (const m of this.marks?.values() || []) this.world.scene.remove(m); this.crew?.dispose(); this.crew = null; this.guns?.dispose(); this.guns = null; this.strike?.dispose(); this.strike = null; this.fx = null; this.pit?.dispose(); this.pit = null; this.trip = new Trip(this); this.bayT = this.bayK = 0; this.craft?.dispose(); this.craft = null; this.crafts = new Map(); this.marks = new Map(); this.world.uni.uWake?.value.forEach(w => w.w = 0); }
  newJet(first) {
    const j = this.player = new Jet(this.key); j.maxHp = 100 + this.bonus.hp; j.hp = j.maxHp; this.refill(); j.abCmd = false; this.input.ab = false; this.dead = 0; this.trip.phase = null; this.subs = {};
    if (this.mi === 0) { const a = first ? 0 : rnd(0, 6.28); j.pos.set(first ? 0 : Math.sin(a) * 6000, 2600, first ? 6000 : Math.cos(a) * 6000); j.face(V(first ? 0 : -Math.sin(a), 0, first ? -1 : -Math.cos(a))); j.speed = 480; this.setThrottle(.75); } else this.trip.ready();
  }
  refill() { const j = this.player, a = j.c, c = carry(this.key, this.role), b = this.bonus; j.arm = c.arm; j.max = { srm: c.srm + b.srm, lrm: c.lrm + b.lrm, asm: c.asm, gun: a.gun ?? 500, flare: 20 + b.flare, chaff: 16 + b.chaff }; j.n = { ...j.max }; j.hp = j.maxHp; j.engine = 1; this.subs = {}; j.fuel = a.ab; this.lowTold = ''; }
  // the player continues in another aircraft
  become(key, craft, model) { this.key = key; this.craft.dispose(); this.pit.dispose(); this.craft = craft; this.pit = new Pit(this.world, key, model); this.pit.st = loading(key, this.role); this.bayT = this.bayK = 0; this.newJet(); this.onJet?.(); }
  // Another aircraft: between waves (same share of weapons, hull and fuel) or while the crew loads (empty, then filled completely)
  swapReady() { const p = this.trip.phase; return this.state === 'play' && !this.over && !this.dead && (p === 'REARM' || (this.rest > 0 && (!p || p === 'GUIDE'))); }
  async swap(key, role = this.role) {
    role = roleFor(key, this.trip.phase === 'REARM' ? role : this.role);      // the loadout changes only with the crew at the aircraft
    const W = this.world, same = key === this.key, [craft, model] = await Promise.all([W.aircraft(key, true, true, role), A.pit(key)]); if (!this.swapReady()) { craft.dispose(); return false; }
    const o = this.player, j = new Jet(key), crew = this.trip.phase === 'REARM'; this.key = key; this.role = role; this.player = j; for (const k of ['pos', 'q', 'vd']) j[k].copy(o[k]); j.axes();
    for (const k of ['speed', 'scale', 'thr', 'abCmd', 'gear', 'burn', 'aoa', 'gf', 'stam', 'black', 'path', 'stick']) j[k] = o[k]; const L = o.n, M = o.max, F = o.fuel / o.c.ab, H = o.hp / o.maxHp; j.maxHp = 100 + this.bonus.hp; this.refill();
    if (crew) { for (const k in j.n) j.n[k] = 0; if (same) { j.hp = j.maxHp * H; for (const k of ['gun', 'flare', 'chaff']) j.n[k] = Math.min(j.max[k], L[k]); } } else { for (const k in j.n) j.n[k] = M[k] ? Math.round(j.max[k] * L[k] / M[k]) : 0; j.hp = j.maxHp * H; j.fuel = j.c.ab * F; }
    for (const m of this.missiles) if (m.target === o) m.target = j; this.craft.dispose(); this.pit.dispose(); this.craft = craft; this.pit = new Pit(W, key, model); this.pit.st = loading(key, role); this.bayT = this.bayK = 0; if (crew) this.trip.rearm();
    this.cut = .35; this.say(same ? `改掛${ROLES[role]}武器` : `換乘 ${j.c.name.split(' ')[0]}`); return true;
  }
  airborne() { this.say(this.strike && !this.strike.engaged ? '帶隊飛向敵艦隊，隊友會跟上' : '升空，由你操控'); this.input.showStick?.(); }

  // ------------------------------------------------------------------ waves
  nextWave() {
    const w = ++this.wave; if (this.mi === 0) { const n = 2 + w, L = ['F22', 'F16', 'F15'], P = this.player; for (let i = 0; i < n; i++) { const a = 6.283 * i / n + rnd(-.4, .4), d = rnd(9000, 17000), k = i < 3 ? L[i] : pick(['F16', 'F16', 'F15', 'F15', 'F22']); const j = this.enemy(k, V(P.pos.x + Math.sin(a) * d, clamp(P.pos.y + rnd(-1000, 1800), 1500, 8500), P.pos.z + Math.cos(a) * d)); j.face(t.copy(P.pos).sub(j.pos).applyAxisAngle(V(0, 1, 0), rnd(-1, 1)).setY(0)); } this.say(`第 ${w} 波：敵機 ${n} 架`); return; }
    const n = w + 1, all = ['B52', 'B1', 'B2'], types = w === 3 ? [...all, pick(all)] : Array.from({ length: n }, () => pick(['B52', 'B52', 'B1', 'B1', 'B2'])), a = rnd(0, 6.283), f = V(Math.sin(a), 0, Math.cos(a)), s = V(f.z, 0, -f.x), R = rnd(20000, 24000) + w * 900;
    types.forEach((k, i) => { const p = f.clone().multiplyScalar(R).addScaledVector(s, (i - (n - 1) / 2) * rnd(900, 1400)); const b = new Bomber(k, p, this.base); b.pos.y = rnd(...b.c.alt); b.name = b.c.name; this.bombers.push(b); });
    for (let i = 0; i < w; i++) { const b = this.bombers[(i >> 1) % this.bombers.length], sd = i & 1 ? 1 : -1, slot = [sd * (1050 + (i >> 1) * 280), 220 + (i >> 1) * 180]; const j = this.enemy(pick(['F16', 'F16', 'F15', 'F22']), V().copy(b.pos).addScaledVector(V().crossVectors(b.vd, V(0, 1, 0)), slot[0]).addScaledVector(b.vd, -slot[1]).add(V(0, 200, 0)), b, slot); j.face(b.vd); j.speed = b.speed + 40; }
    if (this.mi === 2) for (let i = 0; i < w; i++) { const g = (32 + i * 25 + rnd(-7, 7)) / 57.3, r = 16000 + w * 2000 + i * 1800, k = (i + w) % 2 ? 'DESTROYER' : 'FRIGATE', b = new Body(k); b.pos.set(Math.sin(g) * r, 0, -Math.cos(g) * r); b.face(t.copy(b.pos).negate()); b.hp = b.maxHp = k === 'DESTROYER' ? 260 : 210; b.speed = 18 + 2 * w; b.isShip = b.big = true; b.name = k === 'DESTROYER' ? '驅逐艦' : '巡防艦'; b.ssm = k === 'DESTROYER' ? 4 : 3; b.sam = k === 'DESTROYER' ? 6 : 4; b.cd = 14; b.scd = 6; b.radar = new ShipRadar(); this.ships.push(b); }
    this.say(`第 ${w} 波：轟炸機 ${n} 架${this.mi === 2 ? `、敵艦 ${w} 艘` : ''}`, true); this.audio.play('scramble_alarm', .5);
  }
  enemy(k, p, anchor, slot) { const j = new Jet(k); j.pos.copy(p); j.speed = 460; j.hp = j.maxHp = 90; j.name = NAMES[k]; const m = { F22: [2, 3], F16: [2, 2], F15: [3, 4] }[k]; j.n = { srm: m[0], lrm: m[1], flare: 6, chaff: 5, gun: 0 }; j.pilot = new Pilot(j, anchor, slot); this.jets.push(j); return j; }
  hostiles() { return [...this.bombers, ...this.jets, ...this.missiles.filter(m => m.kind === 'SSM')]; }

  // ------------------------------------------------------------------ weapons
  fire(from, kind, target, mine, at) { const m = new Missile(kind, at || t.copy(from.pos).addScaledVector(from.u || V(0, 1, 0), -1.6), from.f, target, mine); if (kind === 'JSOW') m.speed = from.speed; else if (from.speed && !from.isShip) m.speed = Math.max(m.speed * (kind === 'ASM' ? 1 : .8), from.speed * (from.scale ?? 1) + 60); this.missiles.push(m); this.audio.at({ JSOW: 'jsow_release', ASM: 'asm_launch', HARM: 'asm_launch' }[kind] || 'missile_launch', m.pos, 1); return m; }
  shoot(kind) {
    const j = this.player, k = kind.toLowerCase(); if (this.trip.computer || this.trip.phase === 'READY' || this.dead) return this.say('升空後才能發射'); if (!j.ready(k)) return; if (kind === 'ASM' && !j.max.asm) return this.say('沒有反艦武器，回航母可改掛制海', true); if (!(j.n[k] > 0)) return this.say({ SRM: 'AIM-9X', LRM: 'AIM-120', ASM: ARM[j.arm] }[kind] + ' 已用完，請返航補彈', true);
    let T = kind === 'ASM' ? this.shipTarget() : this.target; if (!T) return this.say(kind === 'ASM' ? this.strike ? '附近沒有可攻擊的敵艦' : '前方沒有敵艦' : '沒有目標'); const d = T.pos.distanceTo(j.pos), lim = { SRM: 5000, LRM: 15000, ASM: asmRange(j) }[kind];
    if (T.isShip && kind !== 'ASM') return this.say(j.max.asm ? `打船請用 ${ARM[j.arm]} 或機砲` : '打船請用機砲，或回航母改掛制海'); if (kind !== 'ASM' && !this.locked) return this.say('尚未鎖定'); if (d > lim) return this.say(`超出射程（${(d / 1000).toFixed(1)} / ${+(lim / 1000).toFixed(1)} 公里）${kind === 'ASM' && j.arm === 'JSOW' ? '，爬高或加速可以滑更遠' : ''}`); if (kind === 'SRM' && t.copy(T.pos).sub(j.pos).normalize().dot(j.f) < .35) return this.say('目標不在前方');
    const st = stations(j.key, this.role)[kind], s = st[Math.min(j.n[k], st.length) - 1]; if (STATIONS[j.key].inside && !(j.key === 'F35' && kind === 'SRM')) this.bayT = 1.3; this.shake.kick(kind === 'SRM' ? .24 : .32); const m = this.fire(j, kind === 'ASM' ? j.arm : kind, T, true, V(s[0], s[1], -s[2]).applyQuaternion(j.q).add(j.pos)); if (NAVAL[m.kind]) this.strike?.arm(m); j.n[k]--; j.cd[k] = kind === 'ASM' ? 2 : .7; this.world.puff(j.pos, ZERO, .8, [.9, .9, .9], .5, 2, 7); this.say({ SRM: 'FOX 2', LRM: 'FOX 3', ASM: `${ARM[j.arm]} ${j.arm === 'JSOW' ? '投放' : '發射'}` }[kind]);
  }
  shipTarget() { const j = this.player; if (this.strike) return this.strike.shipT; if (this.target?.isShip) return this.target; let b = null, bs = -9; for (const s of this.ships) { const d = s.pos.distanceTo(j.pos), c = t.copy(s.pos).sub(j.pos).normalize().dot(j.f); if (d < 38000 && c > -.25 && c * .8 - d / 38000 > bs) { bs = c * .8 - d / 38000; b = s; } } return b; }
  bullet(from, dir, mine, at) { const g = STATIONS[from.key]?.gun || [0, 0, 5]; this.bullets.push({ p: V(g[0], g[1], -g[2]).applyQuaternion(from.q).add(from.pos), v: dir.clone().multiplyScalar(1200).addScaledVector(from.vd, from.speed * from.scale * .5), life: 1.7, mine, at }); }
  gun(dt) {
    const j = this.player; this.gunT = Math.max(-.05, (this.gunT || 0) - dt); const on = this.input.gun && j.n.gun > 0 && !this.trip.computer && !this.trip.phase?.includes('READY') && !this.dead; this.audio.gun(on); this.firing = on; if (!on) return;
    this.shake.e = Math.max(this.shake.e, .27); while (this.gunT <= 0) { this.gunT += .045; j.n.gun--; let d = j.f.clone(); const T = this.target; if (T && T.pos.distanceTo(j.pos) < 1700) { const a = this.lead(T).sub(j.pos).normalize(); if (a.dot(d) > .9982) d = a; } d.x += rnd(-.0022, .0022); d.y += rnd(-.0022, .0022); d.z += rnd(-.0022, .0022); this.bullet(j, d.normalize(), true); }
  }
  lead(T) { const j = this.player, bv = 1200 + j.speed * j.scale * .5, o = V().copy(T.pos); for (let i = 0; i < 3; i++) o.copy(T.pos).addScaledVector(T.vd, T.speed * (T.scale ?? 1) * o.distanceTo(j.pos) / bv); return o; }
  decoy(j, chaff) { for (let i = 0; i < (chaff ? 1 : 2); i++) this.decoys.push({ pos: j.pos.clone().addScaledVector(j.f, -6), v: V().copy(j.vd).multiplyScalar(j.speed * j.scale * .75).add(V(rnd(-25, 25), rnd(-40, -10), rnd(-25, 25))), life: chaff ? 3.5 : 4, chaff, puff: 0 }); if (j === this.player || j.pos.distanceTo(this.player.pos) < 1500) this.audio.at('flare_0', j.pos, .8); }
  counter() { const j = this.player; if (this.dead || this.trip.computer || !j.ready('cm')) return; const inc = this.missiles.filter(m => !m.mine && m.target === j); if (j.n.flare <= 0 && j.n.chaff <= 0) return this.say('干擾彈已用完，請返航補給', true); j.cd.cm = .5; if (j.n.flare > 0) { j.n.flare--; this.decoy(j, false); } if (j.n.chaff > 0 && (inc.some(m => m.kind === 'LRM') || !inc.length)) { j.n.chaff--; this.decoy(j, true); } }
  dropBomb(b) { const L = this.sites.filter(s => s.hp > 0); if (!L.length) return; const T = L.find(s => s.k === 'command') && Math.random() < .5 ? L.find(s => s.k === 'command') : pick(L); this.bombs.push({ pos: b.pos.clone().add(V(0, -3, 0)), v: b.vd.clone().multiplyScalar(b.speed * .72), T, dmg: b.c.dmg, life: 26, q: new THREE.Quaternion() }); }

  hurt(x, dmg, by, mine) {
    if (x.hp <= 0) return; x.hp = Math.max(0, x.hp - dmg); if (typeof x.k === 'string' || x.key === 'CARRIER') return; if (x === this.player) { this.shake.kick(.25 + dmg / 60); this.flash = .5; if (x.hp <= 0) return this.playerDown('你被擊落了'); if (dmg > 20 && Math.random() < .5) { const s = pick(['engine', 'radar']); if (!this.subs[s]) { this.subs[s] = 1; if (s === 'engine') x.engine = .75; this.say(s === 'engine' ? '引擎受損，推力下降' : '雷達受損，距離縮短', true); } } return; }
    if (mine) this.hitMark = .25;
    if (x.hp <= 0) { const big = x.big ? 2.4 : 1.1; if (x.isShip && (x.radar || x.own)) this.fx.sink(x); else if (x.kind !== 'SSM') { this.world.blast(x.pos, big, x.isShip); this.audio.at(x.pos.distanceTo(this.player.pos) < 2500 ? 'blast_kill' : 'blast_far_0', x.pos, 1.2); } if (mine) { this.kills++; if (this.strike && !x.kind && !x.isShip) this.strike.splashes++; this.score += x.isShip ? 900 : x.big ? 600 : x.kind ? 250 : 400; this.say(x.kind === 'SSM' ? '反艦飛彈已攔截' : `擊落 ${x.name || '目標'}`); if (x.isShip) this.say(`擊沉${x.name}`); } if (!x.isShip && !x.kind) this.wrecks.push({ pos: x.pos.clone(), v: V().copy(x.vd).multiplyScalar(x.speed * .6), q: x.q.clone(), t: 7, c: this.crafts.get(x), s: rnd(-2, 2) }); if (this.crafts.has(x) && !x.isShip) this.crafts.delete(x); if (x.isShip) { x.sink = 1; this.sinking.push(x); } }
  }
  wrecks = []; sinking = [];
  playerDown(why) { if (this.dead) return; const j = this.player; j.hp = 0; this.trip.phase = null; if (this.strike) this.strike.lost++; else this.lives--; this.dead = 4; this.world.blast(j.pos, 1.5, true); this.audio.play('crash', 1); this.audio.engine(0, 0); this.say(why, true); if (this.lives <= 0) this.end(false, '飛機全數損失'); }
  end(win, why) { if (this.over) return; this.over = { win, why, t: 3.2 }; if (win) this.score += this.sites.reduce((a, s) => a + Math.max(0, s.hp / s.maxHp) * 500, 0) | 0; }

  // ------------------------------------------------------------------ one step
  update(dt) {
    const W = this.world, j = this.player, I = this.input; this.time += dt; if (this.film) { this.film.update(dt); return this.draw(dt); } this.shotGap -= dt; this.shake.step(dt); for (const k of ['evade', 'passT', 'flash', 'hitMark', 'cut']) this[k] = Math.max(0, this[k] - dt); if (this.msg && (this.msg.t -= dt) <= 0) this.msg = null;
    if (this.over && !this.over.done && (this.over.t -= dt) <= 0) { this.over.done = true; this.onEnd?.(this.over); }
    if (this.dead) { this.dead -= dt; if (this.dead <= 0) { if (this.strike) { this.dead = 1; this.strike.takeover(); } else if (this.lives > 0) { this.newJet(); this.say(`備用機出動，剩 ${this.lives} 架`); } else this.dead = 1; } }
    else {
      j.cooldown(dt); j.thr = I.thr; if (I.ab && !this.trip.phase) j.abCmd = true; else if (!I.ab) j.abCmd = false; else j.abCmd = this.trip.phase === 'READY' || this.trip.phase === 'GUIDE';
      const mine = !this.trip.update(dt); if (mine && this.player === j) this.fly(dt);
      const g = this.trip.gear(); j.gear += clamp(g - j.gear, -dt / 2.8, dt / 2.8); if (this.trip.ground) j.gear = 1; if (g !== this.gearWant) { if (this.gearWant !== undefined && !this.trip.ground) this.audio.play('gear', .7); this.gearWant = g; }
      if (!this.trip.computer) this.lowAmmo(); this.gun(dt);
    }
    this.low80 = this.world.ocean && !this.dead && !this.trip.phase && j.pos.y < CLUTTER; this.targets(dt); this.enemies(dt); this.shots(dt); this.waves(dt); this.draw(dt);
  }
  fly(dt) {
    const j = this.player, I = this.input, S = this.site, guide = this.trip.phase === 'GUIDE', g = this.trip.g, near = guide && g.along < 6500 && g.along > -1200 && Math.abs(g.side) < 2500, agl = j.pos.y - this.world.height(j.pos.x, j.pos.z);
    j.post = j.c.tvc && j.ab && Math.hypot(I.x, I.y) > .95 && !near && agl > 700;      // F-22: full stick with the afterburner lets the nozzles hold the nose past the stall
    if (I.expert) j.control(I.y, I.x, 0, dt); else {
      const m = j.margin(), lim = near ? .22 : 1.15; let wmax = j.best() * (near ? 1 : clamp((m - 1.1) / .8, .25, 1)), gam = I.y * lim; if (m < 1.7 && !near) gam = Math.min(gam, .5 * (m - 1.15));      // assisted flying keeps some speed in hand: no climb or pull that would stall
      // like the F-16's automatic ground collision avoidance: look along the path, pull up in time
      const p = j.pos, D = Math.hypot(j.vd.x, j.vd.z) || 1, v = j.speed * j.scale, drop = j.pullOut(Math.max(2, Math.min(5, j.nmax))); let low = agl - drop, need = -9; const gap = clamp(agl * .7, 15, 110); for (const s of guide ? [] : [1.5, 3, 5, 8]) { const h = this.world.height(p.x + j.vd.x * v * s, p.z + j.vd.z * v * s); if (s < 4) low = Math.min(low, p.y - h - drop); need = Math.max(need, (h + gap - p.y) / (v * D * s)); }
      const save = !guide && ((low < gap && j.vd.y < -.01) || need > Math.max(0, j.vd.y) + .02); if (save) { gam = Math.max(gam, Math.atan(Math.max(.1, need)) + .06); if (m < 1.7) gam = Math.min(gam, Math.max(.03, .6 * (m - 1.1))); wmax = j.best(); } else if (need > -.15 && !guide) gam = Math.max(gam, need - .1);
      const e = clamp((gam - Math.asin(clamp(j.vd.y, -1, 1))) * (save ? 3 : 1.6), -.5 * wmax, wmax), w = I.x * Math.min(near ? .16 : .62, wmax) * (save ? .15 : 1); this.auto = save && j.vd.y < .3; j.turn(w, e, dt); }
    if (near) { const want = clamp(105 + I.thr * 300, 105, 420) + (I.ab ? 60 : 0), o = j.speed; j.physics(dt); j.speed = o + clamp(want - o, -20 * dt, 10 * dt); } else j.physics(dt);
    j.scale += ((near && g.along < 5200 ? .5144 : j.pos.y - S.y < 220 && Math.hypot(j.pos.x, j.pos.z) < 5000 && j.speed < 330 ? .5144 : 1) - j.scale) * Math.min(1, dt * .45);
    if (j.pos.y > 12500) { j.pos.y = 12500; j.vd.y = Math.min(0, j.vd.y); }
    // the ground, the deck, the runway
    const wheel = j.pos.y - 3 * j.gear, p = j.pos; this.agl = agl;
    if (guide && j.gear > .95) {
      if (S.ship) { const [lx, lz] = S.lane(p); if (Math.abs(lx) < 13 && lz > -92 && lz < 95 && wheel <= S.y + .05 && wheel > S.y - 4) { if (lz < -1) { if (this.soft(5.5)) return this.trip.touch(); return this.playerDown('著艦太重'); } p.y = S.y + 3.05; j.vd.y = Math.max(0, j.vd.y); if (!this.bolt) { this.bolt = 1; this.say('沒鉤到，加滿油門重飛', true); } } else if (wheel > S.y + 30) this.bolt = 0; }
      else if (Math.abs(p.x) < 26 && -p.z > -1200 && -p.z < 1000 && wheel <= S.y) { if (this.soft(6.5)) return this.trip.touch(); return this.playerDown('著陸太重'); }
    }
    if (S.ship) { const [lx, lz] = S.lane(p); if (p.y < 19.5 && p.x > -43 && p.x < 37 && -p.z > -124 && -p.z < 208) return this.playerDown('撞上航母'); }
    if (p.y - (j.gear > .5 ? 2.6 : 1) < this.world.height(p.x, p.z)) return this.playerDown(this.world.ocean ? '墜入海面' : '撞上地面');
    this.pull = !guide && j.vd.y < -.02 && agl - j.pullOut(Math.min(6, j.nmax || 5)) < Math.max(60, -j.vd.y * j.speed * 1.1);
  }
  soft(lim) { const j = this.player; return -j.vd.y * j.speed * j.scale < lim && Math.abs(j.r.y) < .3 && j.speed < 215; }
  lowAmmo() { const j = this.player, L = []; if (this.trip.phase) return; for (const [k, n] of [['srm', 'AIM-9X'], ['lrm', 'AIM-120'], ['asm', ARM[j.arm]]]) if (j.max[k] && j.n[k] < j.max[k] && j.n[k] <= (k === 'asm' ? 0 : 1)) L.push(`${n} ${j.n[k] ? '剩 1 枚' : '用完'}`); this.low = L.join('、'); if (this.low && this.low !== this.lowTold) { this.lowTold = this.low; this.say(this.low + '，可按「返航」補彈', true); } }

  contacts() { const j = this.player, O = this.strike?.overlord, R = j.c.radar * (this.subs.radar ? .6 : 1), o = []; for (const h of this.strike ? this.jets : [...this.hostiles(), ...this.ships]) { const d = h.pos.distanceTo(j.pos); if (O ? !O.sees(h) || h.hp <= 0 : d > R * (h.isShip ? 1 : clamp(h.sig ** .5, .6, 1.1))) continue; o.push({ h, d, c: t.copy(h.pos).sub(j.pos).dot(j.f) / d }); } return o; }
  targets(dt) {
    const C = this.contacts(); this.seen = C; const cur = C.find(c => c.h === this.target && c.h.hp > 0);
    if (!cur || (!this.manual && cur.c < -.05)) { let b = null, s = -9; for (const c of C) { if (c.h.isShip && this.hostiles().length) continue; const v = c.c * 1.1 - c.d / 26000 + (c.h.kind === 'SSM' ? .15 : 0); if (v > s) { s = v; b = c.h; } } if (b !== this.target) this.pickTarget(b); this.manual = false; }
    const c = C.find(c => c.h === this.target); if (c && !this.dead && c.c > (c.d < 5000 ? .35 : .2) && c.d < (c.h.key === 'J31' && !this.strike?.overlord.up ? 19000 : 38000)) { const need = c.d < 5000 ? .55 : 1.15; this.lockT += dt; if (!this.locked && this.lockT >= need) { this.locked = true; this.audio.play('lock_solid', .45); } } else { this.lockT = Math.max(0, this.lockT - dt * 2); if (this.lockT <= 0) this.locked = false; }
  }
  pickTarget(h) { this.target = h; this.lockT = 0; this.locked = false; if (h && !this.trip.computer) this.audio.play('lock_seeking', .3); }
  cycle() { const C = this.contacts().filter(c => c.c > -.4).sort((a, b) => a.d - b.d); if (!C.length) return this.say('雷達上沒有目標'); const i = C.findIndex(c => c.h === this.target); this.pickTarget(C[(i + 1) % C.length].h); this.manual = true; }

  enemies(dt) {
    let lk = false; for (const e of this.jets) { e.pilot.update(this, dt); lk ||= e.pilot.locking; } this.beingLocked = lk && !this.playerSafe; if (this.strike) this.strike.update(dt); else this._shipRadars(dt); if (this.shipState === 'LOCK') this.beingLocked = true;
    for (const b of this.bombers) b.update(this, dt); this.bombers = this.bombers.filter(b => b.hp > 0 && !b.away); this.jets = this.jets.filter(e => e.hp > 0);
    const P = this.player; if (!this.strike) for (const s of this.ships) { const d = s.pos.length(); if (d > 9000) s.pos.addScaledVector(s.vd, s.speed * dt); s.cd -= dt; s.scd -= dt; if (d < 26000 && s.cd <= 0 && s.ssm > 0) { s.ssm--; s.cd = 16; const m = this.fire(s, 'SSM', this.sites[0], false, s.pos.clone().add(V(0, 16, 0))); m.speed = 240; m.name = '反艦飛彈'; this.say('敵艦發射反艦飛彈，擊落它', true); } const pd = P.pos.distanceTo(s.pos); if (pd < SAM_REACH && s.radar.ready && s.scd <= 0 && s.sam > 0 && !this.playerSafe && this.shotGap <= 0) { s.sam--; s.scd = 9; this.shotGap = this.gap; const m = this.fire(s, 'LRM', P, false, s.pos.clone().add(V(0, 18, 0))); m.f.copy(P.pos).sub(s.pos).normalize(); m.speed = 400; m.guide = s; } }
    this.ships = this.ships.filter(s => s.hp > 0);
    if (this.mi === 1) this.sam.cd.forEach((c, i) => { this.sam.cd[i] -= dt; if (this.sam.cd[i] > 0) return; let b = null, bd = this.sam.range; for (const x of this.bombers) { const d = x.pos.distanceTo(this.sam.at[i]); if (d < bd) { bd = d; b = x; } } if (b) { this.sam.cd[i] = rnd(4.8, 6) * this.sam.rate; const m = new Missile('LRM', this.sam.at[i], t.copy(b.pos).sub(this.sam.at[i]), b, false); m.dmg = 62; m.friend = true; m.range = this.sam.range * 1.12; m.speed = 420; this.missiles.push(m); this.audio.at('missile_launch', m.pos, 1); } });
    this.fx.update(dt); this.ciws -= dt; if (this.guns) { const S = this.missiles.filter(m => m.kind === 'SSM'); this.gunsTold -= dt; for (const m of this.guns.update(dt, S, this.bombs, [...this.bombers, ...this.jets], (n, p) => this.audio.at(n, p, .9))) { this.hurt(m, 9, 'CIWS'); this.say('近迫砲擊落反艦飛彈'); } if (this.gunsTold <= 0 && this.guns.firingAt(S)) { this.gunsTold = 12; this.say('近迫砲開火'); } }
    if (this.ciws <= 0) { if (!this.guns || this.guns.firingAt(this.bombs)) { const b = this.bombs.find(b => b.pos.distanceTo(this.base) < 1750); if (b) { this.ciws = rnd(1.25, 1.75); if (Math.random() < .7) { b.life = 0; this.world.blast(b.pos, .5); } } } }
  }
  // every ship searches, tracks and locks; its missiles fly on the ship's illuminator and lose the way 1.2 s after the lock is gone
  _shipRadars(dt) {
    let top = null; const P = this.player, was = this.shipState; for (const s of this.ships) { s.radar.update(dt, s, P, !this.playerSafe && !this.trip.ground && P.hp > 0, this.decoys, SAM_REACH, this.bayK || 0); if (!top || s.radar.k > top.radar.k) top = s; }
    this.shipState = top?.radar.state || 'SEARCH'; this.shipK = top?.radar.k || 0; if (this.shipState === 'LOCK' && was !== 'LOCK') this.audio.play('enemy_lock', .6);
    for (const m of this.missiles) if (m.guide && !m.lost) { m.dark = m.guide.hp > 0 && m.guide.radar.k >= 1 ? 0 : (m.dark || 0) + dt; if (m.dark > 1.2) m.lost = true; }
  }
  shots(dt) {
    const W = this.world, P = this.player, near = this.world.cam.position;
    for (const d of this.decoys) { d.life -= dt; d.pos.addScaledVector(d.v, dt); d.v.y -= 9.8 * dt; d.v.multiplyScalar(1 - .5 * dt); if (!d.chaff) { d.puff -= dt; if (d.puff <= 0) { d.puff = .06; W.puff(d.pos, t.set(rnd(-4, 4), rnd(-4, 4), rnd(-4, 4)), 1.4, [.85, .85, .85], .4, 1, 4.5); } W.glow(d.pos, 1.6 * Math.min(1, d.life), 3, 2.3, 1.3, 7); } else if (!d.puff) { d.puff = 1; W.puff(d.pos, t.copy(d.v).multiplyScalar(.2), 3, [.8, .82, .85], .35, 2, 12); } } this.decoys = this.decoys.filter(d => d.life > 0);
    for (const m of this.missiles) {
      const from = t2.copy(m.pos), r = m.step(dt, this.decoys), L = m.pos.distanceTo(from); const foe = !m.mine && !m.friend, nd = m.pos.distanceTo(P.pos); if (r === 'miss' && (m.target === P || nd < 300)) this.audio.at('missile_pass', m.pos, .8); if (foe && m.target === P && (m.decoy || m.lost || r === 'miss')) this.evaded(m); if (nd < 90 && !m.passed && !m.mine && r !== 'hit') { m.passed = true; this.shake.kick(.4 * (1 - nd / 130)); this.audio.play('missile_pass', .8); }
      if (m.age < m.tm) { const T = 9 + (W.q.puffs < 1500 ? 9 : 0); m.trail = (m.trail || 0) + L; if (m.kind !== 'SSM' && m.pos.distanceTo(near) < 16000) while (m.trail > T) { m.trail -= T; W.puff(t.copy(m.pos).addScaledVector(m.f, -m.trail - 2), t2.set(rnd(-2, 2), rnd(-1, 2), rnd(-2, 2)), m.age < m.tb ? 5.5 : 3.6, [.9, .9, .92], .5, 1.3, 5.5); } W.glow(t.copy(m.pos).addScaledVector(m.f, -2), .9, 3.2, 2, 1, 3); }
      if (m.pos.y < 34 && (m.kind === 'ASM' || m.kind === 'SSM') && m.pos.distanceTo(near) < 6000) this.fx.spray(m.pos, L, m);
      if (r === 'hit') { const T = m.target, naval = T.isShip && (T.own || (T.radar && NAVAL[m.kind])); this.strike?.hit(T, m); if (naval) { this.fx.hit(T, m); if (!this.strike && T.hp > m.dmg) this.say(`命中${T.name}，剩 ${Math.round((T.hp - m.dmg) / T.maxHp * 100)}%`); } else W.blast(m.pos, T.isShip ? 2 : .7); if (!naval) this.audio.at(m.pos.distanceTo(P.pos) < 2500 ? 'blast_near_0' : 'blast_far_0', m.pos, 1); if (T === P) { if (!this.playerSafe) this.hurt(P, m.kind === 'SRM' ? 34 : 42, m.kind); } else this.hurt(T, m.dmg, m.kind, m.mine); if (T.k === 'command' && T.hp > 0) this.say(`${T.name}被擊中`, true); m.dead = 1; } else if (r === 'shot') { W.blast(m.pos, .8); m.dead = 1; } else if (r) m.dead = 1; else if (m.pos.y < W.height(m.pos.x, m.pos.z)) { W.blast(m.pos, .6, true); m.dead = 1; }
    } this.missiles = this.missiles.filter(m => !m.dead); this.incoming = this.missiles.filter(m => !m.mine && !m.friend && m.target === P && !m.lost && !m.decoy);
    if (this.passT <= 0) for (const x of [...this.jets, ...(this.strike ? this.strike.wings.filter(w => w.airborne && this.strike.engaged).map(w => w.jet) : [])]) { const d = x.pos.distanceTo(P.pos); if (d < 90 && V().copy(x.vd).multiplyScalar(x.speed).sub(t.copy(P.vd).multiplyScalar(P.speed)).length() > 160) { this.passT = 1.2; this.shake.kick(.5 * (1 - d / 140)); this.audio.play('missile_pass', 1, .8); break; } }
    // how urgent the warning is: 0 nothing, .2 to .4 radar lock, up to 1 with a missile close by
    const nearest = this.incoming.reduce((a, m) => Math.min(a, m.pos.distanceTo(P.pos)), 1e9); this.danger = this.dead || this.playerSafe ? 0 : nearest < 1e9 ? clamp(1.05 - nearest / 14000, .5, 1) : this.beingLocked ? .3 : 0;
    const hs = this.hostiles().concat(this.ships); for (const b of this.bullets) { const a = t2.copy(b.p); b.p.addScaledVector(b.v, dt); b.life -= dt; const seg = t.copy(b.p).sub(a), L = seg.length(); seg.divideScalar(L); const test = (x, R) => { const u = clamp(V().copy(x.pos).sub(a).dot(seg), 0, L); return V().copy(a).addScaledVector(seg, u).distanceTo(x.pos) < R; };
      if (b.mine) { for (const h of hs) if (h.hp > 0 && test(h, h.isShip ? 45 : h.big ? 21 : h.kind ? 9 : 11)) { this.hurt(h, h.isShip ? 12 : 18, 'GUN', true); W.puff(b.p, ZERO, .25, [1.6, 1.1, .6], 1, 1.5, 3, 1.5, 0); b.life = 0; break; } } else if (b.at) { if (b.at.hp > 0 && test(b.at, 11)) { this.hurt(b.at, 5, 'GUN'); b.life = 0; } } else if (!this.playerSafe && P.hp > 0 && test(P, 7)) { this.hurt(P, 4, 'GUN'); b.life = 0; }
      if (b.p.y < W.height(b.p.x, b.p.z)) b.life = 0; W.glow(b.p, .16, b.mine ? 2.6 : 2.6, b.mine ? 1.7 : .9, .5, 1.5, V().copy(b.p).addScaledVector(b.v, -.013)); } this.bullets = this.bullets.filter(b => b.life > 0);
    for (const b of this.bombs) { b.life -= dt; const T = b.T.pos, dx = T.x - b.pos.x, dz = T.z - b.pos.z, h = Math.hypot(dx, dz) || 1, s = Math.max(120, Math.hypot(b.v.x, b.v.z)), fall = Math.max(1, (b.pos.y - T.y) / Math.max(60, -b.v.y + 200)); b.v.x += (dx / h * Math.min(s, h / fall * 1.2) - b.v.x) * Math.min(1, .6 * dt); b.v.z += (dz / h * Math.min(s, h / fall * 1.2) - b.v.z) * Math.min(1, .6 * dt); b.v.y -= 40 * dt; b.pos.addScaledVector(b.v, dt); b.q.setFromUnitVectors(t.set(0, 0, -1), t2.copy(b.v).normalize());
      if (b.life > 0 && b.pos.y <= T.y + 6) { b.life = 0; W.blast(b.pos, 2.2, true); this.audio.at('blast_far_0', b.pos, 1.3); if (h < b.T.r + 90 && b.T.hp > 0) { b.T.hp = Math.max(0, b.T.hp - b.dmg); this.say(`${b.T.name}被炸中`, true); } } } this.bombs = this.bombs.filter(b => b.life > 0);
    for (const s of this.sites) { const f = s.hp / s.maxHp; if (f < .7 && Math.random() < dt * (f < .35 ? 5 : 2.5)) W.puff(t.copy(s.pos).add(t2.set(rnd(-12, 12), 4, rnd(-12, 12))), t2.set(rnd(-3, 3) + 5, rnd(9, 16), rnd(-3, 3)), 7, [.09, .09, .09], .7, 6, 34, .5, .1); }
  }
  waves(dt) {
    if (this.over || this.strike) return; if (this.sites[0] && this.sites[0].hp <= 0) { this.world.blast(this.sites[0].pos, 4, true); return this.end(false, `${this.sites[0].name}被摧毀`); }
    const clear = this.mi === 0 ? !this.jets.length : !this.bombers.length && !this.bombs.length && !this.ships.length && !this.sinking.some(s => s.sink < 5) && !this.missiles.some(m => m.kind === 'SSM'); if (!clear) { this.rest = 0; return; }
    if (this.jets.length) { for (const e of this.jets) { this.crafts.get(e)?.dispose(); this.crafts.delete(e); } this.jets = []; }
    if (this.wave >= 3) return this.end(true, '任務完成'); if (!this.rest) { this.rest = 9; this.player.hp = Math.min(this.player.maxHp, this.player.hp + 40); this.upgrade = UPS[this.mi ? 'base' : 'air']; this.say(`第 ${this.wave} 波清空，選一項升級`); this.onUpgrade?.(this.upgrade); }
    if (this.upgrade || (this.mi === 0 && this.trip.phase)) return; if ((this.rest -= dt) <= 0) this.nextWave();
  }
  choose(i) { this.upgrade?.[i][2](this); this.upgrade = null; }

  // ------------------------------------------------------------------ put everything where it is now
  draw(dt) {
    const W = this.world, j = this.player, wing = this.strike ? this.strike.wings.filter(w => w.shown).map(w => w.jet) : [], own = this.strike ? this.strike.raid.escorts.filter(s => s.hp > 0) : [], live = new Set([...this.jets, ...wing, ...own, ...(this.film?.jets || []), ...this.bombers, ...this.ships, ...this.sinking]); for (const x of live) { let c = this.crafts.get(x); if (c === undefined) { this.crafts.set(x, null); const M = this.crafts; (x.len ? W.ship(x) : W.aircraft(x.key, (!!x.wing || !!RED[x.key]) && W.q.puffs >= 1500 || (!!x.big && !x.isShip), false, x.wing?.task)).then(c => { if (x.wing || RED[x.key]) c.nearD = x.wing ? 130 : 260; if (M === this.crafts && live.has(x) && (x.hp > 0 || x.isShip)) M.set(x, c); else c.dispose(); }); } else if (c) { c.update(x.pos, x.q, { burn: x.burn || 0, gear: x.gear || 0 }); if (x.wing && c.has) c.setStores({ SRM: x.n.srm, LRM: x.n.lrm, ASM: x.n.asm }); } if (x.big && !x.isShip === false) continue; if (x.ab) W.glow(t.copy(x.pos).addScaledVector(x.f, -8), .6, 2, 1.1, .7, 1.6); }
    for (const s of this.friends) s.craft.update(s.pos, s.q);
    for (const [x, c] of this.crafts) if (!live.has(x)) { c?.dispose(); this.crafts.delete(x); }
    for (const w of this.wrecks) { w.t -= dt; w.v.y -= 30 * dt; w.pos.addScaledVector(w.v, dt); w.q.multiply(new THREE.Quaternion().setFromAxisAngle(t.set(.3, .1, 1).normalize(), w.s * dt)); w.c?.update(w.pos, w.q); if (Math.random() < dt * 28) W.puff(w.pos, t.set(rnd(-4, 4), 4, rnd(-4, 4)), 3.5, [1, .5, .2], .8, 3, 15, .8); if (w.pos.y < W.height(w.pos.x, w.pos.z)) { W.blast(w.pos, 1.3, true); w.t = 0; } if (w.t <= 0) w.c?.dispose(); } this.wrecks = this.wrecks.filter(w => w.t > 0);
    for (const s of this.sinking) { s.sink += dt; const u = Math.min(1, s.sink / 48), e = u * u * (3 - 2 * u); s.speed *= Math.exp(-dt / 6); s.pos.addScaledVector(s.vd, s.speed * dt); s.pos.y = -3 * Math.min(1, s.sink / 12) - 58 * Math.max(1, s.k || 1) * Math.max(0, u - .22) ** 1.5; s.q.copy(s.q0).multiply(new THREE.Quaternion().setFromEuler(new THREE.Euler(s.stern * e, 0, s.list * Math.min(1, e * 1.6), 'XYZ'))); if (Math.random() < dt * 16) W.puff(this.fx.local(s, pick([-9, 9]), 0, rnd(-70, 60), t).setY(.6), t2.set(rnd(-2, 2), rnd(2, 9), rnd(-2, 2)), 3, [.86, .91, .94], .55, 3, 13, 0, 1); } this.sinking = this.sinking.filter(s => s.sink < 48); this.fx?.draw(dt); this.guns?.draw(dt); this.strike?.draw(dt);
    const mk = new Set([...this.missiles, ...this.bombs, ...(this.strike?.sams || []), ...(this.film?.flight || [])]); for (const m of mk) { let o = this.marks.get(m); if (!o) { o = missileMesh(m.mesh || m.kind || 'BOMB', true); W.scene.add(o); this.marks.set(m, o); } o.position.copy(m.pos); o.quaternion.copy(m.q); if (o.userData.wing) o.userData.wing.visible = m.age > .5; } for (const [m, o] of this.marks) if (!mk.has(m)) { W.scene.remove(o); this.marks.delete(m); }
    if (this.strike) this.strike.wakes(W.uni.uWake.value); else if (this.mi === 2) { const u = W.uni.uWake.value; this.ships.slice(0, 3).forEach((s, i) => u[i].set(s.pos.x, s.pos.z, Math.atan2(s.vd.x, -s.vd.z), 150)); for (let i = this.ships.length; i < 3; i++) u[i].w = 0; u[3].set(0, -42, 0, 320); }
    this.craft.g.visible = !this.dead && !this.film?.hidesPlayer; if (!this.dead) { this.craft.update(j.pos, j.q, { gear: j.gear, burn: j.burn, thr: j.thr, surf: surfaces(j, dt, this.trip.ground), inside: this.inside, eye: this.pit?.eye }); const T = this.trip, load = T.phase === 'REARM', n = load ? T.had : { SRM: j.n.srm, LRM: j.n.lrm, ASM: j.n.asm }; this.craft.setStores(n, load ? T.fresh : null);
      this.bayT = Math.max(0, (this.bayT || 0) - dt); this.bayK = clamp((this.bayK || 0) + (this.bayT > 0 || (load && T.t < T.total - 2.6) ? dt / .38 : -dt / .54), 0, 1); this.craft.setBay(this.bayK, n, load ? T.fresh : null); } this.pit?.update(this, !!this.inside && !this.dead, dt);
    this.people(dt); if (!this.film) this.effects(dt);
    if (this.firing) { const g = STATIONS[j.key].gun, p = t.set(g[0], g[1], -g[2] - 1).applyQuaternion(j.q).add(j.pos); W.glow(p, .5 + Math.random() * .4, 3, 2, .9); }
    if (this.trip.phase) { const c = W.cam.position, s = this.site; if (c.distanceTo(this.base) < 9000) for (const l of this.lamps) W.glow(l.p, .22, l.c[0] * 1.3, l.c[1] * 1.3, l.c[2] * 1.3, 1.1);
    }
    const T = this.trip, S = this.site, wire = T.phase === 'ROLL', tip = this.craft && !this.dead && S.ship ? this.craft.setHook(T.phase ? T.hook : 0, wire ? Math.asin(1.9 / 2.6) : 9) : null;
    if (tip && wire && T.hook > .02) { const e = tip.applyQuaternion(j.q).add(j.pos), w = [-15, 15].map(x => { const q = S.at(x, S.wire); return V(q[0], S.y + .16, -q[1]); }), [, lz] = S.lane(e); if (lz > S.wire) { e.y = Math.max(e.y, S.y + .16); this.bar(1, w[0], e, .035, 0x202225); this.bar(2, w[1], e, .035, 0x202225); if (T.v > 8) W.glow(e, .16, 3, 1.9, .8); } }
    for (let i = 0; i < 3; i++) if (this.bars?.[i]) { this.bars[i].visible = this.bars[i].userData.t === this.time; }
  }
  // vapour from the wingtips of the nearest hard-turning aircraft, and the air rushing past the camera
  effects(dt) {
    const j = this.player, c = this.world.cam.position, L = []; for (const x of [...(this.dead ? [] : [j]), ...this.jets, ...(this.strike ? this.strike.wings.filter(w => w.shown).map(w => w.jet) : [])]) { if (!x.c || (x !== j && (x.gf < 4 || x.pos.distanceTo(c) > 2600))) continue; const tip = this.tips[x.key]; if (tip) L.push([x, tip]); else if (tip === undefined) { this.tips[x.key] = null; A.farModel(x.key).then(m => { const g = m.geo || m[0]?.geo; if (g) this.tips[x.key] = wingtip(x.key, g); }).catch(() => {}); } }
    if (L.length > 6) L.sort((a, b) => (b[0] === j) - (a[0] === j) || a[0].pos.distanceTo(c) - b[0].pos.distanceTo(c)); this.vapour.draw(L, dt); this.air.draw(j, !this.dead && !this.trip.ground && this.view !== 'orbit' && !this.looking, dt);
  }
  // everybody working round the aircraft on the ground
  people(dt) {
    const C = this.crew, T = this.trip, S = this.site; if (!C) return; C.begin(); const y = S.y, spot = { x: S.spot?.[0], n: S.spot?.[1], y, chi: S.spotChi }, cat = { x: S.launch?.[0], n: S.launch?.[1], y, chi: S.launchChi };
    if (this.film) this.film.scene(dt, C); if (T.phase && !this.dead && !this.film?.hidesPlayer) {
      if (T.phase === 'REARM') C.rearm(spot, T.work, T.t, S.ship); else if (T.phase === 'IN' && T.track.len - T.s < 60) C.marshal(spot, T.track.len - T.s, T.t);
      if (S.ship && ['OUT', 'LINE', 'READY', 'TAKEOFF'].includes(T.phase)) C.catapult(cat, dt, T.phase, T.t, T.phase === 'OUT' || T.phase === 'LINE' ? 0 : T.s, S.run);
    } else C.jbd = 0; C.end();
  }
  bar(i, a, b, r, color) { this.bars ??= []; let m = this.bars[i]; if (!m) { m = this.bars[i] = new THREE.Mesh(new THREE.CylinderGeometry(1, 1, 1, 6).rotateX(Math.PI / 2), new THREE.MeshStandardMaterial({ color, roughness: .5 })); this.world.scene.add(m); } m.position.copy(a).add(b).multiplyScalar(.5); m.scale.set(r, r, a.distanceTo(b)); m.lookAt(b); m.visible = true; m.userData.t = this.time; }
}
