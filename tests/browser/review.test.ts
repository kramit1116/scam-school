// One test for each thing the first review found.
import type { Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { allStories } from '../../src/core/stories.ts';
import { openSite, openStory, visit, type Site } from './helpers.ts';

const story = (id: string) => allStories.find((s) => s.id === id)!;
let site: Site;
beforeAll(async () => { site = await openSite(); }, 60000);
afterAll(() => site.close());

/** A phone that lists a Hindi and an English voice and writes down what it is asked to say. */
const voices = `window.__said = [];
const list = ['hi-IN', 'en-IN'].map((lang) => ({ lang, localService: true, name: lang }));
Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => list, speak: (u) => window.__said.push(u.text), cancel() {} } });
window.SpeechSynthesisUtterance = function (text) { this.text = text; };`;
const said = (page: Page) => page.evaluate<string>('window.__said.join(" | ")');

/** Fully inside the screen, big enough to press, and not under anything. */
const reach = (page: Page, selector: string) =>
  page.locator(selector).first().evaluate((el) => {
    const r = el.getBoundingClientRect();
    const on = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2);
    return r.top >= 0 && r.bottom <= innerHeight && r.left >= 0 && r.right <= innerWidth && r.height >= 47.5 && el.contains(on);
  });

describe('a voice that was not heard', () => {
  it('is no longer relied on, and Settings can bring it back', async () => {
    const page = await visit(site, { progress: null, init: voices, query: 'speed=4' });
    await page.click('#en');
    await page.click('#go');
    await page.click('#yes');
    await page.locator('.opts button').first().waitFor();
    await page.click('#off');
    await page.click('#no');
    await page.click('#go');
    const before = await said(page);
    await page.click('#yes');
    await page.locator('.opts button').first().waitFor();
    expect(await said(page)).toBe(before);
    await page.click('#stop');
    await page.click('#settings');
    expect(await page.locator('#voice b').textContent()).toBe('Off');
    await page.click('#voice');
    expect(await page.locator('#voice b').textContent()).toBe('On');
  });
});

describe('Read to me', () => {
  it('reads the messages and the choices in chats, texts, payments, pages and calls', async () => {
    const page = await visit(site, { init: voices, query: 'hold&speed=8' });
    const read = async (...words: string[]) => {
      await page.evaluate('window.__said.length = 0');
      await page.click('#read');
      const text = await said(page);
      for (const w of words) expect(text).toContain(w);
      expect(await page.locator('#stop').count()).toBe(1);
    };
    await openStory(page, story('scan'));
    await page.locator('.opts button').nth(2).waitFor();
    await read('old cot', 'Scan the code', 'Ask someone at home');
    await page.locator('.opts button').first().click();
    await page.locator('.pay-go').waitFor();
    await read('SENDING', '₹3,000', 'Pay (pretend)');
    await page.click('#stop');
    await openStory(page, story('parcel'));
    await page.locator('.opts button').nth(1).waitFor();
    await read('parcel is stuck', 'Open the link');
    await page.locator('.opts button').first().click();
    await page.locator('.web .opts button').first().waitFor();
    await read('Pay ₹25');
    await page.click('#stop');
    await openStory(page, story('bank'));
    await page.locator('.opts button').nth(2).waitFor();
    await read('No, I did not', 'ring the card');
    expect(await reach(page, '#off')).toBe(true);
  });

  it('holds a call until the reading is done', async () => {
    const page = await visit(site, { init: voices, query: 'speed=6' });
    await openStory(page, story('kadak'));
    await page.locator('.opts button').first().waitFor();
    await page.click('#read');
    // Without the hold, silence would move him on after 1.5 s here.
    await page.waitForTimeout(2500);
    expect(await page.getByRole('button', { name: /What case/ }).count()).toBe(1);
  });
});

describe('Real help', () => {
  it.each([['en', 'This page is REAL'], ['hi', 'यह पन्ना असली है']] as const)('says in %s that the page is real', async (lang, words) => {
    const page = await visit(site, { progress: { lang } });
    await page.click('#help');
    expect(await page.locator('#strip p').textContent()).toBe(words);
    await page.click('#back');
    expect(await page.locator('#strip p').textContent()).not.toBe(words);
  });
});

describe('the Back button of the phone', () => {
  it('hangs up, then goes home, then leaves', async () => {
    const page = await visit(site, { query: 'speed=4' });
    await openStory(page, story('kadak'));
    await page.locator('.call').waitFor();
    await page.goBack();
    await page.getByText('You just did the hardest part.').waitFor();
    await page.goBack();
    await page.locator('.slot').waitFor();
    await page.click('#settings');
    await page.goBack();
    await page.locator('.slot').waitFor();
    await page.goBack();
    expect(page.url()).toBe('about:blank');
  });

  it('goes one screen back from a pretend payment and from the first pages', async () => {
    const page = await visit(site, { query: 'hold&speed=8' });
    await openStory(page, story('scan'));
    await page.locator('.opts button').first().click();
    await page.locator('.pay-go').waitFor();
    await page.goBack();
    await page.locator('.chat').waitFor();
    const first = await visit(site, { progress: null });
    await first.click('#en');
    await first.goBack();
    await first.locator('#hi').waitFor();
  });
});

