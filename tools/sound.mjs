// Renders every sound the game makes and writes its loudness to results/sound.json. `node tools/sound.mjs`
import { writeFileSync } from 'node:fs';
import { chromium } from 'playwright';
import { createServer } from 'vite';

const server = await createServer({ server: { port: 0 }, logLevel: 'silent' });
await server.listen();
const browser = await chromium.launch();
const page = await browser.newPage();
await page.goto(server.resolvedUrls.local[0]);
const levels = await page.evaluate(async () => {
  const { makeSound } = await import('/src/shell/sound.ts');
  const measure = async (seconds, play) => {
    const ctx = new OfflineAudioContext(1, 44100 * seconds, 44100);
    play(makeSound(ctx));
    const x = (await ctx.startRendering()).getChannelData(0);
    const rms = Math.sqrt(x.reduce((s, v) => s + v * v, 0) / x.length);
    const peak = x.reduce((m, v) => Math.max(m, Math.abs(v)), 0);
    return { rmsDb: Math.round(200 * Math.log10(rms + 1e-9)) / 10, peak: Math.round(peak * 100) / 100 };
  };
  return {
    ring: await measure(2.3, (s) => s.ring(0)),
    shoutSoft: await measure(2, (s) => s.bark(10, 0.35, 1, 0)),
    shoutHardWithHeart: await measure(2, (s) => { s.bark(10, 1, 1, 0); for (let t = 0; t < 1.8; t += 0.45) s.thump(0.75, t); }),
    withoutShouting: await measure(2, (s) => s.bark(10, 0.05, 0.25, 0)),
    message: await measure(0.3, (s) => s.pop(0)),
    capLands: await measure(0.6, (s) => s.tin(0)),
    relief: await measure(3, (s) => s.settle(0)),
    greeting: await measure(1.6, (s) => s.chime(0)),
  };
});
await browser.close();
await server.close();
writeFileSync('results/sound.json', `${JSON.stringify(levels, null, 2)}\n`);
console.table(levels);
