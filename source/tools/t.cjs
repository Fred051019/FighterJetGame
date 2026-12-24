// node t.cjs OUT W H script.js : opens the page without its own frame loop and runs the script
const { chromium } = require('/opt/node22/lib/node_modules/playwright'); const http = require('http'), fs = require('fs'), path = require('path');
const [, , out, W, H, scr, q = 'medium'] = process.argv; fs.mkdirSync(out, { recursive: true });
const T = { html: 'text/html', js: 'text/javascript', css: 'text/css', json: 'application/json', jpg: 'image/jpeg', png: 'image/png', mp3: 'audio/mpeg' };
(async () => {
  const s = http.createServer((r, a) => { const f = path.join(__dirname, '../site', decodeURIComponent(r.url.split('?')[0]).replace(/\/$/, '/index.html')); fs.readFile(f, (e, d) => { a.writeHead(e ? 404 : 200, { 'content-type': T[f.split('.').pop()] || 'application/octet-stream' }); a.end(d); }); }).listen(0); const port = s.address().port;
  const b = await chromium.launch({ args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] }), c = await b.newContext({ viewport: { width: +W, height: +H }, deviceScaleFactor: 1, hasTouch: true, isMobile: true, locale: 'zh-TW' }), p = await c.newPage();
  p.on('console', m => { if (['error', 'warning'].includes(m.type()) && !/GPU stall|program not valid|GL Driver|swiftshader/i.test(m.text())) console.log(m.type(), m.text().slice(0, 900)); }); p.on('pageerror', e => console.log('PAGEERROR', e.stack.slice(0, 700)));
  await p.goto(`http://localhost:${port}/?still=1&q=${q}`); await p.waitForFunction(() => window.VD?.mode === 'menu', null, { timeout: 60000 }); await p.waitForTimeout(800);
  const shot = async n => { await p.evaluate(() => VD.render(0.0001)); await p.screenshot({ path: `${out}/${n}.jpg`, type: 'jpeg', quality: 80, timeout: 90000 }); };
  const begin = async (m, k) => { await p.evaluate(async ([m, k]) => { VD.set.mission = m; VD.set.jet = k; await VD.start(); }, [m, k]); await p.waitForTimeout(500); };
  try { await require(path.resolve(scr))({ p, shot, begin, c }); } catch (e) { console.log('FAIL', e.message.slice(0, 600)); } await b.close(); s.close();
})();
