// node shoot.mjs <out folder>: plays the prototype and takes pictures of each beat.
import { createRequire } from 'node:module';
import { execSync, spawn } from 'node:child_process';
let pw; const require = createRequire(import.meta.url);
try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const out = process.argv[2];
const srv = spawn('python3', ['-m', 'http.server', '8123', '-d', import.meta.dirname], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const b = await pw.chromium.launch();
const problems = [];
try {
  await Promise.all([['hi', 390, 844, 'hi', 1], ['en', 360, 640, 'en', 1], ['wide', 1440, 900, 'en', 1], ['big', 360, 640, 'hi', 2]].map(async ([name, w, h, lang, zoom]) => {
    const p = await b.newPage({ viewport: { width: w, height: h } });
    p.on('pageerror', (e) => problems.push(`${name}: ${e}`));
    p.on('response', (r) => r.status() > 399 && !r.url().includes('favicon') && problems.push(`${name}: ${r.url()}`));
    const snap = async (s) => {
      await p.screenshot({ path: `${out}/${name}-${s}.png` });
      const over = await p.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      if (over > 0) problems.push(`${name}-${s}: ${over}px too wide`);
      const off = await p.evaluate(() => { const r = document.querySelector('#off')?.getBoundingClientRect(); return r ? Math.round(r.bottom - innerHeight) : 0; });
      if (off > 0) problems.push(`${name}-${s}: hang up button ${off}px below the fold`);
    };
    await p.goto(`http://localhost:8123/?lang=${lang}`);
    if (zoom === 2) await p.addStyleTag({ content: 'html{font-size:36px}' });
    await snap('1-intro');
    await p.click('#go'); await p.waitForTimeout(300); await snap('2-ring');
    await p.click('#yes'); await p.waitForTimeout(1400); await snap('3-first');
    await p.locator('.opts button').nth(1).click({ timeout: 15000 });
    await p.locator('.timer:visible').waitFor(); await p.waitForTimeout(700); await snap('4-timer');
    await p.locator('.opts button').first().waitFor(); await snap('5-choice');
    await p.click('#off'); await p.waitForTimeout(500); await snap('6-silence');
    await p.waitForTimeout(1700); await snap('7-line');
    await p.waitForTimeout(650); await snap('7b-falling'); await p.waitForTimeout(2400); await snap('8-fallen');

    await p.click('#see'); await p.screenshot({ path: `${out}/${name}-9-replay.png`, fullPage: true });
    await p.close();
  }));
} finally { await b.close(); srv.kill(); }
console.log(problems.join('\n') || 'no problems');
