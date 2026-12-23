// Writes the measured numbers to results/. Run `npm run measure` after a build.
import { readdirSync, readFileSync, statSync, writeFileSync } from 'node:fs';
import { gzipSync } from 'node:zlib';
import { explore } from '../src/core/bot.ts';
import { linesOf } from '../src/core/engine.ts';
import { reading } from '../src/core/reading.ts';
import { allStories } from '../src/core/stories.ts';

const write = (name: string, data: unknown) => writeFileSync(`results/${name}.json`, `${JSON.stringify(data, null, 2)}\n`);

write('stories', allStories.map((s) => ({
  ...explore(s),
  scamLines: s.kind === 'scam' ? new Set(linesOf(s).filter((l) => !l.note).map((l) => l.k)).size : 0,
})));

write('reading', { measure: 'words per sentence, over every string on screen', hi: reading('hi'), en: reading('en') });

const walk = (dir: string): string[] => readdirSync(dir).flatMap((f) => (statSync(`${dir}/${f}`).isDirectory() ? walk(`${dir}/${f}`) : [`${dir}/${f}`]));
// Everything the service worker fetches on the first visit, which is everything that is built.
const files = walk('dist').sort().map((f) => ({ file: f.slice(5).replace(/-[\w-]{8}(?=\.\w+$)/, ''), bytes: statSync(f).size, gzip: gzipSync(readFileSync(f)).length }));
const sum = (k: 'bytes' | 'gzip') => files.reduce((n, f) => n + f[k], 0);
write('weight', { budgetBytes: 450000, bytes: sum('bytes'), gzipBytes: sum('gzip'), files });
console.log(`weight ${sum('bytes')} bytes (${sum('gzip')} gzipped)`);
