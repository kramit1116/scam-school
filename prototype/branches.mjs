// node branches.mjs <out folder>: the paths that shoot.mjs does not take.
import { createRequire } from 'node:module';
import { execSync, spawn } from 'node:child_process';
let pw; const require = createRequire(import.meta.url);
try { pw = require('playwright'); } catch { pw = require(`${execSync('npm root -g').toString().trim()}/playwright`); }
const out = process.argv[2];
const srv = spawn('python3', ['-m', 'http.server', '8124', '-d', import.meta.dirname], { stdio: 'ignore' });
await new Promise((r) => setTimeout(r, 800));
const b = await pw.chromium.launch();
const open = async () => { const p = await b.newPage({ viewport: { width: 360, height: 640 } }); p.on('pageerror', (e) => console.log('ERROR', e)); await p.goto('http://localhost:8124/?lang=en'); return p; };
const h1 = (p) => p.locator('.words').innerText();
try {
  await Promise.all([
    (async () => { const p = await open(); await p.click('#go'); await p.click('#no'); await p.waitForTimeout(1600); console.log('refused:', await h1(p)); })(),
    (async () => { const p = await open(); await p.click('#go'); await p.click('#yes');
      await p.getByText('Pay ₹50,000').click({ timeout: 30000 }); await p.getByText('Not enough').waitFor(); await p.waitForTimeout(900); await p.click('#off'); await p.waitForTimeout(1600);
      console.log('paid:', await h1(p)); await p.screenshot({ path: `${out}/paid.png` }); })(),
    (async () => { const p = await open(); await p.click('#soft'); await p.click('#yes'); const t0 = Date.now();
      await p.getByText('one LAST chance').waitFor({ timeout: 60000 }); console.log(`did nothing: he gave another minute after ${Math.round((Date.now() - t0) / 1000)} s; clock ${await p.locator('.timer b').innerText()}`);
      await p.getByText('Nothing happened?').waitFor(); await p.screenshot({ path: `${out}/zero.png` }); })(),
  ]);
} finally { await b.close(); srv.kill(); }
