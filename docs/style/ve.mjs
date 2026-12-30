// Vẽ các hình tĩnh trong nhap.html: node docs/style/ve.mjs [tên hình]
import fs from 'node:fs'; import http from 'node:http'; import os from 'node:os'; import path from 'node:path';
import { createRequire } from 'node:module'; import { fileURLToPath } from 'node:url';
const DIR = path.dirname(fileURLToPath(import.meta.url)), REPO = path.resolve(DIR, '../..'), ENGINE = process.env.EXPLAINER_ROOT || path.join(os.homedir(), '.cache/doorlessai/explainer-video'), { chromium } = createRequire(import.meta.url)(path.join(ENGINE, 'node_modules/playwright-core'));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => { const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), root = /^\/(core|node_modules)\//.test(u) ? ENGINE : REPO, f = path.join(root, u); if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404).end(); return; } r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r); }).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const b = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist'] }).catch(() => chromium.launch());
try {
  const p = await b.newPage(), errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type() === 'error' && !/favicon/.test(m.location().url) && errs.push(m.text()));
  await p.goto(`http://127.0.0.1:${srv.address().port}/docs/style/nhap.html`); await p.waitForFunction(() => window.READY, null, { timeout: 30000 }).catch(e => { throw new Error(errs.join('\n') || e.message); });
  for (const n of await p.evaluate(() => Object.keys(window.VE))) { if (process.argv[2] && n !== process.argv[2]) continue; const d = Buffer.from(await p.evaluate(n => window.VE[n]().toDataURL('image/jpeg', .92).split(',')[1], n), 'base64'); fs.writeFileSync(path.join(DIR, n), d); console.log(n, Math.round(d.length / 1024) + ' KB'); }
  if (errs.length) { console.error(errs.join('\n')); process.exitCode = 1; }
} finally { await b.close(); srv.close(); }
