import { chromium, type Browser, type Page } from 'playwright';
import { expect } from 'vitest';
import { fresh, type Progress } from '../../src/core/progress.ts';
import { allStories } from '../../src/core/stories.ts';
import type { Story } from '../../src/core/types.ts';
// @ts-expect-error a plain script shared with the tools
import { serve } from '../../tools/serve.mjs';

export interface Site { url: string; browser: Browser; close: () => Promise<void> }

export async function openSite(): Promise<Site> {
  const server = await serve();
  const browser = await chromium.launch();
  return { url: server.url as string, browser, close: async () => { await browser.close(); await server.close(); } };
}

export interface Visit {
  query?: string;
  width?: number;
  height?: number;
  zoom?: number;
  progress?: Partial<Progress> | null;
  init?: string;
}

/** A new phone. Page errors fail the test that made them. */
export async function visit(site: Site, o: Visit = {}): Promise<Page & { errors: string[] }> {
  const context = await site.browser.newContext({ viewport: { width: o.width ?? 390, height: o.height ?? 844 } });
  if (o.progress !== null) {
    const record = JSON.stringify({ ...fresh(), lang: 'en', seen: allStories.map((s) => s.id), ...o.progress });
    await context.addInitScript(`if (!sessionStorage.seeded) { localStorage.setItem('bahurupiya', ${JSON.stringify(record)}); sessionStorage.seeded = 1; }`);
  }
  if (o.init) await context.addInitScript(o.init);
  const page = (await context.newPage()) as Page & { errors: string[] };
  page.errors = [];
  page.on('pageerror', (e) => page.errors.push(e.message));
  page.setDefaultTimeout(15000);
  await page.goto(`${site.url}?${o.query ?? ''}`);
  if (o.zoom) await page.addStyleTag({ content: `html{font-size:${112.5 * o.zoom}%}` });
  return page;
}

export async function openStory(page: Page, story: Story) {
  await page.click('#library');
  await page.click(`#s-${story.id}`);
  if (story.channel === 'call' || story.channel === 'video') await page.click('#yes');
}

/** Every way through a story that makes no node twice: lists of choice numbers. `null` means the red button. */
export function paths(story: Story): (number | null)[][] {
  const out: (number | null)[][] = [];
  const walk = (at: string, taken: number[], visited: Set<string>) => {
    const node = story.nodes[at]!;
    out.push([...taken, null]);
    node.choices.forEach((c, i) => {
      if (c.end) out.push([...taken, i]);
      else if (c.to && !visited.has(c.to)) walk(c.to, [...taken, i], new Set([...visited, c.to]));
    });
  };
  walk('start', [], new Set(['start']));
  return out;
}

export async function follow(page: Page & { errors: string[] }, story: Story, path: (number | null)[], each?: () => Promise<void>) {
  let at = 'start';
  for (const i of path) {
    const node = story.nodes[at]!;
    const ringing = node.screen === 'ringing';
    if (ringing) await page.locator('#yes').waitFor();
    else if (node.choices.length) await page.locator('.opts button').nth(node.choices.length - 1).waitFor();
    else await page.locator('#off').waitFor();
    await each?.();
    if (i === null) {
      await page.click(ringing ? '#no' : '#off');
      // The red button on a second ringing screen is "let it ring", which is a choice.
      break;
    }
    await (ringing ? page.click(i === 0 ? '#yes' : '#no') : page.locator('.opts button').nth(i).click());
    at = node.choices[i]!.to ?? at;
  }
  await page.locator('.after.quiet').waitFor();
  expect(page.errors).toEqual([]);
}

/** The frame's promises, true on every screen. */
export async function sound(page: Page) {
  const found = await page.evaluate(() => ({
    wide: document.documentElement.scrollWidth - innerWidth,
    inputs: document.querySelectorAll('input,textarea,select,[contenteditable]').length,
    real: [...document.querySelectorAll('a[href^="tel:"]')].length,
    strip: document.querySelector('#strip p')?.textContent ?? '',
  }));
  expect(found.wide).toBeLessThanOrEqual(0);
  expect(found.inputs).toBe(0);
  expect(found.real).toBe(0);
  expect(found.strip.length).toBeGreaterThan(10);
  // Asked of the screen, not of the page: the strip and its Stop must be where an eye can see them.
  expect(await offScreen(page, '#strip p, #stop'), 'the practice strip and Stop are on the screen').toEqual([]);
}

/** Those of these that are not wholly on the screen, or lie under something that scrolls them away. */
export function offScreen(page: Page, selector: string): Promise<string[]> {
  return page.evaluate((selector) => [...document.querySelectorAll<HTMLElement>(selector)]
    .filter((el) => {
      const r = el.getBoundingClientRect();
      const inside = (top: number, bottom: number) => r.top >= top - 1 && r.bottom <= bottom + 1;
      if (!inside(0, innerHeight)) return true;
      for (let box = el.parentElement; box; box = box.parentElement) {
        if (getComputedStyle(box).overflowY === 'visible' || box === document.body || box === document.documentElement) continue;
        const b = box.getBoundingClientRect();
        if (!inside(b.top, b.bottom)) return true;
      }
      return false;
    })
    .map((el) => el.textContent ?? ''), selector);
}
