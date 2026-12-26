// The sound of the river, or of the wind and one's own steps, made here from noise,
// and the adhan over it.
export function Sound(land) {
  const village = land === 'village', LOUD = village ? 0.11 : 0.16;
  const voices = {};
  let noise, ctx, river, ear, adhan, bins, bins2, saying = null;
  function wake() {
    if (ctx) return ctx.resume();
    ctx = new (window.AudioContext || window.webkitAudioContext)();
    const n = ctx.sampleRate * 6, buffer = ctx.createBuffer(2, n, ctx.sampleRate);
    for (let c = 0; c < 2; c++) {
      const d = buffer.getChannelData(c);
      let a = 0;
      for (let i = 0; i < n; i++) { a = (a + 0.05 * (Math.random() * 2 - 1)) / 1.02; d[i] = a * 3; }
      for (let i = 0; i < 4000; i++) { const k = i / 4000; d[i] = d[i] * k + d[n - 4000 + i] * (1 - k); } // no seam in the loop
    }
    noise = buffer;
    river = ctx.createGain();
    river.gain.value = 0;
    river.connect(ctx.destination);
    for (const [type, freq, q, gain, sway, rate] of village
      ? [['lowpass', 300, 0.5, 0.7, 170, 0.06], ['bandpass', 760, 0.7, 0.34, 420, 0.11], ['highpass', 3800, 0.4, 0.16, 1200, 0.17]]
      : [['bandpass', 420, 0.6, 0.8, 160, 0.09], ['bandpass', 1500, 1.4, 0.32, 700, 0.23], ['lowpass', 190, 0.4, 0.55, 60, 0.05]]) {
      const src = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), lfo = ctx.createOscillator(), depth = ctx.createGain();
      src.buffer = buffer; src.loop = true; src.loopEnd = (n - 4000) / ctx.sampleRate;
      f.type = type; f.frequency.value = freq; f.Q.value = q; g.gain.value = gain;
      lfo.frequency.value = rate; depth.gain.value = sway;
      lfo.connect(depth).connect(f.frequency);
      src.connect(f).connect(g).connect(river);
      src.start(0, Math.random() * 3); lfo.start();
    }
    return ctx.resume();
  }
  const to = (v, s = 1.2) => river?.gain.setTargetAtTime(v, ctx.currentTime, s / 3);
  let flows = false;
  return {
    get flows() { return flows; },
    water(on) { wake(); flows = on; to(on ? LOUD : 0); },
    /** One drop, for a touch of the water. */
    drop(hard) {
      if (!flows || !ctx || village) return;
      const o = ctx.createOscillator(), g = ctx.createGain(), t = ctx.currentTime, f = 520 + Math.random() * 500;
      o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 2.1, t + 0.07);
      g.gain.setValueAtTime(hard ? 0.05 : 0.02, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.16);
      o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.2);
    },
    /** One step: the heel, then the sole; softer and longer in grass. */
    step(foot, wild) {
      if (!flows || !ctx || !noise) return;
      const t = ctx.currentTime + 0.01;
      for (const [after, freq, q, loud, last] of [[0, 150 + 30 * foot, 0.9, 1.5, 0.09], [0.035, 900 + 260 * Math.random(), 0.7, 0.42 * (1 - wild * 0.6), 0.10], [0.05, 3300 + 900 * Math.random(), 0.6, 0.22 + 0.55 * wild, 0.13 + 0.14 * wild]]) {
        const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain(), p = ctx.createStereoPanner?.();
        s.buffer = noise; f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q;
        g.gain.setValueAtTime(0.0001, t + after); g.gain.linearRampToValueAtTime(loud * 0.5, t + after + 0.014); g.gain.exponentialRampToValueAtTime(0.0001, t + after + last);
        s.connect(f).connect(g); if (p) { p.pan.value = foot ? 0.18 : -0.18; g.connect(p).connect(ctx.destination); } else g.connect(ctx.destination);
        s.start(t + after, Math.random() * 5); s.stop(t + after + last + 0.05);
      }
    },
    get playing() { return !!adhan && !adhan.paused; },
    adhan(changed) {
      if (!adhan) {
        wake();
        adhan = new Audio('/adhan.mp3');
        try {
          ear = ctx.createAnalyser(); ear.fftSize = 512; bins = new Uint8Array(ear.fftSize);
          ctx.createMediaElementSource(adhan).connect(ear); ear.connect(ctx.destination);
        } catch { ear = null; }
        adhan.addEventListener('play', () => { if (flows) to(0.04); changed(true); });
        for (const end of ['pause', 'ended', 'error']) adhan.addEventListener(end, () => { if (flows) to(LOUD); changed(false); });
      }
      ctx.resume();
      if (adhan.paused) { adhan.currentTime = 0; adhan.play().catch(() => changed(false)); } else adhan.pause();
    },
    hush() { adhan?.pause(); },
    /** Someone near you says [name]; resolves when they have finished. Silent until a touch allows sound. */
    async voice(name, side = 0) {
      const a = (voices[name] ??= new Audio(`/friends/${name}.mp3`));
      if (!a.ear && ctx) { a.ear = ctx.createAnalyser(); a.ear.fftSize = 512; const p = ctx.createStereoPanner?.(), s = ctx.createMediaElementSource(a); s.connect(a.ear); if (p) { p.pan.value = side; a.ear.connect(p).connect(ctx.destination); } else a.ear.connect(ctx.destination); }
      if (!ctx) return false;
      await ctx.resume(); a.currentTime = 0;
      try { await a.play(); } catch { return false; }
      saying = a; if (flows) to(LOUD * 0.35);
      await new Promise((r) => { a.onended = a.onpause = a.onerror = r; });
      if (saying === a) saying = null; if (flows) to(LOUD);
      return true;
    },
    quiet() { saying?.pause(); },
    wake: () => { try { wake(); } catch { /* no sound here */ } },
    /** How far into the words, and how loud, both 0 to 1. */
    saying() {
      if (!saying?.ear) return null;
      const b = (bins2 ??= new Uint8Array(512)); saying.ear.getByteTimeDomainData(b);
      let s = 0; for (const v of b) s += (v - 128) ** 2;
      return { at: saying.duration ? saying.currentTime / saying.duration : 0, loud: Math.min(1, Math.sqrt(s / b.length) / 22) };
    },
    /** How loud the muezzin is now, 0 to 1. */
    level() {
      if (!ear || adhan.paused) return 0;
      ear.getByteTimeDomainData(bins);
      let s = 0;
      for (const v of bins) s += (v - 128) ** 2;
      return Math.min(1, Math.sqrt(s / bins.length) / 42);
    },
  };
}
