// SevaPath build: esbuild (client + server) and Tailwind CSS v4 via its compile API.
// Usage: node build.mjs            (production build into dist/)
import fs from 'node:fs';
import path from 'node:path';
import zlib from 'node:zlib';
import crypto from 'node:crypto';
import { createRequire } from 'node:module';

const ROOT = path.dirname(new URL(import.meta.url).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
// Resolve tools from local node_modules first, then a shared tool directory (used in the build sandbox).
const NODE_PATHS = [path.join(ROOT, 'node_modules'), process.env.SEVAPATH_TOOLS || '/opt/npm-tools/node_modules'].filter((p) => fs.existsSync(p));
const req = createRequire(path.join(NODE_PATHS[0] ?? ROOT, '_'));
const resolveTool = (name) => {
  for (const base of NODE_PATHS) {
    try { return createRequire(path.join(base, '_')).resolve(name); } catch {}
  }
  return req.resolve(name);
};
const esbuild = await import(resolveTool('esbuild'));
const twMod = await import(resolveTool('tailwindcss'));
const tailwind = twMod.compile ? twMod : twMod.default;

const OUT = path.join(ROOT, 'dist');
const PUB = path.join(OUT, 'public');
const ASSETS = path.join(PUB, 'assets');
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(ASSETS, { recursive: true });

const t0 = Date.now();

// 1) Client bundle
await esbuild.build({
  entryPoints: [path.join(ROOT, 'src/App.tsx')],
  outdir: ASSETS,
  entryNames: 'app',
  chunkNames: 'chunks/[name]-[hash]',
  splitting: true,
  bundle: true,
  minify: true,
  format: 'esm',
  target: ['es2020'],
  jsx: 'automatic',
  nodePaths: NODE_PATHS,
  define: { 'process.env.NODE_ENV': '"production"' },
  legalComments: 'none',
  charset: 'utf8',
  logLevel: 'warning',
});

// 2) Tailwind CSS: scan sources for class candidates, compile, minify
function walk(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? walk(path.join(dir, e.name)) : [path.join(dir, e.name)]));
}
const sources = [...walk(path.join(ROOT, 'src')), ...walk(path.join(ROOT, 'shared'))].filter((f) => /\.(tsx?|html)$/.test(f));
const candidates = new Set();
for (const f of sources) {
  for (const tok of fs.readFileSync(f, 'utf8').match(/[^\s"'`{}<>\\]+/g) ?? []) candidates.add(tok.replace(/[,;]$/, ''));
}
const twDir = path.dirname(resolveTool('tailwindcss/package.json'));
const cssIn = fs.readFileSync(path.join(ROOT, 'src/styles.css'), 'utf8');
const compiler = await tailwind.compile(cssIn, {
  base: path.join(ROOT, 'src'),
  loadStylesheet: async (id, base) => {
    const file = id === 'tailwindcss' ? path.join(twDir, 'index.css') : id.startsWith('tailwindcss/') ? path.join(twDir, id.slice('tailwindcss/'.length)) : path.resolve(base, id);
    return { path: file, base: path.dirname(file), content: fs.readFileSync(file, 'utf8') };
  },
});
const rawCss = compiler.build([...candidates]);
const { code: css } = await esbuild.transform(rawCss, { loader: 'css', minify: true });
fs.writeFileSync(path.join(ASSETS, 'app.css'), css);

// 3) HTML + static files
const hash = crypto.createHash('sha1').update(fs.readFileSync(path.join(ASSETS, 'app.js'))).update(css).digest('hex').slice(0, 10);
fs.writeFileSync(path.join(PUB, 'index.html'), fs.readFileSync(path.join(ROOT, 'src/index.html'), 'utf8').replaceAll('__BUILD__', hash));
for (const f of fs.readdirSync(path.join(ROOT, 'public'))) fs.copyFileSync(path.join(ROOT, 'public', f), path.join(PUB, f));

// 4) Pre-compress for low-bandwidth delivery
for (const f of walk(PUB)) {
  if (/\.(js|css|html|svg)$/.test(f)) fs.writeFileSync(f + '.gz', zlib.gzipSync(fs.readFileSync(f), { level: 9 }));
}

// 5) Server bundle (zod + shared logic bundled in; runs on plain Node 18+)
await esbuild.build({
  entryPoints: [path.join(ROOT, 'server/index.ts')],
  outfile: path.join(OUT, 'server.cjs'),
  bundle: true,
  platform: 'node',
  format: 'cjs',
  target: ['node18'],
  nodePaths: NODE_PATHS,
  logLevel: 'warning',
});

const kb = (f) => (fs.statSync(f).size / 1024).toFixed(1) + ' KB';
console.log(`Built in ${Date.now() - t0} ms`);
console.log(`  app.js  ${kb(path.join(ASSETS, 'app.js'))} (gzip ${kb(path.join(ASSETS, 'app.js.gz'))})`);
console.log(`  app.css ${kb(path.join(ASSETS, 'app.css'))} (gzip ${kb(path.join(ASSETS, 'app.css.gz'))})`);
console.log(`  server  ${kb(path.join(OUT, 'server.cjs'))}`);
