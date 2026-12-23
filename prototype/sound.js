// All sound is made here. Works on a live AudioContext and on an OfflineAudioContext (see render.mjs).
const VOWELS = [[730, 1090], [530, 1840], [570, 840], [440, 1020], [660, 1720]];

export function makeSound(ctx) {
  const out = ctx.createDynamicsCompressor();
  out.threshold.value = -14;
  out.connect(ctx.destination);
  const scene = ctx.createGain(); // everything that belongs to him: cut at once when you hang up
  scene.connect(out);

  const drive = ctx.createWaveShaper();
  drive.curve = Float32Array.from({ length: 513 }, (_, i) => Math.tanh(((i - 256) / 256) * 3.2));
  const low = ctx.createBiquadFilter(); low.type = 'highpass'; low.frequency.value = 280;
  const high = ctx.createBiquadFilter(); high.type = 'lowpass'; high.frequency.value = 3300;
  const voice = ctx.createGain(); voice.gain.value = 0.5;
  drive.connect(low).connect(high).connect(voice).connect(scene);

  /** A shouted, wordless voice: one bark for each syllable. Returns its length in seconds. */
  function bark(syllables, power, t = ctx.currentTime, level = 1) {
    let at = t;
    for (let i = 0; i < syllables; i++) {
      const d = 0.2 - power * 0.07 + (i % 3) * 0.018;
      const f0 = 118 + power * 85 + ((i * 37) % 23) - (i / syllables) * 26;
      const src = ctx.createOscillator(); src.type = 'sawtooth';
      src.frequency.setValueAtTime(f0 * 1.14, at);
      src.frequency.exponentialRampToValueAtTime(f0 * 0.86, at + d);
      const env = ctx.createGain();
      env.gain.setValueAtTime(0.0001, at);
      env.gain.exponentialRampToValueAtTime((0.35 + power * 0.9) * level, at + 0.018);
      env.gain.exponentialRampToValueAtTime(0.02 * level, at + d);
      env.gain.linearRampToValueAtTime(0, at + d + 0.02);
      for (const f of VOWELS[(i * 3 + syllables) % VOWELS.length]) {
        const b = ctx.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = 5;
        src.connect(b).connect(env);
      }
      env.connect(drive);
      src.start(at); src.stop(at + d + 0.03);
      at += d + (i % 4 === 3 ? 0.09 : 0.025);
    }
    return at - t;
  }

  function thump(t, level, to = scene) {
    for (const [dt, g] of [[0, 1], [0.17, 0.65]]) {
      const o = ctx.createOscillator(); const e = ctx.createGain();
      o.frequency.setValueAtTime(105, t + dt);
      o.frequency.exponentialRampToValueAtTime(46, t + dt + 0.12);
      e.gain.setValueAtTime(0.0001, t + dt);
      e.gain.exponentialRampToValueAtTime(level * g, t + dt + 0.012);
      e.gain.exponentialRampToValueAtTime(0.0001, t + dt + 0.19);
      o.connect(e).connect(to); o.start(t + dt); o.stop(t + dt + 0.2);
    }
  }

  /** One ring of the pretend phone: a small brass bell, struck fast. */
  function ring(t = ctx.currentTime) {
    for (let i = 0; i < 12; i++) {
      strike(t + i * 0.075, i % 2 ? 1320 : 1108, 0.13, 0.16, scene);
      strike(t + 1.15 + i * 0.075, i % 2 ? 1320 : 1108, 0.13, 0.16, scene);
    }
  }

  function strike(t, f, level, decay, to = out) {
    for (const [r, g] of [[1, 1], [2.76, 0.4], [5.4, 0.15]]) {
      const o = ctx.createOscillator(); const e = ctx.createGain();
      o.frequency.value = f * r;
      e.gain.setValueAtTime(0.0001, t);
      e.gain.exponentialRampToValueAtTime(level * g, t + 0.004);
      e.gain.exponentialRampToValueAtTime(0.0001, t + decay / Math.sqrt(r));
      o.connect(e).connect(to); o.start(t); o.stop(t + decay + 0.05);
    }
  }

  /** The cut: a click, then nothing at all. The silence is the reward. */
  function cut(t = ctx.currentTime) {
    scene.gain.cancelScheduledValues(t);
    scene.gain.setValueAtTime(scene.gain.value, t);
    scene.gain.linearRampToValueAtTime(0, t + 0.015);
    strike(t, 210, 0.2, 0.06);
  }

  /** The cap lands (a soft tin wobble), then one open, low chord like a tanpura settling. */
  const tin = (t = ctx.currentTime) => [0, 0.16, 0.27, 0.34].forEach((d, i) => strike(t + d, 480 + i * 22, 0.12 / (i + 1), 0.12));
  const settle = (t = ctx.currentTime) => [146.8, 220, 293.7, 293.9].forEach((f, i) => strike(t + i * 0.3, f, 0.17, 2.8));

  const reopen = () => { scene.gain.cancelScheduledValues(ctx.currentTime); scene.gain.value = 1; };
  return { ctx, bark, thump, ring, cut, tin, settle, reopen };
}
