// Radio calls spoken by the browser (Web Speech API). A page cannot send that voice through its own audio filters,
// so the radio sound comes from around it: microphone click, band-limited static while it speaks, a squelch tail, a brisk low voice.
const SAID = [[/J-31s/g, 'J thirty ones'], [/J-31/g, 'J thirty one'], [/JSOW-C1/g, 'jay sow C one'], [/JSOWs/g, 'jay sows'], [/EA-18G/g, 'E A eighteen G']];      // how the abbreviations are said; the caption shows them as written
const LIKE = [/\b(guy|davis|david|mark|christopher|eric|roger|steffan|daniel|alex|fred|aaron|arthur)\b/i, /male/i];
export class Radio {
  constructor(audio) { this.audio = audio; this.on = false; this.s = typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined' ? null : speechSynthesis; if (this.s) { this.find(); this.s.addEventListener?.('voiceschanged', () => this.find()); } }
  find() { const L = this.s.getVoices().filter(v => /^en/i.test(v.lang)), us = L.filter(v => /US/i.test(v.lang)), of = P => P.find(v => LIKE[0].test(v.name)) || P.find(v => LIKE[1].test(v.name) && !/female/i.test(v.name)); this.voice = of(us) || of(L) || us[0] || L[0] || null; }
  get works() { return !!this.voice; }
  unlock() { if (this.s && !this.open) { this.open = true; const u = new SpeechSynthesisUtterance(' '); u.volume = 0; this.s.speak(u); } }      // phones allow speech only after it was once started by a touch
  static() { const c = this.audio.c, n = c.sampleRate, b = c.createBuffer(1, n, n), d = b.getChannelData(0); for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * (.6 + .4 * Math.sin(i * .0021) * Math.sin(i * .00037)); return b; }
  noise(v) { const c = this.audio.c; this.buf ??= this.static(); const s = c.createBufferSource(), f = c.createBiquadFilter(), g = c.createGain(); s.buffer = this.buf; s.loop = true; f.type = 'bandpass'; f.frequency.value = 1700; f.Q.value = .8; g.gain.value = v; s.connect(f); f.connect(g); g.connect(this.audio.out); s.start(); return { s, g }; }
  beep(hz, at = 0, len = .07, v = .16) { const c = this.audio.c; if (!c || c.state !== 'running') return; const t = c.currentTime + at, o = c.createOscillator(), g = c.createGain(); o.type = 'square'; o.frequency.value = hz; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(v * .5, t + .006); g.gain.setValueAtTime(v * .5, t + len - .01); g.gain.linearRampToValueAtTime(0, t + len); o.connect(g); g.connect(this.audio.out); o.start(t); o.stop(t + len + .02); }
  // returns false when this browser cannot speak English; the recorded line is used then
  say(text, done) {
    this.stop(); if (!this.works || !this.audio.volume) return false; const c = this.audio.c, live = c?.state === 'running'; if (live) { this.beep(1320); this.beep(990, .075, .05, .1); this.bed = this.noise(.055); this.audio.until = c.currentTime + 20; }
    for (const [a, b] of SAID) text = text.replace(a, b); const u = this.u = new SpeechSynthesisUtterance(text); u.voice = this.voice; u.lang = this.voice.lang; u.rate = 1.18; u.pitch = .72; u.volume = Math.min(1, this.audio.volume); const end = () => { if (this.u !== u) return; this.u = null; this.tail(); done?.(); }; u.onend = u.onerror = end; this.s.speak(u); return true;
  }
  tail() { const c = this.audio.c, b = this.bed; this.bed = null; if (!b) return; this.audio.until = 0; const t = c.currentTime; b.g.gain.setValueAtTime(.16, t); b.g.gain.setTargetAtTime(0, t + .06, .025); b.s.stop(t + .25); this.beep(880, 0, .045, .1); }
  stop() { if (this.u) { this.u = null; this.s.cancel(); } this.tail(); }
}
