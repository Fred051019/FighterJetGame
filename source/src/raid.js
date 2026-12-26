// J-15s that attack our own ships in the fleet strike. Same rules as the PC version's red_raid.py.
import { V, Body, clamp, rnd } from './sim.js';
import { CloseInGuns } from './naval.js';

const FIRST = [6, 14], GAP = [95, 130], RAIDS = 4, FIRE = 58000, DAMAGE = 45;      // seconds, attacks, metres from our carrier
// place from the carrier (right, ahead), length, health, name
const ESCORTS = [[950, -650, 155, 260, '驅逐艦'], [-1250, 1150, 134, 200, '巡防艦']];
export const cruise = m => Object.assign(m, { top: 430, life: 240, range: 80000, dmg: DAMAGE, name: '鷹擊-83', mesh: 'ASM' });

export class OwnShip extends Body {
  constructor(key, x, n, chi, len, hp, name) { super(key); this.pos.set(x, 0, -n); this.face(V(Math.sin(chi), 0, -Math.cos(chi))); this.speed = 0; this.len = len; this.k = len / 155; this.hp = this.maxHp = hp; this.name = name; this.isShip = this.big = this.own = true; }
}

export class Raid {
  constructor(S) {
    this.S = S; const o = S.outward, chi = Math.atan2(o.x, -o.z) + 1.257; this.escorts = ESCORTS.map(([x, n, len, hp, name]) => new OwnShip('DESTROYER', x, n, chi, len, hp, name));      // the escorts show the enemy their side
    this.carrier = new OwnShip('CARRIER', 0, 0, 0, 320, 360, '我方航母'); this.carrier.beam = 19; this.carrier.deck = 17; this.guns = new CloseInGuns(S.G.world, null, this.escorts); this.guns.wear = (x, d) => S.G.hurt(x, d, 'CIWS'); this.guns.follow(); this.next = null; this.left = RAIDS; this.live = []; this.hits = 0;
  }
  dispose() { this.guns.dispose(); }
  get ships() { return [...this.escorts.filter(s => s.hp > 0), this.carrier]; }
  // the destroyer after the opening: badly hit, still afloat
  firstHit() { const s = this.escorts[0]; s.hp = Math.min(s.hp, s.maxHp * .55); if (!s.burns?.length) s.burns = [[-4, 9, 8]]; }
  start() {
    const S = this.S, G = S.G, L = G.jets.filter(e => e.deck === undefined && e.hp > e.maxHp * .5 && !e.pilot.raid).sort((a, b) => a.pos.distanceTo(G.base) - b.pos.distanceTo(G.base)).slice(0, 2); if (!L.length) return false;
    for (const e of L) { e.pilot.raid = { n: 2, gap: rnd(0, .6) }; e.maxHp = e.hp *= 1.7; } S.awacs.say('raid', () => L[0].pos); return true;
  }
  // direction for a J-15 on its way to our ships; fires when it is close enough
  way(P, dt) {
    const j = P.j, to = V().copy(this.S.G.base).sub(j.pos).setY(0), d = to.length(); to.divideScalar(d || 1); to.y = clamp((4200 - j.pos.y) / 7000, -.25, .25);
    if (d < FIRE && (P.raid.gap -= dt) <= 0 && j.f.dot(to) > .9) { this.fire(j); P.raid.gap = 1.1; if (--P.raid.n <= 0) P.raid = null; } return to;
  }
  fire(j) { const L = this.ships, m = cruise(this.S.G.fire(j, 'SSM', L[Math.random() * (L.length - .2) | 0], false)); m.speed = 330; this.live.push(m); this.S.G.audio.at('asm_launch', j.pos); this.S.awacs.say('vampire'); }
  update(dt) {
    const S = this.S, G = S.G, b = G.base; if (S.engaged && this.left > 0 && S.ships[0].hp > 0) { this.next ??= rnd(...FIRST); if ((this.next -= dt) <= 0) { if (this.start()) { this.left--; this.next = rnd(...GAP); } else this.next = 8; } }
    if (this.live.length) {
      for (const m of this.live) if (!m.dead && m.target.hp <= 0) m.target = this.carrier; this.live = this.live.filter(m => !m.dead && m.hp > 0);
      if (!this.live.length && !G.jets.some(e => e.pilot.raid)) { if (!this.hits) S.awacs.say('raid_over'); this.hits = 0; }
    }
    this.guns.follow(); for (const m of this.guns.update(dt, this.live.filter(m => m.pos.distanceTo(b) < 5000), [], G.jets.filter(e => e.pos.distanceTo(b) < 5000), (n, p) => G.audio.at(n, p, .9))) { m.hp = 0; m.dead = 1; G.world.blast(m.pos, .9); }
  }
  // called before the damage is counted
  hit(s, m) {
    const G = this.S.G, left = Math.max(0, s.hp - m.dmg) / s.maxHp; this.hits++; this.S.awacs.say(s === this.carrier ? 'carrier_hit' : 'escort_hit'); G.say(left > 0 ? `${s === this.carrier ? '' : '我方'}${s.name}中彈，剩 ${Math.round(left * 100)}%` : `我方${s.name}沉沒`, true);
    if (s === this.carrier && left <= 0) { G.world.blast(s.pos, 4, true); G.end(false, '我方航母被擊沉'); }
  }
}
