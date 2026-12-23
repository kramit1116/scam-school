// The bot on the real screens: every branch of every story, with nothing to type into and no real number.
import { afterAll, beforeAll, describe, expect, it } from 'vitest';
import { allStories } from '../../src/core/stories.ts';
import { follow, openSite, openStory, paths, sound, visit, type Site } from './helpers.ts';

let site: Site;
beforeAll(async () => { site = await openSite(); }, 60000);
afterAll(() => site.close());

describe.concurrent('every branch on screen', () => {
  it.each(allStories.filter((s) => s.id !== 'meenu'))('$id', async (story) => {
    const page = await visit(site, { query: 'hold&speed=20' });
    for (const path of paths(story)) {
      await openStory(page, story);
      await follow(page, story, path, () => sound(page));
      await page.locator('#home').click();
    }
  }, 180000);
});

describe('a first visit', () => {
  it('goes from language to Meenu, the inspector, the pretend 1930 and home', async () => {
    const page = await visit(site, { progress: null, query: 'speed=4' });
    await page.click('#en');
    await page.click('#go');
    await page.click('#yes');
    await page.locator('.opts button').first().click();
    await page.getByText('Now hang up').waitFor();
    await page.click('#off');
    await page.getByRole('heading', { name: 'Inspector Kadak' }).waitFor();
    await page.click('#yes');
    await page.getByRole('button', { name: /What case/ }).waitFor();
    await page.getByRole('button', { name: /ask at home/ }).click();
    await page.getByRole('button', { name: /Send ₹50,000/ }).click();
    await page.getByText('Send MORE').waitFor();
    await page.click('#off');
    await page.click('#dial');
    await page.click('#d7');
    expect(await page.locator('.amount').textContent()).toBe('· · · ·');
    for (const d of '1930') await page.click(`#d${d}`);
    await page.click('#done');
    await page.click('#see');
    expect(await page.locator('.trick').count()).toBeGreaterThanOrEqual(3);
    await page.click('#done');
    await page.getByRole('heading', { name: 'Constable Mohan' }).or(page.getByText('Constable Mohan')).first().waitFor();
    await page.reload();
    await page.click('#trunk');
    expect(await page.locator('.trunk .trick:not(.empty)').count()).toBe(3);
    expect(page.errors).toEqual([]);
  });

  it('real numbers live on one page only, behind a second tap', async () => {
    const page = await visit(site);
    await page.click('#help');
    expect(await page.locator('a[href^="tel:"]').count()).toBe(0);
    await page.click('#call');
    expect(await page.locator('#call-go').getAttribute('href')).toBe('tel:1930');
    await page.click('#portal');
    expect(await page.locator('#portal-go').getAttribute('href')).toBe('https://cybercrime.gov.in');
  });

  it('asks nothing of any other server', async () => {
    const page = await visit(site, { progress: null, query: 'speed=8' });
    const asked: string[] = [];
    page.on('request', (r) => asked.push(r.url()));
    await page.reload();
    await page.click('#hi');
    await page.click('#go');
    await page.click('#yes');
    await page.click('#off');
    expect(asked.filter((u) => !u.startsWith(site.url))).toEqual([]);
  });

  it('asks about the voice when the phone has one, and speaks Hindi with it', async () => {
    const init = `window.__said = [];
    const voice = { lang: 'hi-IN', localService: true, name: 'test' };
    Object.defineProperty(window, 'speechSynthesis', { value: { getVoices: () => [voice], speak: (u) => window.__said.push(u.text), cancel() {} } });
    window.SpeechSynthesisUtterance = function (text) { this.text = text; };`;
    const page = await visit(site, { progress: null, init, query: 'speed=4' });
    await page.click('#hi');
    await page.click('#go');
    await page.click('#yes');
    await page.locator('.opts button').first().waitFor();
    await page.click('#off');
    await page.getByRole('heading', { name: 'क्या आपने मीनू की आवाज़ सुनी?' }).waitFor();
    expect(await page.evaluate('window.__said.join(" ")')).toContain('मैं मीनू हूँ');
    await page.click('#no');
    await page.getByText('Text-to-speech').waitFor();
    await page.click('#go');
    await page.getByRole('heading', { name: 'इंस्पेक्टर कड़क' }).waitFor();
  });
});
