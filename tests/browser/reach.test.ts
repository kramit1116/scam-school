// A small phone: however long the chat grows, "PRACTICE", Stop and every way out stay on the screen.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { allStories } from '../../src/core/stories.ts';
import { follow, offScreen, openSite, openStory, paths, sound, visit, type Site } from './helpers.ts';

let site: Site;
beforeAll(async () => { site = await openSite(); }, 60000);
afterAll(() => site.close());

const written = allStories.filter((s) => s.channel !== 'call' && s.channel !== 'video');
/** The ways through that no longer way begins with: together they pass every screen. */
const longest = (all: (number | null)[][]) => {
  const chosen = all.filter((p) => p.at(-1) !== null);
  return chosen.filter((p) => !chosen.some((q) => q.length > p.length && p.every((c, i) => q[i] === c)));
};

describe.concurrent.each(['hi', 'en'] as const)('at 360×640, %s', (lang) => {
  it.each(written)('$id keeps every choice in reach at normal text size', async (story) => {
    const page = await visit(site, { width: 360, height: 640, progress: { lang }, query: 'hold&speed=20' });
    for (const path of longest(paths(story))) {
      await openStory(page, story);
      await follow(page, story, path, async () => {
        await sound(page);
        expect(await offScreen(page, '.opts button, #off, #read'), `${story.id} ${path}`).toEqual([]);
        // The payment page's lesson, and what a pretend page says, are whole without scrolling.
        expect(await offScreen(page, '.sheetview .pin, .sheetview .say'), `${story.id} ${path}`).toEqual([]);
        expect(await page.evaluate(() => scrollY + document.getElementById('phone')!.scrollTop)).toBe(0);
      });
      await page.locator('#home').click();
    }
  }, 180000);

  it.each(written)('$id keeps the strip, Stop and Close at 200% text', async (story) => {
    const page = await visit(site, { width: 360, height: 640, zoom: 2, progress: { lang }, query: 'hold&speed=20' });
    // The way that pays the most has the longest chat.
    const path = longest(paths(story)).sort((a, b) => b.length - a.length)[0]!;
    await openStory(page, story);
    await follow(page, story, path, async () => {
      await sound(page);
      expect(await offScreen(page, '#off'), `${story.id} ${path}`).toEqual([]);
    });
  }, 180000);
});

describe.concurrent.each([[320, 568], [640, 360], [360, 740]] as const)('at %s×%s', (width, height) => {
  it.each(['hi', 'en'] as const)('the PIN box and the parcel page’s words are whole, %s', async (lang) => {
    const page = await visit(site, { width, height, progress: { lang }, query: 'hold&speed=20' });
    for (const [id, waitFor] of [['scan', '.pay-go'], ['parcel', '.sheetview .say:not(:empty)']] as const) {
      await openStory(page, allStories.find((s) => s.id === id)!);
      await page.locator('.opts button').first().click();
      await page.locator(waitFor).waitFor();
      await page.locator('.opts button').first().waitFor();
      expect(await offScreen(page, '.sheetview .pin, .sheetview .say:not(:empty)'), id).toEqual([]);
      await page.click('#stop');
    }
  });
});
