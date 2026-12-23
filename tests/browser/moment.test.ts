// The one moment the project is for: a policeman shouts, you hang up, and everything stops.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { allStories } from '../../src/core/stories.ts';
import { openSite, openStory, visit, type Site } from './helpers.ts';

const kadak = allStories.find((s) => s.id === 'kadak')!;
// Listen to whatever reaches the speaker.
const ear = `const connect = AudioNode.prototype.connect;
AudioNode.prototype.connect = function (to, ...rest) {
  if (to instanceof AudioDestinationNode) {
    window.__ear = this.context.createAnalyser(); window.__ear.fftSize = 512; connect.call(this, window.__ear);
  }
  return connect.call(this, to, ...rest);
};
window.__level = () => { if (!window.__ear) return 0; const d = new Float32Array(512); window.__ear.getFloatTimeDomainData(d); return Math.sqrt(d.reduce((s, v) => s + v * v, 0) / d.length); };`;

let site: Site;
beforeAll(async () => { site = await openSite(); }, 60000);
afterAll(() => site.close());

describe('hanging up on the inspector', () => {
  it('is followed by real silence, then the words', async () => {
    const page = await visit(site, { init: ear });
    await openStory(page, kadak);
    await page.waitForFunction('window.__level() > 0.02');
    await page.locator('.opts button').nth(1).click();
    await page.locator('.timer:visible').waitFor();
    const heard = await page.evaluate(async () => {
      const level = (window as unknown as { __level: () => number }).__level;
      const t0 = performance.now();
      document.querySelector<HTMLButtonElement>('#off')!.click();
      let loudest = 0;
      let wordsAt = 0;
      while (performance.now() - t0 < 1800) {
        const t = performance.now() - t0;
        if (t > 150 && t < 1200) loudest = Math.max(loudest, level());
        if (!wordsAt && document.querySelector('.words h1')) wordsAt = t;
        await new Promise((r) => setTimeout(r, 20));
      }
      return { loudest, wordsAt };
    });
    expect(heard.loudest).toBeLessThan(0.001);
    expect(heard.wordsAt).toBeGreaterThan(1150);
    expect(heard.wordsAt).toBeLessThan(1600);
    await expect.poll(() => page.locator('.words h1').textContent()).toBe('You just did the hardest part.');
    await page.locator('.after.fallen').waitFor();
    expect(page.errors).toEqual([]);
  });

  it('the clock reaching zero brings only another minute', async () => {
    const page = await visit(site, { query: 'speed=6' });
    await openStory(page, kadak);
    await page.getByText('one LAST chance').waitFor({ timeout: 30000 });
    expect(await page.locator('.timer b').textContent()).toMatch(/^(1:00|0:\d\d)$/);
  });

  it('doing nothing at all ends with nothing lost', async () => {
    const page = await visit(site, { query: 'speed=12' });
    await openStory(page, kadak);
    await page.locator('.after.quiet').waitFor({ timeout: 40000 });
    await expect.poll(() => page.locator('.words h1').textContent()).toBe('You did nothing, and nothing happened.');
  });

  it.each([
    ['hi', 1], ['hi', 2], ['en', 2],
  ] as const)('keeps "Hang up" in reach at 360×640, %s, text ×%d, at every step', async (lang, zoom) => {
    const page = await visit(site, { width: 360, height: 640, zoom, progress: { lang }, query: 'hold&speed=4' });
    const reach = () => page.evaluate(() => {
      const b = document.querySelector('#off')!;
      const r = b.getBoundingClientRect();
      const on = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
      return r.top >= 0 && r.bottom <= innerHeight && r.height >= 48 && (on === b);
    });
    await openStory(page, kadak);
    for (const i of [1, 1]) {
      await page.locator('.opts button').nth(i).waitFor();
      expect(await reach()).toBe(true);
      await page.locator('.opts button').nth(i).click();
      expect(await reach()).toBe(true);
    }
    await page.locator('.opts button').first().click();
    await page.getByText(lang === 'hi' ? 'और भेजो' : 'Send MORE').waitFor();
    expect(await reach()).toBe(true);
    expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);
  });
});
