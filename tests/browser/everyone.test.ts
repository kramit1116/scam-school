// For the people it is for: screen readers, keyboards, no network, slow phones.
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import type { Page } from 'playwright';
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { stories } from '../../src/core/stories.ts';
import { openSite, openStory, visit, type Site } from './helpers.ts';

const axe = readFileSync(createRequire(import.meta.url).resolve('axe-core/axe.min.js'), 'utf8');
const story = (id: string) => stories.find((s) => s.id === id)!;

let site: Site;
beforeAll(async () => { site = await openSite(); }, 60000);
afterAll(() => site.close());

async function check(page: Page, name: string) {
  // Let fades finish, or contrast is measured half way.
  await page.waitForTimeout(700);
  if (!(await page.evaluate('!!window.axe'))) await page.addScriptTag({ content: axe });
  const found = await page.evaluate(`axe.run(document, { resultTypes: ['violations'] }).then((r) =>
    r.violations.map((v) => v.id + ': ' + v.nodes.map((n) => n.target.join(' ')).slice(0, 3).join(', ')))`);
  expect(found, name).toEqual([]);
  const small = await page.evaluate(() => [...document.querySelectorAll('button,a[href]')]
    .filter((el) => el.getBoundingClientRect().width > 0)
    .filter((el) => el.getBoundingClientRect().height < 47.5)
    .map((el) => el.textContent));
  expect(small, `${name}: targets under 48px`).toEqual([]);
}

describe.each(['hi', 'en'] as const)('screen reader checks, %s', (lang) => {
  it('first visit', async () => {
    const page = await visit(site, { progress: null, query: 'hold&speed=8' });
    await check(page, 'welcome');
    await page.click(`#${lang}`);
    await check(page, 'intro');
    await page.click('#go');
    await check(page, 'ringing');
    await page.click('#yes');
    await page.locator('.opts button').first().waitFor();
    await check(page, 'meenu');
    await page.click('#off');
    await page.locator('#yes').waitFor();
    await check(page, 'inspector ringing');
    await page.click('#yes');
    for (const i of [1, 0]) {
      await page.locator('.opts button').nth(i).waitFor();
      await check(page, 'call');
      await page.locator('.opts button').nth(i).click();
    }
    await page.getByText(lang === 'en' ? 'Send MORE' : 'और भेजो').waitFor();
    await page.click('#off');
    await page.locator('#dial').waitFor();
    await page.waitForTimeout(1600);
    await check(page, 'ending');
    await page.click('#dial');
    await check(page, 'dial');
    for (const d of '1930') await page.click(`#d${d}`);
    await page.locator('#done').waitFor();
    await check(page, 'dial answer');
    await page.click('#done');
    await page.locator('#see').click();
    await check(page, 'replay');
    await page.click('#done');
    await page.locator('.notice').waitFor();
    await check(page, 'home');
  });

  it('every other screen', async () => {
    const page = await visit(site, { progress: { lang, props: ['cap'] }, query: 'hold&speed=8' });
    for (const id of ['trunk', 'library', 'card', 'help', 'settings']) {
      await page.click(`#${id}`);
      if (id === 'help') { await page.click('#call'); await page.click('#portal'); }
      await check(page, id);
      await page.click('#back');
    }
    await openStory(page, story('scan'));
    await page.locator('.opts button').nth(2).waitFor();
    await check(page, 'chat');
    await page.locator('.opts button').nth(0).click();
    await page.locator('.pay-go').waitFor();
    await check(page, 'pay');
    await page.click('#stop');
    await openStory(page, story('parcel'));
    await page.locator('.opts button').first().click();
    await page.locator('.web .opts button').first().waitFor();
    await check(page, 'page');
    await page.click('#stop');
    await openStory(page, story('share'));
    await page.locator('.opts button').first().click();
    await page.locator('.code').waitFor();
    await page.locator('.opts button').first().waitFor();
    await check(page, 'screen share');
    await page.click('#stop');
    await openStory(page, story('bank'));
    await page.click('#off');
    await page.locator('#see').waitFor();
    await check(page, 'genuine ending');
    await page.click('#see');
    await check(page, 'signs');
  });
});

/** Tab until the wanted control has focus, then press Enter. No pointer is used. */
async function press(page: Page, selector: string) {
  await page.locator(selector).first().waitFor();
  for (let i = 0; i < 30; i++) {
    if (await page.evaluate((s) => document.activeElement === document.querySelector(s), selector)) {
      const ring = await page.evaluate(() => getComputedStyle(document.activeElement!).outlineStyle);
      expect(ring, `${selector} shows focus`).toBe('solid');
      return page.keyboard.press('Enter');
    }
    await page.keyboard.press('Tab');
  }
  throw new Error(`cannot reach ${selector} with the keyboard`);
}

describe('keyboard only', () => {
  it('a whole first visit', async () => {
    const page = await visit(site, { progress: null, query: 'hold&speed=8' });
    for (const id of ['#en', '#go', '#yes', '.opts button']) await press(page, id);
    await page.getByText('Now hang up').waitFor();
    await press(page, '#off');
    await page.getByRole('heading', { name: 'Inspector Kadak' }).waitFor();
    for (const id of ['#yes', '.opts button', '.opts button', '#off', '#see', '#done', '#open', '#no', '#home', '#settings', '#loud', '#back']) {
      await press(page, id);
    }
    await page.getByRole('heading', { name: 'Your pretend phone' }).waitFor();
    expect(page.errors).toEqual([]);
  });
});

describe('with no network', () => {
  it('plays a whole story after one visit', async () => {
    const page = await visit(site, { query: 'speed=8' });
    await page.evaluate(async () => { await navigator.serviceWorker.ready; });
    await page.context().setOffline(true);
    await page.reload();
    await openStory(page, story('kadak'));
    await page.locator('.opts button').first().waitFor();
    await page.click('#off');
    await page.locator('#see').click();
    await page.evaluate(() => document.fonts.ready);
    expect(await page.evaluate(() => [...document.fonts].filter((f) => f.status === 'error').length)).toBe(0);
    expect(await page.locator('.trick').count()).toBeGreaterThan(0);
    expect(page.errors).toEqual([]);
  });

  it('keeps the first load within budget', () => {
    const weight = JSON.parse(readFileSync('results/weight.json', 'utf8')) as { budgetBytes: number; bytes: number };
    expect(weight.bytes).toBeLessThan(weight.budgetBytes);
  });
});

describe('less motion, and no shouting', () => {
  it('stops the shaking when the phone asks for less motion', async () => {
    // Only the first time does he shake at the ringing screen.
    const page = await visit(site, { progress: { seen: ['meenu'] }, query: 'hold' });
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.click('#open');
    expect(await page.locator('.bust.shake').evaluate((el) => getComputedStyle(el).animationName)).toBe('none');
  });

  it('never vibrates or shakes without shouting', async () => {
    const page = await visit(site, { progress: { gentle: true }, query: 'speed=4', init: 'window.__buzz = 0; navigator.vibrate = (p) => { if (p) window.__buzz++; return true; };' });
    await openStory(page, story('kadak'));
    await page.locator('.opts button').first().waitFor();
    expect(await page.evaluate('window.__buzz')).toBe(0);
    expect(await page.locator('.call').evaluate((el) => el.style.getPropertyValue('--p'))).toBe('0');
  });
});
