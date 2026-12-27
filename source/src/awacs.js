// Voices of the fleet strike: the opening, and the E-2D's fighter controller during the battle. Same lines and rules as the PC version's awacs.py.
import * as A from './assets.js';
import { V } from './sim.js';
import { Radio } from './radio.js';

export const WHO = { DECK: '飛行甲板', HAWK: 'Overlord', CAPT: '艦長', GHOST: '壓制編隊', HAMMER: '攻擊長機', PILOT: '制空組' };
// speaker and caption; the English is in the sound (tools/bake.py takes it from the PC version). {h} and {d}: heading and kilometres, spoken digit by digit
export const LINES = {
  f_deck: ['DECK', 'Overlord，准許起飛。'], f_air: ['HAWK', 'Overlord 就位，雷達開始搜索。'], f_new: ['HAWK', '發現新目標，稍候。'], f_group: ['HAWK', '水面艦隊：一艘航母，六艘護航艦。'], f_fleet: ['HAWK', '是山東艦，整個艦隊正朝我們駛來。'],
  f_j15: ['HAWK', '四架殲-15 衝著我方艦隊來，他們發射了！'], f_vampire: ['HAWK', '反艦飛彈來襲！四枚，貼著海面！'], f_brace: ['CAPT', '全員抓緊，準備承受撞擊！'], f_alarm: ['CAPT', '驅逐艦中彈！全員戰鬥部署，兩個編隊立即出擊！'], f_wing1: ['DECK', '三號彈射器，發射！'], f_wing2: ['DECK', '二號彈射器，發射！'],
  launch: ['CAPT', '所有戰機起飛，向長機集合。'], heading: ['HAWK', '攻擊長機，航向 {h}，敵艦隊距離 {d} 公里。'], bandits: ['HAWK', '敵機！殲-15 正從山東艦起飛，保持編隊。'], weapons: ['HAWK', '所有編隊解散，自由開火！'],
  ghost_go: ['HAWK', '壓制編隊，打掉敵艦雷達。反艦編隊先等待。'], hammer_go: ['HAWK', '敵艦雷達正在失效，反艦編隊，前進發射！'], carrier_go: ['HAWK', '山東艦起火了，所有戰機集中攻擊航母！'], sky_clear: ['HAWK', '空中已無敵機，全力攻擊敵艦。'], jam_now: ['HAWK', '咆哮者，現在開啟電戰干擾。'], jam_on: ['HAWK', '干擾生效，趁現在進攻！'],
  ship_next: ['HAWK', '下一個目標是敵艦，航向 {h}，距離 {d} 公里。'], help_wing: ['HAWK', '僚機需要支援，敵機在航向 {h}，距離 {d} 公里。'], rearm: ['HAWK', '你的飛彈用完了，返回航母補彈。'],
  on_you: ['HAWK', '敵機盯上你了！方位 {h}，距離 {d} 公里。'], break: ['HAWK', '飛彈來襲！急轉，放干擾彈！'], locked: ['HAWK', '敵艦鎖定你了，快降低高度！'],
  radar_down: ['HAWK', '命中，那艘船的雷達失效了。'], ship_down: ['HAWK', '一艘敵艦正在下沉！'], splash: ['PILOT', '擊落一架敵機，漂亮！', 'Splash one bandit! Good kill, good kill!'], lost_one: ['HAWK', '我們損失一架，提高警覺。'],
  raid: ['HAWK', '殲-15 衝向我方艦隊！制空組攔截！方位 {h}，距離 {d} 公里。'], vampire: ['HAWK', '反艦飛彈正飛向我方艦隊！'], raid_over: ['HAWK', '飛彈全數攔下，艦隊安全。'], carrier_hit: ['CAPT', '我艦中彈！損管隊立即出動！'], escort_hit: ['CAPT', '我方護航艦中彈！'], won: ['HAWK', '山東艦正在沉沒！任務完成，返航。'],
  // spoken by the browser (radio.js); the third entry is what it says. The recorded clip is the fallback where no English voice is installed.
  stealth: ['HAWK', '突然出現敵機！匿蹤機殲-31，正朝我方衝來！', 'Overlord to Vipers, pop-up group! Stealth contacts, J-31s, bearing hot!'],
  mayday: ['HAWK', '預警機遭到攻擊，請求戰機立即掩護！', 'Mayday, Mayday! Overlord is taking fire, request immediate fighter cover!'],
  magnum: ['GHOST', '反輻射飛彈發射！咆哮者攻擊敵方雷達，干擾開啟！', 'Magnum! Magnum! EA-18G engaging enemy radar emitters, jamming active!'],
  alpha: ['HAMMER', '全體齊射！魚叉與滑翔炸彈飛向敵方航母！', 'All strike elements, Vampires away! Harpoons and JSOWs inbound on enemy carrier!'],
  retask: ['HAWK', '資料鏈更新：滑翔炸彈改攻擊敵方航母。', 'Overlord datalink update: JSOW-C1 re-tasked to primary carrier target.'],
  retask2: ['HAWK', '資料鏈更新：滑翔炸彈改攻擊下一艘敵艦。', 'Overlord datalink update: JSOW-C1 re-tasked to the next ship.'],
  shack: ['HAMMER', '直接命中敵方航母甲板！敵機停止起飛！', 'Shack! Direct hit on enemy carrier flight deck! Enemy air operations suspended!'],
  sam: ['HAWK', '敵艦雷達鎖定，防空飛彈發射！立刻貼海飛行！', 'Warning, cruiser radar spike! Sam launch! Drop to the deck!'],
};
const DIGIT = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'niner'], digits = (n, k = 1) => [...String(n).padStart(k, '0')].map(c => DIGIT[c]);

