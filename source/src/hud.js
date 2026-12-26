// Head-up display: one 2-D canvas over the scene.
import { WHO } from './awacs.js';
import { V, clamp, ARM, asmRange } from './sim.js';
const B = '#7ec8ff';
const G = '#8dffb9', A = '#ffc65c', R = '#ff6257', DIM = 'rgba(170,255,205,.82)';
const p = V(), F = 'B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif';
export class Hud {
  constructor(c) { this.c = c; this.x = c.getContext('2d'); }
  resize(w, h, safe) { this.w = w; this.h = h; this.safe = safe; const d = Math.min(2, devicePixelRatio || 1); this.c.width = w * d; this.c.height = h * d; this.x.setTransform(d, 0, 0, d, 0, 0); }
  clear() { this.x.clearRect(0, 0, this.w, this.h); }
  spot(v, cam) { p.copy(v).project(cam); return { x: (p.x * .5 + .5) * this.w, y: (.5 - p.y * .5) * this.h, back: p.z > 1 }; }
  text(s, x, y, size = 13, col = G, al = 'center', w = 700) { const c = this.x; c.font = `${w} ${size}px ${F}`; c.textAlign = al; c.textBaseline = 'middle'; const lw = c.lineWidth, ss = c.strokeStyle; c.lineJoin = 'round'; c.lineWidth = 2.4; c.strokeStyle = 'rgba(4,12,18,.45)'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); c.lineWidth = lw; c.strokeStyle = ss; }
  line(...q) { const c = this.x; c.beginPath(); for (let i = 0; i < q.length; i += 2) i ? c.lineTo(q[i], q[i + 1]) : c.moveTo(q[i], q[i + 1]); c.stroke(); }
  draw(g, cam) { this.my = this.w < 780 && (g.sites.length > 1 || g.strike) ? 104 + this.safe.t : Math.max(this.h * .165, 58 + this.safe.t);
    this.clear(); if (g.film) return g.film.draw(this); const c = this.x, { w, h, safe: s } = this, j = g.player, cx = w / 2; c.lineWidth = 1.6; c.strokeStyle = G; if (g.dead) { this._msg(g, cx); this._voice(g, s); return; }
    const film = g.trip.computer;
    if (!film) {
      const f = this.spot(V().copy(j.pos).addScaledVector(j.f, 4000), cam), v = this.spot(V().copy(j.pos).addScaledVector(j.vd, 4000), cam);
      if (!v.back) { c.beginPath(); c.arc(v.x, v.y, 6, 0, 7); c.stroke(); this.line(v.x - 14, v.y, v.x - 6, v.y); this.line(v.x + 6, v.y, v.x + 14, v.y); this.line(v.x, v.y - 6, v.x, v.y - 11); }
      if (!f.back) { c.strokeStyle = DIM; this.line(f.x - 7, f.y, f.x + 7, f.y); this.line(f.x, f.y - 7, f.x, f.y + 7); }
      const lv = V(j.f.x, 0, j.f.z).normalize(), rt = V(-lv.z, 0, lv.x); c.strokeStyle = DIM; c.save(); c.beginPath(); c.rect(cx - 130, h * .16, 260, h * (g.inside ? .42 : .62)); c.clip();
      for (const a of [-60, -40, -20, 0, 20, 40, 60]) { const e = a / 57.3, m = V().copy(j.pos).addScaledVector(lv, 4000 * Math.cos(e)); m.y += 4000 * Math.sin(e); const k = a ? 420 : 900, l = this.spot(V().copy(m).addScaledVector(rt, -k), cam), r = this.spot(V().copy(m).addScaledVector(rt, k), cam); if (l.back || r.back) continue; const gx = (r.x - l.x) * .3, gy = (r.y - l.y) * .3; c.setLineDash(a < 0 ? [5, 4] : []); this.line(l.x, l.y, l.x + gx, l.y + gy); this.line(r.x, r.y, r.x - gx, r.y - gy); if (a) this.text(Math.abs(a), l.x - 10, l.y, 10, DIM); } c.setLineDash([]); c.restore(); c.strokeStyle = G;
    }
    // speed and height beside the centre
    const sx = cx - (film ? 70 : Math.min(170, w * .2)), ax = cx + (film ? 70 : Math.min(170, w * .2)), y = film ? h - s.b - 34 : h * .47, kt = Math.round(j.speed), alt = Math.max(0, Math.round(j.pos.y - (g.trip.phase ? g.site.y + 3 : 0)));
    c.lineWidth = 1.2; c.strokeStyle = DIM; c.fillStyle = 'rgba(10,18,20,.28)'; for (const [X, W] of [[sx, 54], [ax, 70]]) { c.fillRect(X - W / 2, y - 13, W, 25); c.strokeRect(X - W / 2, y - 13, W, 25); } c.lineWidth = 1.6; c.strokeStyle = G;
    // energy caret: up while the aircraft gains speed or height, down while a hard turn bleeds it away
    if (!film && !g.trip.ground) { const e = clamp((j.ps || 0) / 150, -1, 1) * 26, X = sx + 36, col = e < -7 ? A : G; c.strokeStyle = DIM; this.line(X - 4, y, X + 4, y); if (Math.abs(e) > 1.5) { c.strokeStyle = c.fillStyle = col; c.lineWidth = 2.5; this.line(X, y, X, y - e); c.beginPath(); c.moveTo(X, y - e - Math.sign(e) * 7); c.lineTo(X - 5, y - e); c.lineTo(X + 5, y - e); c.fill(); c.lineWidth = 1.6; } c.strokeStyle = G; }
    this.text(kt, sx, y, 18, j.lim === 'STALL' ? R : G, 'center', 700); this.text('節', sx, y + 21, 10, DIM); this.text(alt.toLocaleString(), ax, y, 18, g.pull ? R : G, 'center', 700); this.text(g.trip.phase ? '公尺（離跑道）'.replace('跑道', g.site.ship ? '甲板' : '跑道') : '公尺', ax, y + 21, 10, DIM);
    if (!film) { if (j.lim === 'STALL') { if (Math.floor(g.time * 5) % 2) this.text('失速，放鬆搖桿並加速', cx, h * .62, 17, R, 'center', 700); } else if (j.lim) this.text(j.lim === 'G' ? 'G 力上限' : '攻角上限', sx, y + 52, 10, A); if (g.auto) this.text('自動拉起', cx, h * .62, 14, A, 'center', 700); this.text(`${j.gf.toFixed(1)} G`, sx, y + 37, 11, j.gf > 7 ? A : DIM); const hd = (Math.round(Math.atan2(j.vd.x, -j.vd.z) * 57.3) + 360) % 360; this.text(String(hd).padStart(3, '0') + '°', ax, y + 37, 11, DIM); }
    this._radar(g, s); if (g.trip.phase === 'GUIDE') this._gates(g, cam, cx);
    if (!film) {
      for (const k of g.seen || []) if (k.h !== g.target && k.d < 40000) { const q = this.spot(k.h.pos, cam); if (!q.back) { c.strokeStyle = k.h.kind ? R : A; c.globalAlpha = .75; c.beginPath(); c.moveTo(q.x, q.y - 14); c.lineTo(q.x - 5, q.y - 21); c.lineTo(q.x + 5, q.y - 21); c.closePath(); c.stroke(); c.globalAlpha = 1; } }
      if (g.strike) this._fleet(g, cam, cx); this._target(g, cam, cx);
    }
    if (g.hitMark > 0) { c.strokeStyle = '#fff'; const q = g.aim || { x: cx, y: h * .4 }; for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) this.line(q.x + a * 7, q.y + b * 7, q.x + a * 14, q.y + b * 14); }
    if (g.pull && !g.auto && j.lim !== 'STALL') this.text('拉起', cx, h * .62, 26, R, 'center', 800);
    const inc = g.incoming || []; if (inc.length && !g.playerSafe) { const m = Math.min(...inc.map(m => m.pos.distanceTo(j.pos))); if (Math.floor(g.time * 5) % 2) this.text(`飛彈來襲 ${(m / 1000).toFixed(1)} 公里，放干擾彈並急轉`, cx, this.my + 25, 15, R, 'center', 800);
      c.fillStyle = R; for (const q of inc) { const d = V().copy(q.pos).sub(j.pos), a = Math.atan2(d.dot(j.r), d.dot(j.f)), X = cx + Math.sin(a) * h * .3, Y = h * .47 - Math.cos(a) * h * .3; c.save(); c.translate(X, Y); c.rotate(a); c.beginPath(); c.moveTo(0, -9); c.lineTo(-7, 6); c.lineTo(7, 6); c.fill(); c.restore(); } }
    else if (g.shipState === 'LOCK') this.text('敵艦雷達鎖定，貼海飛，或側飛放干擾彈', cx, this.my + 25, 14, R, 'center', 800);
    else if (g.beingLocked) this.text('被敵方雷達鎖定', cx, this.my + 25, 13, A);
    else if (g.shipState === 'TRACK') this.text(`敵艦雷達追蹤中 ${Math.round(g.shipK * 100)}%`, cx, this.my + 25, 13, A);
    this._status(g, s); this._msg(g, cx); this._voice(g, s);
    if (j.black > .02) { const q = c.createRadialGradient(cx, h / 2, h * .2 * (1 - j.black), cx, h / 2, h * (1.1 - j.black * .6)); q.addColorStop(0, `rgba(0,0,0,${Math.max(0, j.black - .5)})`); q.addColorStop(1, `rgba(0,0,0,${Math.min(1, j.black * 1.6)})`); c.fillStyle = q; c.fillRect(0, 0, w, h); }
    if (g.flash > 0) { c.fillStyle = `rgba(220,40,30,${g.flash * .5})`; c.fillRect(0, 0, w, h); }
  }
  _target(g, cam, cx) {
    const T = g.target, c = this.x, j = g.player, { w, h } = this; g.aim = null; if (!T) return; const d = T.pos.distanceTo(j.pos), q = this.spot(T.pos, cam), col = g.locked ? R : G, km = (d / 1000).toFixed(1) + ' 公里'; c.strokeStyle = col;
    if (q.back || q.x < 40 || q.x > w - 40 || q.y < 30 || q.y > h - 30) { const v = V().copy(T.pos).sub(j.pos).applyQuaternion(cam.quaternion.clone().invert()), a = Math.atan2(v.x, v.y), X = cx + Math.sin(a) * Math.min(w * .35, 270), Y = h * .47 - Math.cos(a) * h * .29; c.save(); c.translate(X, Y); c.rotate(a); c.fillStyle = col; c.beginPath(); c.moveTo(0, -11); c.lineTo(-7, 5); c.lineTo(0, 1); c.lineTo(7, 5); c.fill(); c.restore(); this.text(`${T.name || '目標'} ${km}`, X, Y + (Y > h * .5 ? -18 : 20), 11, col); return; }
    const r = 15; if (g.locked) { c.beginPath(); c.moveTo(q.x, q.y - r - 3); c.lineTo(q.x + r + 3, q.y); c.lineTo(q.x, q.y + r + 3); c.lineTo(q.x - r - 3, q.y); c.closePath(); c.stroke(); } for (const [a, b] of [[1, 1], [1, -1], [-1, 1], [-1, -1]]) { this.line(q.x + a * r, q.y + b * (r - 7), q.x + a * r, q.y + b * r, q.x + a * (r - 7), q.y + b * r); }
    const sp = g.strike?.shipT && this.spot(V().copy(g.strike.shipT.pos).setY(g.strike.shipT.c.deck + 12), cam), side = sp && !sp.back && Math.abs(sp.x - q.x) < 120 && Math.abs(sp.y - q.y) < 60; // next to the selected ship the words go to the right
    if (side) this.text(`${T.name || '目標'}　${km}`, q.x + r + 60, q.y - 6, 11, col, 'left'); else this.text(`${T.name || '目標'}　${km}`, q.x, q.y + r + 13, 11, col); const f = T.hp / T.maxHp; if (f < 1) { c.fillStyle = 'rgba(0,0,0,.4)'; c.fillRect(q.x - 16, q.y - r - 9, 32, 3); c.fillStyle = col; c.fillRect(q.x - 16, q.y - r - 9, 32 * f, 3); }
    if (!g.locked && g.lockT > 0) { c.beginPath(); c.arc(q.x, q.y, r + 8, -1.57, -1.57 + 6.28 * Math.min(1, g.lockT / (d < 5000 ? .55 : 1.15))); c.stroke(); }
    if (g.locked) this.text(T.isShip ? (!j.n.asm ? '用機砲攻擊' : d < asmRange(j) ? `${ARM[j.arm]} 可發射` : `射程 ${(asmRange(j) / 1000).toFixed(0)} 公里，再高或再近一點`) : d < 5000 ? 'AIM-9X 可發射' : d < 15000 ? 'AIM-120 可發射' : '接近中', side ? q.x + r + 60 : q.x, side ? q.y - 21 : q.y - r - 18, 11, R, side ? 'left' : 'center');
    if (d < 1700) { const L = this.spot(g.lead(T), cam); if (!L.back) { g.aim = L; c.strokeStyle = A; c.beginPath(); c.arc(L.x, L.y, 9, 0, 7); c.stroke(); c.fillStyle = A; c.fillRect(L.x - 1.5, L.y - 1.5, 3, 3); this.text('機砲', L.x, L.y - 16, 10, A); } }
  }
  _radar(g, s) {
    const c = this.x, r = Math.min(44, this.h * .115), X = s.l + 14 + r, Y = s.t + 10 + r, j = g.player, k = r / (g.strike ? 48000 : 26000), h = Math.atan2(j.f.x, -j.f.z), C = Math.cos(h), S = Math.sin(h); c.fillStyle = 'rgba(6,20,26,.42)'; c.beginPath(); c.arc(X, Y, r, 0, 7); c.fill(); c.strokeStyle = 'rgba(141,255,185,.35)'; c.lineWidth = 1; c.stroke(); c.beginPath(); c.arc(X, Y, r / 2, 0, 7); c.stroke();
    const dot = (o, col, z, sq) => { let x = o.x - j.pos.x, n = -(o.z - j.pos.z), a = (x * C - n * S) * k, b = (x * S + n * C) * k, l = Math.hypot(a, b); if (l > r - 3) { a *= (r - 3) / l; b *= (r - 3) / l; } c.fillStyle = col; if (sq) c.fillRect(X + a - z, Y - b - z, 2 * z, 2 * z); else { c.beginPath(); c.arc(X + a, Y - b, z, 0, 7); c.fill(); } };
    c.save(); c.beginPath(); c.arc(X, Y, r, 0, 7); c.clip(); for (const q of g.ships) { const st = q.radar.state; if (st === 'SEARCH') continue; const x = q.pos.x - j.pos.x, n = j.pos.z - q.pos.z, a = X + (x * C - n * S) * k, b = Y - (x * S + n * C) * k; c.strokeStyle = st === 'LOCK' ? R : A; c.lineWidth = st === 'LOCK' ? 1.8 : 1; if (!g.strike) { c.beginPath(); c.arc(a, b, 11000 * k, 0, 7); c.stroke(); } this.line(X, Y, a, b); } c.restore();
    dot(g.base, B, 3, true); if (g.strike) { for (const s of g.strike.alive) dot(s.pos, s === g.strike.shipT ? '#fff' : s.out ? DIM : R, 2.4, true); for (const w of g.strike.wings) if (w.airborne) dot(w.jet.pos, B, 1.8); } for (const q of g.seen || []) dot(q.h.pos, q.h === g.target ? '#fff' : q.h.kind ? R : A, q.h.big ? 3 : 2.2, q.h.isShip); for (const m of g.incoming || []) dot(m.pos, R, 2); c.fillStyle = G; c.beginPath(); c.moveTo(X, Y - 5); c.lineTo(X - 3.5, Y + 4); c.lineTo(X + 3.5, Y + 4); c.fill(); c.lineWidth = 1.6;
  }
  _status(g, s) {
    const c = this.x, X = s.l + 14 + 2 * Math.min(44, this.h * .115) + 12, j = g.player; let y = s.t + 18; const bar = (n, f, col) => { this.text(n, X, y, 11, '#e6f4ee', 'left'); c.fillStyle = 'rgba(6,20,26,.5)'; c.fillRect(X + 58, y - 3, 62, 6); c.fillStyle = f < .35 ? R : f < .7 ? A : col; c.fillRect(X + 58, y - 3, 62 * clamp(f, 0, 1), 6); y += 16; };
    bar('機體', j.hp / j.maxHp, G); for (const q of g.sites) bar(q.name, q.hp / q.maxHp, '#7ec8ff'); if (g.strike) return this._flights(g, X, y, s); this.text(`第 ${g.wave} / 3 波　剩 ${g.hostiles().filter(h => !h.kind).length + g.ships.length}　機 ${g.lives}`, X, y, 11, '#e6f4ee', 'left');
  }
  // fleet strike: score of both sides, then the last radio calls below the radar
  _flights(g, X, y, s) {
    const S = g.strike, c = this.x, cv = S.ships[0], f = cv.hp / cv.maxHp, [up, all] = S.radars(), W = '#e6f4ee', n = r => S.wings.filter(w => w.role === r && w.alive).length + (S.role === r && !g.dead ? 1 : 0); this.text('山東艦', X, y, 11, W, 'left'); c.fillStyle = 'rgba(6,20,26,.5)'; c.fillRect(X + 58, y - 3, 62, 6); c.fillStyle = R; c.fillRect(X + 58, y - 3, 62 * clamp(f, 0, 1), 6);
    this.text(`敵艦 ${S.alive.length}/7　雷達 ${up}/${all}　殲-15 ${g.jets.length}`, X, y + 16, 11, W, 'left'); this.text(`壓制 ${n('SEAD')}/5　反艦 ${n('SEA')}/5　隊友${!S.engaged ? '編隊中' : S.order === 'HOLD' ? '待命' : '攻擊'}`, X, y + 32, 11, B, 'left');
    if (g.trip.computer) return; let Y = s.t + 10 + 2 * Math.min(44, this.h * .115) + 18; Y = Math.max(Y, y + 52); for (const [t, q] of S.log.slice().reverse()) if (S.clock - t < 7) { this.text(q, s.l + 14, Y, 11, 'rgba(214,232,240,.9)', 'left', 400); Y += 15; }
  }
  // names and state of ships and wingmen where they are in the picture
  _fleet(g, cam, cx) {
    const S = g.strike, c = this.x, j = g.player, { w, h } = this, used = []; for (const q of S.wings) if (q.airborne) { const d = q.jet.pos.distanceTo(j.pos); if (d > 9000) continue; const p = this.spot(q.jet.pos, cam); if (p.back) continue; c.strokeStyle = B; this.line(p.x - 5, p.y - 11, p.x, p.y - 16, p.x + 5, p.y - 11); if (d < 3500) this.text(q.name, p.x, p.y - 25, 10, B); }
    for (const s of [...S.alive].sort((a, b) => (b === S.shipT) - (a === S.shipT))) {
      const d = s.pos.distanceTo(j.pos), sel = s === S.shipT; if (d > 80000 && !sel) continue; const p = this.spot(V().copy(s.pos).setY(s.c.deck + 12), cam), col = sel ? A : s.out ? DIM : R, off = p.back || p.x < 40 || p.x > w - 40 || p.y < 30 || p.y > h - 30; if (off) { if (!sel) continue; const v = V().copy(s.pos).sub(j.pos).applyQuaternion(cam.quaternion.clone().invert()), a = Math.atan2(v.x, v.y), X = cx + Math.sin(a) * Math.min(w * .3, 230), Y = h * .47 - Math.cos(a) * h * .25; c.save(); c.translate(X, Y); c.rotate(a); c.fillStyle = A; c.beginPath(); c.moveTo(0, -9); c.lineTo(-6, 5); c.lineTo(6, 5); c.fill(); c.restore(); this.text(`${s.name} ${(d / 1000).toFixed(0)} 公里`, X, Y + 18, 11, A); continue; }
      c.strokeStyle = col; c.lineWidth = sel ? 2 : 1.2; c.strokeRect(p.x - 7, p.y - 5, 14, 10); c.lineWidth = 1.6; if (!sel && (used.some(u => Math.abs(u[0] - p.x) < 62 && Math.abs(u[1] - p.y) < 34))) continue; used.push([p.x, p.y]); this.text(sel ? `${s.name}　${(d / 1000).toFixed(0)} 公里` : s.name, p.x, p.y + 16, sel ? 12 : 10, col);
      if (sel) { const lim = asmRange(j), st = !s.c.radar ? '沒有雷達' : s.out ? '雷達失效' : s.jam > .3 ? '雷達受干擾' : '雷達運作中'; this.text(st, p.x, p.y + 30, 10, s.out ? DIM : s.jam > .3 ? B : A); if (j.max.asm) this.text(!j.n.asm ? `${ARM[j.arm]} 用完，返航補彈` : d < lim ? `${ARM[j.arm]} 可發射` : `射程 ${(lim / 1000).toFixed(0)} 公里`, p.x, p.y - 15, 11, j.n.asm && d < lim ? R : A); }
    }
  }
  // what the controller says, in lines that fit between the stick and the buttons
  _voice(g, s) {
    const n = g.strike?.awacs.voice.now, c = this.x; if (!n) return; const L = s.l + 172, R = this.w - s.r - 238, room = R - L - 16, z = this.w < 760 ? 12 : 15, X = (L + R) / 2; c.font = `700 ${z}px B612, system-ui, "PingFang TC", "Noto Sans TC", "Microsoft JhengHei", sans-serif`;
    const who = WHO[n.who], a = c.measureText(who).width + 10, rows = [['', a]]; for (const p of n.text.match(/[^，。！：]+[，。！：]?/g)) { const w = c.measureText(p).width, r = rows[rows.length - 1]; if (r[1] + w > room && r[0]) rows.push([p, w]); else { r[0] += p; r[1] += w; } }
    const H = z * 1.45, W = Math.max(...rows.map(r => r[1])), y0 = this.h - s.b - (g.trip.computer ? 66 : 10) - H * rows.length; c.fillStyle = 'rgba(6,14,18,.62)'; c.fillRect(X - W / 2 - 8, y0 - 3, W + 16, H * rows.length + 6);
    rows.forEach(([t, w], i) => { const x = X - w / 2, y = y0 + H * (i + .5); if (!i) this.text(who, x, y, z, '#ffc65c', 'left', 700); this.text(t, x + (i ? 0 : a), y, z, '#eef2f4', 'left', 700); });
  }
  _msg(g, cx) { if (g.msg) this.text(g.msg.s, cx, this.my, 16, g.msg.bad ? A : '#eafff3', 'center', 700); if (g.trip.label && g.trip.computer) this.text(g.trip.label, cx, this.my + 21, 12, DIM); }
  _gates(g, cam, cx) {
    const c = this.x, { o, r } = g.trip.gates(), q = g.trip.g; for (const e of o) { if (q && e.d > q.along - 40) continue; const P = [[-1, -.62], [1, -.62], [1, .62], [-1, .62]].map(([a, b]) => this.spot(V().copy(e.p).addScaledVector(r, a * e.w).add(V(0, b * e.w, 0)), cam)); if (P.some(p => p.back)) continue; c.strokeStyle = G; c.globalAlpha = clamp(1.15 - (q.along - e.d) / 4200, .25, 1); c.beginPath(); P.forEach((p, i) => i ? c.lineTo(p.x, p.y) : c.moveTo(p.x, p.y)); c.closePath(); c.stroke(); } c.globalAlpha = 1; if (!q) return;
    if (q.along > 6500 || q.along < -300) { const S = g.site, f = [Math.sin(S.chi), Math.cos(S.chi)], t = V(S.touch[0] - f[0] * 6000, S.y + 330, -(S.touch[1] - f[1] * 6000)), a = this.spot(t, cam), j = g.player, d = t.distanceTo(j.pos); if (!a.back && a.x > 20 && a.x < this.w - 20 && a.y > 20 && a.y < this.h - 20) { c.strokeStyle = G; c.strokeRect(a.x - 12, a.y - 12, 24, 24); this.text(`進場點 ${(d / 1000).toFixed(1)} 公里`, a.x, a.y + 24, 11); } else { const v = V().copy(t).sub(j.pos), e = Math.atan2(v.dot(j.r), v.dot(j.f)); this.text(`${e > 0 ? '右轉 ▶' : '◀ 左轉'}　進場點 ${(d / 1000).toFixed(1)} 公里`, cx, this.h * .3, 13); } }
    else { const v = g.player.speed, r = g.player.c.vref; this.text(`${Math.round(q.along)} 公尺　${q.high > 12 + q.along * .012 ? '偏高' : q.high < -8 - q.along * .012 ? '偏低' : '高度正確'}　${v > r + 25 ? '太快' : v < r - 18 ? '太慢' : '速度正確'}（${r} 節）`, cx, this.h * .74, 13, Math.abs(q.high) < 12 + q.along * .012 ? G : A); }
  }
}
