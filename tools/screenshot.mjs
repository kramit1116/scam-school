// The README picture: the call, the ending and the replay, side by side. Run after `npm run build`.
import { chromium } from 'playwright';
import { serve } from './serve.mjs';

const server = await serve();
const browser = await chromium.launch();
const context = await browser.newContext({ viewport: { width: 390, height: 780 }, deviceScaleFactor: 2 });
await context.addInitScript(`localStorage.setItem('bahurupiya', JSON.stringify({ lang: 'hi', voice: false, seen: ['meenu', 'kadak'], props: [], gentle: false }))`);
const page = await context.newPage();
await page.goto(`${server.url}?hold`);
const shots = [];
const take = async () => shots.push((await page.screenshot()).toString('base64'));

await page.click('#library');
await page.click('#s-kadak');
await page.click('#yes');
await page.locator('.opts button').nth(1).click();
await page.getByRole('button', { name: /₹50,000/ }).waitFor();
await page.getByText('0:17').waitFor();
await take();
await page.click('#off');
await page.locator('.after.quiet.fallen').waitFor();
await page.waitForTimeout(2500);
await take();
await page.click('#see');
await page.waitForTimeout(800);
await take();

const frame = await context.newPage();
await frame.setViewportSize({ width: 1218, height: 812 });
await frame.setContent(`<body style="margin:0;background:#1f3a52;display:flex;gap:8px;padding:16px">${shots.map((s) => `<img width="390" height="780" src="data:image/png;base64,${s}">`).join('')}`);
await frame.screenshot({ path: 'docs/screenshot.png' });
await browser.close();
await server.close();