// Plays one line at a time and shows its caption, also when there is no sound.
export class Voice {
  constructor(audio) { this.audio = audio; this.radio = audio.radio ??= new Radio(audio); this.now = null; this.wait = 0; }
  get busy() { return !!this.now || this.wait > 0; }
  speak(key, heading, km) {
    let [who, text, en] = LINES[key]; if (en) { this.stop(); const now = this.now = { key, who, text, en, left: 1.2 + en.length * .078 }; if (this.radio.say(en, () => { if (this.now === now) now.left = Math.min(now.left, .3); })) { now.left += 2.5; return; } const c = A.index.voice.clips[key]; if (c) { this.audio.speak([c]); now.left = c[1] + .35; } return; }
    this.radio.stop(); const parts = [key], L = A.index.voice.clips; if (heading !== undefined) { const h = Math.round(heading) % 360, d = Math.max(1, Math.round(km)); parts.push(...digits(h, 3), key === 'heading' ? 'enemy_at' : 'range', ...digits(d), 'km'); text = text.replace('{h}', String(h).padStart(3, '0')).replace('{d}', d); }
    this.audio.speak(parts.map(p => L[p])); this.now = { key, who, text, left: parts.reduce((a, p) => a + L[p][1], 0) + .35 }; this.wait = 0;
  }
  stop() { this.radio.stop(); this.audio.hush(); this.now = null; this.wait = 0; }
  update(dt) { if (this.now) { if ((this.now.left -= dt) <= 0) { this.now = null; this.wait = .45; } } else this.wait = Math.max(0, this.wait - dt); }
}

// line: urgency, seconds it stays true, seconds until it may be said again
const RULES = {
  won: [10, 20, 999], break: [9, 2, 16], vampire: [8, 8, 30], raid: [8, 10, 30], carrier_hit: [8, 6, 25], weapons: [8, 8, 999], bandits: [8, 8, 999], locked: [7, 3, 28], on_you: [7, 4, 40], escort_hit: [7, 7, 25], launch: [7, 10, 999],
  carrier_go: [6, 25, 999], hammer_go: [6, 25, 999], ghost_go: [6, 12, 999], ship_down: [6, 9, 14], raid_over: [5, 8, 30], rearm: [5, 25, 90], jam_now: [5, 6, 75], sky_clear: [4, 12, 150], radar_down: [4, 5, 22], splash: [6, 5, 9], stealth: [8, 12, 45], mayday: [9, 6, 30], magnum: [9, 6, 6], alpha: [9, 6, 6], retask: [7, 8, 15], retask2: [7, 8, 15], shack: [9, 9, 20], sam: [9, 4, 25], lost_one: [4, 7, 35], jam_on: [3, 5, 70],
  heading: [2, 6, 20], ship_next: [1, 5, 30], help_wing: [1, 5, 30],
};
const QUIET = 17;      // seconds without news until the controller says where to go next