describe('out of sight', () => {
  it('falls silent, stops the clock, and waits for a tap', async () => {
    const init = `window.__buzz = 0; navigator.vibrate = (p) => { if (p) window.__buzz++; return true; };
      let gone = false;
      Object.defineProperty(document, 'hidden', { get: () => gone });
      window.__hide = (v) => { gone = v; document.dispatchEvent(new Event('visibilitychange')); };`;
    const page = await visit(site, { init, query: 'speed=2' });
    await openStory(page, story('kadak'));
    await page.locator('.opts button').nth(1).click();
    await page.locator('.timer:visible').waitFor();
    await page.evaluate('window.__hide(true)');
    const state = () => page.evaluate<string>('JSON.stringify([window.__buzz, document.querySelector(".timer b").textContent, document.querySelector(".say").textContent])');
    const then = await state();
    await page.waitForTimeout(2500);
    expect(await state()).toBe(then);
    await page.evaluate('window.__hide(false)');
    await page.locator('#go-on').waitFor();
    await page.waitForTimeout(700);
    expect(await state()).toBe(then);
    await page.click('#go-on');
    await expect.poll(state).not.toBe(then);
    expect(page.errors).toEqual([]);
  });
});

describe('the ringing screen', () => {
  it.each([
    ['hi', 360, 640, 2], ['en', 360, 640, 2], ['en', 640, 360, 1], ['hi', 640, 360, 2],
  ] as const)('keeps both buttons on screen: %s %i×%i, text ×%i', async (lang, width, height, zoom) => {
    const page = await visit(site, { width, height, zoom, progress: { lang }, query: 'hold' });
    await page.click('#library');
    await page.click('#s-kadak');
    expect(await reach(page, '#yes')).toBe(true);
    expect(await reach(page, '#no')).toBe(true);
  });

  it('gives up after a few rings, and nothing is lost', async () => {
    const page = await visit(site, { query: 'speed=20' });
    await page.click('#library');
    await page.click('#s-kadak');
    await page.getByText('You did nothing, and nothing happened.').waitFor();
  });
});

describe('smaller things', () => {
  it('shows their own bill on its own page, not on his call', async () => {
    const page = await visit(site, { query: 'hold&speed=8' });
    await openStory(page, story('power'));
    await page.getByRole('button', { name: 'Check your own real bill' }).click();
    await page.getByText('Your real bill shows nothing to pay.').waitFor();
    expect(await page.locator('.bill').count()).toBe(1);
    expect(await page.locator('.call').count()).toBe(0);
  });

  it('ends a replay of Meenu at home', async () => {
    const page = await visit(site, { query: 'speed=8' });
    await openStory(page, story('meenu'));
    await page.locator('.opts button').first().click();
    await page.getByText('Now hang up').waitFor();
    await page.click('#off');
    await page.locator('.slot').waitFor();
  });

  it('gives him a whole minute after the clock, also when they had paid', async () => {
    const page = await visit(site, { query: 'speed=6' });
    await openStory(page, story('kadak'));
    await page.getByRole('button', { name: /ask at home/ }).click();
    await page.getByRole('button', { name: /Send ₹50,000/ }).click();
    await page.getByText('one LAST chance').waitFor({ timeout: 30000 });
    expect(await page.locator('.timer b').textContent()).toMatch(/^(1:00|0:5\d)$/);
  });

  it.each(['hi', 'en'] as const)('keeps his words and a reply in view with the phone sideways, %s', async (lang) => {
    const page = await visit(site, { width: 640, height: 360, progress: { lang }, query: 'hold&speed=8' });
    await openStory(page, story('kadak'));
    await page.locator('.opts button').nth(1).click();
    await page.locator('.opts button').nth(1).waitFor();
    for (const s of ['.opts button', '#off']) expect(await reach(page, s), s).toBe(true);
    expect(await page.locator('.say').evaluate((el) => el.getBoundingClientRect().height)).toBeGreaterThan(20);
  });

  it.each(['hi', 'en'] as const)('shows the whole code at 200%% text, %s', async (lang) => {
    const page = await visit(site, { width: 360, height: 640, zoom: 2, progress: { lang }, query: 'hold&speed=8' });
    await openStory(page, story('share'));
    await page.locator('.opts button').first().click();
    await page.locator('.code b').waitFor();
    await page.locator('.opts button').first().waitFor();
    const whole = await page.locator('.code b').evaluate((el) => {
      el.scrollIntoView({ block: 'nearest' });
      const r = el.getBoundingClientRect();
      const box = el.closest('.video')!.getBoundingClientRect();
      return el.contains(document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)) && r.top >= box.top && r.bottom <= box.bottom && box.bottom <= innerHeight;
    });
    expect(whole).toBe(true);
    expect(await reach(page, '#off')).toBe(true);
  });
});
