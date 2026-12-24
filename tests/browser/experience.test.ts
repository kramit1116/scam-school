// The changes the review asked for so that it teaches better and feels kinder.
import type { Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { allStories } from '../../src/core/stories.ts';
import { openSite, openStory, visit, type Site } from './helpers.ts';

const story = (id: string) => allStories.find((s) => s.id === id)!;
let site: Site;
beforeAll(async () => { site = await openSite(); }, 60000);
afterAll(() => site.close());

/** A phone with voices that writes down what it is asked to say, and when it is told to stop. */
const voices = `window.__said = []; window.__hushed = 0;
const list = ['hi-IN', 'en-IN'].map((lang) => ({ lang, localService: true, name: lang }));
Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => list, speak: (u) => window.__said.push({ text: u.text, at: performance.now() }), cancel() { window.__hushed++; } } });
window.SpeechSynthesisUtterance = function (text) { this.text = text; };`;
const said = (page: Page) => page.evaluate<string>('window.__said.map((s) => s.text).join(" | ")');

/** What the face shows: brows level and mouth shut, or not. */
const face = (page: Page) => page.locator('.call').evaluate((el) => ({
  arm: el.querySelector('.arm') ? getComputedStyle(el.querySelector('.arm')!).opacity : '0',
  smile: getComputedStyle(el.querySelector('.smile')!).opacity,
  flat: getComputedStyle(el.querySelector('.flat')!).opacity,
}));

describe('faces give nothing away', () => {
  it('honest and dishonest callers look alike until they speak', async () => {
    for (const id of ['bank', 'share', 'mohan']) {
      const page = await visit(site, { query: 'hold' });
      await openStory(page, story(id));
      expect(await face(page), id).toEqual({ arm: '0', smile: '0', flat: '1' });
      await expect.poll(async () => (await face(page)).flat, { message: id }).toBe('0');
    }
  });

  it('the ringing screen and notices use the same quiet face, except the inspector the first time', async () => {
    const page = await visit(site, { progress: { seen: ['meenu'] }, query: 'hold' });
    await page.click('#open');
    expect(await page.locator('.ring .puppet.still').count()).toBe(0);
    await page.click('#stop');
    const again = await visit(site, { query: 'hold' });
    for (const id of ['kadak', 'mohan', 'share']) {
      await again.click('#library');
      await again.click(`#s-${id}`);
      expect(await again.locator('.ring .puppet.still').count(), id).toBe(1);
      await again.click('#stop');
    }
  });
});

describe('money and codes', () => {
  it('shows what went out, and that a PIN means money leaving', async () => {
    const page = await visit(site, { query: 'hold&speed=8' });
    await openStory(page, story('scan'));
    await page.locator('.code-pic').waitFor();
    await page.locator('.opts button').first().click();
    expect(await page.locator('.pin').textContent()).toContain('PIN');
    await page.click('.pay-go');
    await page.getByText('₹3,000 went out. Nothing came in.').waitFor();
    await page.click('#stop');
    await openStory(page, story('kadak'));
    await page.locator('.opts button').nth(1).click();
    await page.getByRole('button', { name: /Send ₹50,000/ }).click();
    await page.getByText('₹50,000 went out. Nothing came in.').waitFor();
    await page.click('#stop');
    await openStory(page, story('parcel'));
    await page.locator('.opts button').first().click();
    await page.getByRole('button', { name: /Pay ₹25/ }).click();
    await page.getByText('₹25 went out. Nothing came in.').waitFor();
  });
});

describe('the ending', () => {
  it('has Meenu answer, puts focus on the words, and says them after the silence', async () => {
    const page = await visit(site, { init: voices, query: 'hold&speed=2' });
    await openStory(page, story('parcel'));
    await page.evaluate('window.__said.length = 0');
    const t0 = await page.evaluate<number>('performance.now()');
    await page.locator('.opts button').nth(1).click();
    await page.locator('.after.quiet').waitFor();
    await expect.poll(() => said(page)).toContain('We are not waiting for any parcel');
    expect(await page.evaluate<number>('window.__said[0].at') - t0).toBeGreaterThan(600);
    expect(await said(page)).toContain('Now the trick has no hold on you');
    expect(await page.locator('.family').textContent()).toContain('Meenu');
    expect(await page.evaluate(() => document.activeElement?.tagName)).toBe('H1');
    const before = await page.evaluate<number>('window.__hushed');
    await page.locator('.words p').last().click();
    expect(await page.evaluate<number>('window.__hushed')).toBeGreaterThan(before);
  });

  it('stays silent for someone who could not hear the voice', async () => {
    const page = await visit(site, { init: voices, progress: { voice: false }, query: 'hold&speed=8' });
    await openStory(page, story('parcel'));
    await page.locator('.opts button').nth(1).click();
    await page.locator('.after.quiet').waitFor();
    await page.waitForTimeout(600);
    expect(await said(page)).toBe('');
  });
});

describe('after Meenu', () => {
  it('shows her face and says how easy that was', async () => {
    const page = await visit(site, { progress: null, query: 'speed=2' });
    await page.click('#en');
    await page.click('#go');
    await page.click('#yes');
    await page.locator('.opts button').first().waitFor();
    await page.click('#off');
    await page.getByText('That is all it takes.').waitFor();
    expect(await page.locator('.ended .bust').count()).toBe(1);
  });
});
