// Vẽ ảnh kênh bằng 3D. Cách dùng:
//   node brand/build.mjs <cuc|golem|tuoc|vet>          ảnh đại diện, logo, ảnh bìa với linh vật đó
//   node brand/build.mjs chon                          bảng bốn linh vật để chọn (mascots.jpg)
//   node brand/build.mjs vung <linh vật> <file ra>     ảnh bìa có khung vùng an toàn, để kiểm tra bằng mắt
// Cần bộ dựng của skill explainer-video ở ~/.cache/doorlessai/explainer-video (đặt EXPLAINER_ROOT để đổi chỗ).
import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';

const DIR = path.dirname(fileURLToPath(import.meta.url)), ENGINE = process.env.EXPLAINER_ROOT || path.join(os.homedir(), '.cache/doorlessai/explainer-video'), CON = ['cuc', 'golem', 'tuoc', 'vet'], [viec, a, b] = process.argv.slice(2);
if (!fs.existsSync(path.join(ENGINE, 'core/runtime/physical-world.js'))) { console.error(`Thiếu bộ dựng của skill explainer-video ở ${ENGINE}`); process.exit(1); }
if (![...CON, 'chon'].includes(viec) && !(viec === 'vung' && CON.includes(a) && b)) { console.error('Cách dùng ở đầu file.'); process.exit(2); }
const { chromium } = createRequire(import.meta.url)(path.join(ENGINE, 'node_modules/playwright-core'));
const TYPE = { '.html': 'text/html', '.js': 'text/javascript', '.ttf': 'font/ttf' };
const srv = http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname), root = /^\/(core|node_modules)\//.test(u) ? ENGINE : DIR, f = path.join(root, u);
  if (!f.startsWith(root + path.sep) || !fs.existsSync(f) || !fs.statSync(f).isFile()) { r.writeHead(404).end(); return; }
  r.writeHead(200, { 'content-type': TYPE[path.extname(f)] || 'application/octet-stream' }); fs.createReadStream(f).pipe(r);
}).listen(0, '127.0.0.1');
await new Promise(ok => srv.once('listening', ok));
const browser = await chromium.launch({ channel: 'chrome', args: ['--use-angle=metal', '--enable-webgl', '--ignore-gpu-blocklist'] }).catch(() => chromium.launch());
try {
  const page = await browser.newPage(), errs = []; page.on('pageerror', e => errs.push(e.message)); page.on('console', m => m.type() === 'error' && !/favicon/.test(m.location().url) && errs.push(m.text()));
  await page.goto(`http://127.0.0.1:${srv.address().port}/build.html`); await page.waitForFunction(() => window.READY, null, { timeout: 30000 }).catch(e => { throw new Error(errs.join('\n') || e.message); });
  const luu = async (n, f, ...k) => { const d = Buffer.from(await page.evaluate(([n, k]) => window.VE[n](...k), [n, k]), 'base64'); fs.writeFileSync(f, d); console.log(`${path.relative(process.cwd(), f)} (${Math.round(d.length / 1024)} KB)`); };
  if (viec === 'chon') await luu('mascots.jpg', path.join(DIR, 'mascots.jpg'));
  else if (viec === 'vung') await luu('banner.jpg', b, a, true);
  else for (const n of ['avatar.png', 'logo.png', 'logo-dark.png', 'banner.jpg']) await luu(n, path.join(DIR, n), viec);
  if (errs.length) { console.error(errs.join('\n')); process.exitCode = 1; }
} finally { await browser.close(); srv.close(); }
