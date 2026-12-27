// The E-2D "Overlord": a real aircraft that can be shot down, the datalink it feeds, and the four orders a pilot gives through it.
import { V, Body, clamp, rnd } from './sim.js';

const SPEED = 150, R = 4000, SCREEN = 30000;
export const ORDERS = { 1: ['制空清場', 'SWEEP'], 2: ['電戰壓制', 'SEAD'], 3: ['飽和反艦', 'ALPHA'], 4: ['護衛預警機', 'DEFEND'] };

export class Overlord extends Body {
  constructor(S) { super('E2D'); this.S = S; this.H = S.hawkeye; this.name = 'E-2D'; this.speed = SPEED; this.hp = this.maxHp = 150; this.sig = 1.3; this.awacs = true; this.cm = 14; this.gap = 0; this.a = 0; this.cmd = null; this.alpha = null; this.guards = new Set(); this.step(0); this.hot = 0; }
  get up() { return this.hp > 0; }
  step(dt) { this.a += dt * SPEED / R; this.pos.set(Math.sin(this.a) * R, 0, -Math.cos(this.a) * R).add(this.H.mid); const c = this.a + Math.PI / 2; this.vd.set(Math.sin(c), 0, -Math.cos(c)); this.f.copy(this.vd); }
  // enemy fighters that are after it, nearest first
  hunters() { return this.S.G.jets.filter(e => e.hp > 0 && e.deck === undefined && e.pilot.foe === this).sort((a, b) => a.pos.distanceTo(this.pos) - b.pos.distanceTo(this.pos)); }
  update(dt) {
    const S = this.S, G = S.G; if (!this.up) { if (!this.gone) { this.gone = true; S.awacs.lost(); this.guards.clear(); if (this.cmd === 'DEFEND') this.cmd = null; G.say('E-2D 被擊落，資料鏈中斷，只剩自己的雷達', true); S.radio('E-2D：失去聯絡'); } return; }
    this.step(dt); this.gap -= dt; const m = G.missiles.find(m => m.target === this && !m.lost && !m.decoy && m.pos.distanceTo(this.pos) < 6500), H = this.hunters(), near = H[0] && H[0].pos.distanceTo(this.pos);
    if (m && this.gap <= 0 && this.cm > 0) { this.cm--; this.gap = .8; G.decoy(this, m.kind !== 'SRM'); } if (m || near < 14000) S.awacs.say('mayday');
    const pop = G.jets.find(e => e.key === 'J31' && e.hp > 0 && e.deck === undefined && !e.called && Math.min(e.pos.distanceTo(this.pos), S.flying ? e.pos.distanceTo(G.player.pos) : 1e9) < 38000); if (pop) { pop.called = true; S.awacs.say('stealth'); }
    if (this.cmd === 'DEFEND') { for (const w of this.guards) if (!w.airborne || w.state === 'RTB') this.guards.delete(w); this.hot = H.length ? 25 : this.hot - dt; if (this.hot <= 0 || !this.guards.size) { this.cmd = null; this.guards.clear(); S.radio('E-2D：威脅解除，護衛隊歸隊'); } }
    if (this.alpha) this.volley();
  }

  // ---- orders 1 to 4
  order(n) {
    const S = this.S, G = S.G, [name, k] = ORDERS[n], live = S.wings.filter(w => w.airborne && w.state !== 'RTB'); if (G.film || G.over) return; if (!this.up) return G.say('E-2D 已失聯，無法下達指令', true); G.audio.radio?.beep(1180, 0, .05); G.audio.radio?.beep(1480, .06, .05);
    if (S.phase === 'INBOUND') return G.say('還沒接近敵艦隊，先帶隊前進');
    if (k === 'SWEEP') { const L = live.filter(w => w.task === 'AIR'); if (!L.length) return G.say('目前沒有制空隊友在空中'); this.set(k); S.radio(`制空清場：${L.length} 架優先接戰敵機`); }
    else if (k === 'SEAD') { const L = live.filter(w => w.jam); if (!L.length) return G.say('目前沒有 EA-18G 在空中'); this.set(k); (L.find(w => w.jam.ready) || L[0]).jamNow(S); S.radio(`電戰壓制：${L.length} 架 EA-18G 攻擊雷達`); S.awacs.say('magnum'); }
    else if (k === 'ALPHA') { const L = this.loaded(); if (!L.length) return G.say('沒有隊友還帶著反艦武器'); this.set(k); this.alpha = { t: S.clock, go: false }; S.awacs.cleared = true; S.radio(`飽和反艦：${L.length} 架進入發射位置`); }
    else {
      const d = w => w.jet.pos.distanceTo(this.pos), L = live.filter(w => w.jet.n.lrm + w.jet.n.srm > 0 && w.kind !== 'EA18G').sort((a, b) => (b.task === 'AIR') * 30000 - (a.task === 'AIR') * 30000 + d(a) - d(b)).slice(0, 3); if (!L.length) return G.say('沒有隊友能回防'); this.set(k); this.guards = new Set(L); this.hot = 40; S.radio(`護衛預警機：${L.map(w => w.name.replace(' 號', '')).join('、')}`);
    }
    G.say(`指令 ${n}：${name}`);
  }
  set(k) { const S = this.S; if (!S.engaged) S.engage(); this.cmd = k; this.alpha = null; this.guards.clear(); S.order = 'ATTACK'; }
  loaded() { return this.S.wings.filter(w => w.airborne && w.task === 'SEA' && w.jet.n.asm > 0 && w.state !== 'RTB'); }
  // everybody waits in range for the others, then all fire together
  volley() {
    const S = this.S, L = this.loaded(), a = this.alpha, n = L.filter(w => w.set).length; if (!L.length) { this.alpha = null; if (this.cmd === 'ALPHA') this.cmd = null; return; }
    if (!a.go && n && (n === L.length || S.clock - (a.first ??= S.clock) > 28)) { a.go = true; for (const w of L) w.gap = rnd(0, .5); S.awacs.say('alpha'); S.G.say('反艦武器齊射', false); }
  }
  // the enemy a guard goes for; without one it circles near the E-2D
  guard(w) { let b = null, n = SCREEN; for (const e of this.S.G.jets) { if (e.hp <= 0 || e.deck !== undefined) continue; const d = e.pos.distanceTo(this.pos) - (e.pilot.foe === this ? 25000 : 0); if (d < n) { n = d; b = e; } } return b; }
  post(w) { const i = [...this.guards].indexOf(w), a = this.a * .6 + i * 2.1; return V(Math.sin(a) * 5200, -400, -Math.cos(a) * 5200).add(this.pos); }

  // ---- datalink: is this aircraft or ship on our screens?
  range(e) { const j = this.S.G.player, r = j.c.radar * (this.S.G.subs.radar ? .6 : 1); return e.isShip ? r : r * clamp(Math.sqrt(e.sig), .6, 1.1) * (e.key === 'J31' ? .5 : 1); }
  sees(e) { return this.up || e.pos.distanceTo(this.S.G.player.pos) < this.range(e) || (e.isShip && e.radar?.state === 'LOCK'); }
}
