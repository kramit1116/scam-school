import { createHash } from 'node:crypto';
import { readdirSync, readFileSync } from 'node:fs';
import { defineConfig, type Plugin } from 'vite';

/** A small service worker that holds the whole game, so it plays with no network after one visit. */
function offline(): Plugin {
  return {
    name: 'offline',
    apply: 'build',
    generateBundle(_, bundle) {
      const extra = readdirSync('public');
      const files = ['./', ...Object.keys(bundle).filter((f) => f !== 'index.html'), ...extra].sort();
      const hash = createHash('sha256');
      for (const f of Object.values(bundle)) hash.update(f.type === 'chunk' ? f.code : f.source);
      for (const f of extra) hash.update(readFileSync(`public/${f}`));
      const source = readFileSync('src/sw.js', 'utf8')
        .replace('__VERSION__', hash.digest('hex').slice(0, 12))
        .replace('__FILES__', JSON.stringify(files));
      this.emitFile({ type: 'asset', fileName: 'sw.js', source });
    },
  };
}

export default defineConfig({
  base: './',
  plugins: [offline()],
  build: { assetsInlineLimit: 0, target: 'es2020' },
});
