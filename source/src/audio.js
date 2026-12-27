// Web Audio: sounds are decoded after the first touch (phones forbid sound before that).
import { soundUrl } from './assets.js';
const LOOPS = ['ext_idle', 'ext_mil', 'ext_ab', 'int_mil', 'wind_low', 'gun_loop', 'warning', 'enemy_lock', 'roll'];
const ONCE = ['gun_tail', 'missile_launch', 'missile_pass', 'blast_near_0', 'blast_far_0', 'blast_kill', 'crash', 'flare_0', 'altitude_warning', 'lock_seeking', 'lock_solid', 'reload', 'gear', 'tyre', 'scramble_alarm', 'burner_light', 'asm_launch', 'jsow_release', 'ship_hit', 'ship_sink', 'ciws', 'jammer', 'hawkeye', 'klaxon', 'radio'];
export class Sound {
  constructor() { this.b = {}; this.l = {}; this.volume = 1; this.listener = null; }
  unlock() {
    if (this.c) { if (this.c.state !== 'running') this.c.resume(); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; const c = this.c = new C(); if (navigator.audioSession) try { navigator.audioSession.type = 'playback'; } catch {}
    const k = c.createDynamicsCompressor(); this.out = c.createGain(); this.out.gain.value = this.volume; this.out.connect(k); k.connect(c.destination); c.resume();
    for (const n of [...LOOPS, ...ONCE]) fetch(soundUrl(n)).then(r => r.arrayBuffer()).then(d => new Promise((y, x) => c.decodeAudioData(d, y, x))).then(b => { this.b[n] = b; if (LOOPS.includes(n)) this._loop(n, b); }).catch(e => console.warn('sound', n, e));
  }
  _loop(n, b) {      // mp3 adds silence at both ends: fold the end over the start
    const c = this.c, s = b.sampleRate, cut = Math.round(.06 * s), f = Math.round(.12 * s), L = b.length - 2 * cut - f; if (L < s * .2) { this._run(n, b); return; }
    const o = c.createBuffer(1, L, s), d = b.getChannelData(0), q = o.getChannelData(0); for (let i = 0; i < L; i++) { const w = i < f ? i / f : 1; q[i] = d[cut + i] * w + (i < f ? d[cut + L + i] * (1 - w) : 0); } this._run(n, o);
  }
  _run(n, b) { const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = b; s.loop = true; g.gain.value = 0; s.connect(g); g.connect(this.out); s.start(); this.l[n] = { s, g }; }
  // the voices are one sound with a gap between the clips: [start, length] each
  async voices(A) { if (this.vb || !this.c) return; const d = await fetch(soundUrl('voice')).then(r => r.arrayBuffer()), b = await new Promise((y, x) => this.c.decodeAudioData(d, y, x)), q = b.getChannelData(0); let i = 0; while (i < q.length && Math.abs(q[i]) < .02) i++; this.late = i / b.sampleRate - A.index.voice.onset; this.vb = b; }      // some browsers keep the silence that mp3 adds
  speak(clips) { this.hush(); if (!this.vb || this.c.state !== 'running') return; const g = this.vg = this.c.createGain(); g.gain.value = 1.25; g.connect(this.out); let t = this.c.currentTime + .03; for (const [at, len] of clips) { const s = this.c.createBufferSource(); s.buffer = this.vb; s.connect(g); s.start(t, Math.max(0, at + this.late), len + .04); t += len; } this.until = t; }
  hush() { if (!this.vg) return; const g = this.vg; this.vg = null; this.until = 0; g.gain.setTargetAtTime(0, this.c.currentTime, .03); setTimeout(() => g.disconnect(), 200); }
  set(n, v, r = 1) { const l = this.l[n]; if (!l) return; const t = this.c.currentTime; l.g.gain.setTargetAtTime(v, t, .08); l.s.playbackRate.setTargetAtTime(r, t, .12); }
  play(n, v = 1, r = 1, pan = 0) { const b = this.b[n]; if (!b || this.c.state !== 'running') return; const s = this.c.createBufferSource(), g = this.c.createGain(); s.buffer = b; s.playbackRate.value = r; g.gain.value = v; s.connect(g); if (this.c.createStereoPanner) { const p = this.c.createStereoPanner(); p.pan.value = pan; g.connect(p); p.connect(this.out); } else g.connect(this.out); s.start(); return s; }
  at(n, p, v = 1, floor = 0) { const L = this.listener; if (!L) return this.play(n, v); const dx = p.x - L.position.x, dy = p.y - L.position.y, dz = p.z - L.position.z, d = Math.hypot(dx, dy, dz), e = L.matrixWorld.elements, g = Math.max(floor, v * Math.min(1, 260 / (d + 120)) * 1.3); if (g < .015) return; const wait = Math.min(2.5, d / 1400) * 1000, pan = (dx * e[0] + dy * e[1] + dz * e[2]) / (d + 1) * .7; setTimeout(() => this.play(n, g, .94 + Math.random() * .12, pan), wait); }
  engine(thr, burn, speed = 0, pit = false) { const k = (pit ? .45 : 1) * (this.until > this.c?.currentTime ? .55 : 1); this.set('ext_idle', thr > .01 ? .28 * (1 - thr * .7) * k : 0, .9 + thr * .4); this.set('ext_mil', pit ? 0 : .5 * thr * thr * k, .75 + thr * .35); this.set('int_mil', pit ? .6 * thr : 0, .8 + thr * .3); this.set('ext_ab', .65 * burn * k, 1); this.set('wind_low', Math.min(.5, (speed / 900) ** 2 * .6) * (pit ? 1.2 : .7), .8 + speed / 1400); }
  gun(on) { if (on === this.g) return; this.g = on; this.set('gun_loop', on ? .8 : 0); if (!on) this.play('gun_tail', .6); }
  alarms(missile, lock, roll) { this.set('warning', missile ? .4 + .2 * missile : 0, 1 + .7 * Math.max(0, missile - .5) * 2); this.set('enemy_lock', lock && !missile ? .25 : 0); this.set('roll', roll, .7 + roll); }
  quiet(on) { if (!this.c) return; if (on) this.c.suspend(); else this.c.resume(); }
  silence() { this.radio?.stop(); for (const n of LOOPS) this.set(n, 0); this.g = false; }
}
