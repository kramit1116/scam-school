// node render.mjs <out.wav>: the call as sound (ring, three shouts over a quickening heart, the cut, the settle).
import { createRequire } from 'node:module';
import { execSync } from 'node:child_process';
import { readFileSync, writeFileSync } from 'node:fs';
let pw; const require = createRequire(import.meta.url);
try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const src = readFileSync(`${import.meta.dirname}/sound.js`, 'utf8').replaceAll('export ', '');
const b = await pw.chromium.launch(); const p = await b.newPage();
const raw = await p.evaluate(async (code) => {
  const makeSound = new Function(`${code};return makeSound`)();
  const ctx = new OfflineAudioContext(1, 44100 * 18, 44100); const s = makeSound(ctx);
  s.ring(0);
  s.bark(8, 0.35, 3); s.bark(10, 0.75, 5.5); s.bark(12, 1, 8);
  let t = 3; while (t < 10.5) { const k = (t - 3) / 7.5; s.thump(t, 0.25 + k * 0.5); t += 60 / (70 + k * 62); }
  s.cut(11); s.tin(13.1); s.settle(14);
  return Array.from((await ctx.startRendering()).getChannelData(0), (x) => Math.round(Math.max(-1, Math.min(1, x)) * 32767));
}, src);
await b.close();
const h = Buffer.alloc(44); h.write('RIFF', 0); h.writeUInt32LE(36 + raw.length * 2, 4); h.write('WAVEfmt ', 8);
h.writeUInt32LE(16, 16); h.writeUInt16LE(1, 20); h.writeUInt16LE(1, 22); h.writeUInt32LE(44100, 24); h.writeUInt32LE(88200, 28);
h.writeUInt16LE(2, 32); h.writeUInt16LE(16, 34); h.write('data', 36); h.writeUInt32LE(raw.length * 2, 40);
writeFileSync(process.argv[2], Buffer.concat([h, Buffer.from(Int16Array.from(raw).buffer)]));
for (const [name, a, z] of [['ring', 0, 2.3], ['first shout', 3, 5], ['second shout', 5.5, 7.6], ['last shout', 8, 10], ['silence', 11.3, 13], ['settle', 14, 17]]) {
  const x = raw.slice(a * 44100, z * 44100).map((v) => v / 32768);
  const rms = Math.sqrt(x.reduce((q, v) => q + v * v, 0) / x.length), peak = x.reduce((q, v) => Math.max(q, Math.abs(v)), 0);
  console.log(`${name.padEnd(13)} rms ${(20 * Math.log10(rms + 1e-9)).toFixed(1)} dB  peak ${peak.toFixed(2)}`);
}