// Watches the battle and says the one thing that matters most. The wingmen obey two of the orders: `cleared` (anti-ship flight may attack) and `focus` (everybody at the carrier).
export class Controller {
  constructor(S) { this.S = S; this.voice = new Voice(S.G.audio); this.queue = new Map(); this.last = {}; this.t = this.quiet = 0; this.focus = this.cleared = false; this.up = 0; this.was = { out: 0, splash: 0, lost: 0, sunk: 0, jam: false }; this.said = []; }
  // `at` gives the place the line points to; heading and distance are measured when it is spoken
  lost() { this.off = true; this.voice.stop(); for (const k of [...this.queue.keys()]) if (LINES[k][0] === 'HAWK') this.queue.delete(k); }      // the E-2D is gone: nobody watches the radar for us any more
  say(key, at) { if (this.off && key !== 'won' && LINES[key][0] === 'HAWK') return; if (this.t - (this.last[key] ?? -1e9) >= RULES[key][2] && !this.queue.has(key)) this.queue.set(key, [this.t, at]); }
  _speak(key, at) {
    this.last[key] = this.t; this.quiet = 0; this.said.push([Math.round(this.t), key]); if (!at) return this.voice.speak(key);
    const p = at(), o = this.S.flying ? this.S.G.player.pos : this.S.G.base, x = p.x - o.x, z = p.z - o.z; this.voice.speak(key, (Math.atan2(x, -z) * 57.296 + 360) % 360, Math.hypot(x, z) / 1000);
  }
  update(dt) {
    this.t += dt; this.voice.update(dt); this._watch(); for (const [k, [t]] of this.queue) if (this.t - t > RULES[k][1]) this.queue.delete(k);
    if (this.queue.size) {
      const [k, [, at]] = [...this.queue].reduce((a, b) => RULES[b[0]][0] > RULES[a[0]][0] ? b : a), u = RULES[k][0], now = this.voice.now;
      if (now ? u >= 8 && RULES[now.key][0] <= 4 : this.voice.wait <= 0 || u >= 9) { this.queue.delete(k); this._speak(k, at); }
    } else if (!this.voice.busy && (this.quiet += dt) > QUIET) { this.quiet = QUIET - 5; this._picture(); }
  }
  _watch() {
    const S = this.S, G = S.G, P = G.player, w = this.was, [up, all] = S.radars(), out = S.ships.filter(s => s.out && s.c.radar).length, cv = S.ships[0], jam = S.sources().length > 0;
    if (out > w.out) this.say('radar_down'); w.out = out; const down = S.splashes + S.flightKills; if (down > w.splash) this.say('splash'); w.splash = down; if (S.lost > w.lost) this.say('lost_one'); w.lost = S.lost; if (S.sunk > w.sunk && cv.hp > 0) this.say('ship_down'); w.sunk = S.sunk;
    if (cv.hp <= 0) { for (const k of [...this.queue.keys()]) if (k !== 'won') this.queue.delete(k); return this.say('won'); }
    if (jam && !w.jam && S.engaged) this.say('jam_on'); w.jam = jam; if (!S.engaged) return;
    if (!this.cleared && (up <= all >> 1 || out >= 2)) { this.cleared = true; this.say('hammer_go'); } if (!this.focus && cv.hp < cv.maxHp * .55) { this.focus = true; this.say('carrier_go'); }
    this.up = Math.max(this.up, G.jets.filter(e => e.deck === undefined).length); if (this.up && !G.jets.length) this.say('sky_clear'); if (!S.flying) return;
    if (G.incoming?.some(m => m.pos.distanceTo(P.pos) < 14000)) this.say('break'); if (G.shipState === 'LOCK') this.say('locked');
    const e = G.jets.find(e => e.deck === undefined && e.pilot.foe === P && e.pos.distanceTo(P.pos) < 16000); if (e) this.say('on_you', () => e.pos);
    if (P.n.lrm + P.n.srm + P.n.asm <= 0 && !G.trip.phase) this.say('rearm'); if (G.key === 'EA18G' && S.jammer.ready && !jam && P.pos.distanceTo(S.guide) < 58000) this.say('jam_now');
  }
  _picture() {
    const S = this.S, G = S.G, P = G.player; if (!S.flying || G.trip.phase) return; if (!S.engaged) return this.say('heading', () => S.guide); const F = G.jets.filter(e => e.deck === undefined).sort((a, b) => a.pos.distanceTo(P.pos) - b.pos.distanceTo(P.pos));
    if (F.length && P.n.lrm + P.n.srm > 0 && (P.n.asm <= 0 || Math.random() < .4)) this.say('help_wing', () => F[0].pos); else if (P.n.asm > 0 && S.alive.length) { const s = S.shipT || S.ships[0]; this.say('ship_next', () => s.pos); }
  }
}
