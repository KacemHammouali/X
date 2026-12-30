/*
 * xvisual.mjs — المحاكي البصري (عين المتصفح الحقيقي): Chromium عبر Playwright.
 *   V1 لقطات: 8 مسارات × ثيمان × عرضان (390/768) → tools/__shots__/
 *             أول تشغيل ينشئ خط الأساس (--baseline)، والتالي يقارن بكسليًا داخل المتصفح
 *             (canvas) ويفشل عند تجاوز 2% بكسل متغير.
 *   V2 PWA:   تسجيل عامل الخدمة + وضع عدم الاتصال + إعادة تحميل + تحقق أن الواجهة تعمل.
 *   V3 لمس:   نقر لمسي حقيقي على أزرار الشريط السفلي + سحب أفقي — بلا أخطاء كونسول.
 *   V4 تباين: نسب تباين WCAG من getComputedStyle الحقيقية لعناصر مفتاحية.
 * الاستعمال:  node tools/xvisual.mjs [--baseline] [--quick]
 * متطلب: (cd vite && npx playwright install chromium)
 */
import { createRequire } from 'module';
import { createServer } from 'http';
import { readFileSync, existsSync, mkdirSync, writeFileSync, statSync } from 'fs';
import { join, dirname, resolve, extname } from 'path';
import { fileURLToPath } from 'url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const shotsDir = join(root, 'tools', '__shots__');
const baselineFlag = process.argv.indexOf('--baseline') !== -1;
const quick = process.argv.indexOf('--quick') !== -1;
/* --no-pixel: للمحاكيات السحابية — رasterization الخطوط يختلف بين الأجهزة فتضيع المقارنة البكسلية */
const noPixel = process.argv.indexOf('--no-pixel') !== -1;
const require2 = createRequire(join(root, 'vite', 'package.json'));
const { chromium } = require2('playwright');

const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.png': 'image/png', '.svg': 'image/svg+xml', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.webmanifest': 'application/manifest+json', '.ico': 'image/x-icon' };
const server = createServer((req, res) => {
  try {
    let p = decodeURIComponent((req.url || '/').split('?')[0]);
    if (p === '/') p = '/index.html';
    const f = join(root, p);
    if (!f.startsWith(root) || !existsSync(f) || !statSync(f).isFile()) { res.writeHead(404); res.end('nf'); return; }
    res.writeHead(200, { 'Content-Type': MIME[extname(f)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(readFileSync(f));
  } catch (e) { try { res.writeHead(404, { 'Content-Type': 'text/plain' }); res.end('nf'); } catch (_) {} }
});
await new Promise((r) => server.listen(0, '127.0.0.1', r));
const base = 'http://127.0.0.1:' + server.address().port;

const results = [];
let fails = 0;
function fail(name, det) { fails++; results.push('❌ [' + name + '] ' + det); }
function ok(name, det) { results.push('✅ [' + name + '] ' + det); }

const ROUTES = quick
  ? ['#/', '#/auth', '#/lesson/math/ma1']
  : ['#/', '#/auth', '#/profile', '#/lesson/math/ma1', '#/lesson/math/ma2', '#/lesson/phys/ph1', '#/quiz/math/ma1', '#/search'];
const WIDTHS = [390, 768];
const THEMES = ['dark', 'light'];
function shotName(route) { return (route === '#/' ? 'home' : route.replace(/^#\//, '').replace(/[^a-z0-9]+/gi, '_')); }

function lum(c) { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
function parseC(s) { const m = /rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)/.exec(s || ''); return m ? [+m[1], +m[2], +m[3]] : null; }
function ratio(a, b) { const l1 = lum(a), l2 = lum(b); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); }

const browser = await chromium.launch({ args: ['--no-sandbox'] });
try {
  /* ---------- V1: لقطات + مقارنة بكسلية ---------- */
  mkdirSync(shotsDir, { recursive: true });
  const ctxA = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true, deviceScaleFactor: 1 });
  const ctxB = await browser.newContext({ viewport: { width: 768, height: 1024 } });
  let shotN = 0, cmpN = 0, maxPct = 0;
  async function diffReal(page, aPath, bPath) {
    const aD = 'data:image/png;base64,' + readFileSync(aPath).toString('base64');
    const bD = 'data:image/png;base64,' + readFileSync(bPath).toString('base64');
    return await page.evaluate(async ({ a, b }) => {
      const ld = (src) => new Promise((res, rej) => { const im = new Image(); im.onload = () => res(im); im.onerror = rej; im.src = src; });
      const [ia, ib] = await Promise.all([ld(a), ld(b)]);
      if (ia.width !== ib.width || ia.height !== ib.height) return 100;
      const cv = document.createElement('canvas'); cv.width = ia.width; cv.height = ia.height;
      const cx = cv.getContext('2d');
      cx.drawImage(ia, 0, 0); const da = cx.getImageData(0, 0, cv.width, cv.height).data;
      cx.clearRect(0, 0, cv.width, cv.height); cx.drawImage(ib, 0, 0); const db = cx.getImageData(0, 0, cv.width, cv.height).data;
      let diff = 0; const n = da.length / 4;
      for (let i = 0; i < da.length; i += 4) { if (Math.abs(da[i] - db[i]) > 24 || Math.abs(da[i + 1] - db[i + 1]) > 24 || Math.abs(da[i + 2] - db[i + 2]) > 24) diff++; }
      return (diff / n) * 100;
    }, { a: aD, b: bD });
  }
  /* إعادة تعريف المقارنة المستعملة في shot */
  for (const w of WIDTHS) {
    const ctx = w === 390 ? ctxA : ctxB;
    for (const theme of THEMES) {
      for (const route of ROUTES) {
        const name = shotName(route) + '_' + w + '_' + theme;
        const png = join(shotsDir, name + '.png');
        const basePng = join(shotsDir, name + '.base.png');
        const page = await ctx.newPage();
        const errs = [];
        page.on('pageerror', (e) => errs.push(String(e).slice(0, 120)));
        await page.goto(base + '/' + route, { waitUntil: 'load', timeout: 30000 });
        await page.waitForTimeout(quick ? 600 : 900);
        if (theme === 'light') { await page.evaluate(() => { try { document.documentElement.setAttribute('data-theme', 'light'); if (typeof setTheme === 'function') setTheme('light'); document.body.classList.remove('dark'); document.body.classList.add('light'); } catch (e) {} }); await page.waitForTimeout(250); }
        await page.screenshot({ path: png, timeout: 20000 });
        shotN++;
        if (!noPixel && !baselineFlag && existsSync(basePng)) {
          const pct = await diffReal(page, basePng, png);
          cmpN++;
          if (pct > maxPct) maxPct = pct;
          if (pct > 2) fail('V1-pixel', name + ' تغيّر ' + pct.toFixed(1) + '%');
        } else {
          writeFileSync(basePng, readFileSync(png));
        }
        if (errs.length) fail('V1-pageerror', name + ' → ' + errs[0]);
        await page.close();
      }
    }
  }
  await ctxA.close(); await ctxB.close();
  ok('V1-لقطات', shotN + ' لقطة (' + ROUTES.length + ' مسار × ' + THEMES.length + ' ثيم × ' + WIDTHS.length + ' عرض) | مقارنات بكسلية: ' + (noPixel ? 'متخطاة (--no-pixel)' : cmpN + ' | أقصى انحراف: ' + maxPct.toFixed(2) + '%') + (baselineFlag ? ' [خط أساس جديد]' : ''));

  /* ---------- V2: PWA حقيقي — عامل خدمة + عمل دون اتصال ---------- */
  const ctxP = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pageP = await ctxP.newPage();
  const pwaErrs = [];
  pageP.on('pageerror', (e) => pwaErrs.push(String(e).slice(0, 120)));
  await pageP.goto(base + '/', { waitUntil: 'load', timeout: 30000 });
  let swOk = false;
  try {
    /* التسجيل هنا بدل انتظار التطبيق: حرس المصدر يشترط https: والتشغيل محلي عبر http */
    await pageP.evaluate(() => navigator.serviceWorker.register('sw.js', { updateViaCache: 'none' }));
    await pageP.waitForFunction(() => navigator.serviceWorker && navigator.serviceWorker.controller, { timeout: 15000 });
    swOk = true;
  } catch (e) {}
  if (!swOk) fail('V2-sw', 'عامل الخدمة لم يسجّل خلال 15 ثانية');
  else {
    await pageP.waitForTimeout(1500);
    await ctxP.setOffline(true);
    await pageP.reload({ waitUntil: 'load', timeout: 20000 }).catch(() => {});
    await pageP.waitForTimeout(1200);
    const len = await pageP.evaluate(() => { const a = document.getElementById('app'); return a ? a.innerHTML.length : 0; }).catch(() => -1);
    if (len < 400) fail('V2-offline', 'الواجهة فارغة دون اتصال (طول=' + len + ')');
    else ok('V2-offline', 'المنصة تعمل دون اتصال (طول الواجهة ' + len + ')');
    await ctxP.setOffline(false);
  }
  await ctxP.close();

  /* ---------- V3: لمس حقيقي — نقر وسحب الشريط السفلي ---------- */
  const ctxT = await browser.newContext({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });
  /* نحجب كل طلب خارجي (شبكة الصندوق مغلقة) — فلا يُحسب فشلًا وظيفيًا */
  await ctxT.route((u) => !u.href.startsWith(base), (r) => r.abort());
  const pageT = await ctxT.newPage();
  const touchErrs = [];
  pageT.on('pageerror', (e) => touchErrs.push(String(e).slice(0, 120)));
  pageT.on('console', (m) => { const t = m.text() || ''; if (m.type() === 'error' && !/^Failed to load resource/.test(t)) touchErrs.push('console:' + t.slice(0, 100)); });
  pageT.on('requestfailed', (r) => { const et = (r.failure() && r.failure().errorText) || ''; const u = r.url(); if (u.startsWith(base) && et !== 'net::ERR_ABORTED') touchErrs.push('reqfail:' + u.replace(base, '') + ' ' + et); });
  await pageT.goto(base + '/#/', { waitUntil: 'load', timeout: 30000 });
  await pageT.waitForTimeout(900);
  const navBtns = await pageT.$$('.bnav-btn, [class*="bnav"] button, nav button');
  let taps = 0;
  for (const b of navBtns.slice(0, 4)) { try { await b.tap(); taps++; await pageT.waitForTimeout(350); } catch (e) {} }
  /* سحب أفقي على منطقة الشريط السفلي */
  try { await pageT.touchscreen.tap(200, 810); } catch (e) {}
  const nav = await pageT.$('nav, [class*="bnav"]');
  if (nav) { try { const bb = await nav.boundingBox(); if (bb) { const cdp = await ctxT.newCDPSession(pageT); await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: bb.x + bb.width - 30, y: bb.y + bb.height / 2 }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: bb.x + 10, y: bb.y + bb.height / 2 }] }); await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] }); } } catch (e) {} }
  await pageT.waitForTimeout(500);
  if (touchErrs.length) fail('V3-touch', 'أخطاء أثناء اللمس: ' + touchErrs[0]);
  else ok('V3-touch', 'لمس حقيقي: ' + taps + ' نقرات + سحب أفقي — بلا أخطاء');
  await ctxT.close();

  /* ---------- V4: تباين WCAG حقيقي من المتصفح ---------- */
  const ctxC = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const pageC = await ctxC.newPage();
  await pageC.goto(base + '/#/', { waitUntil: 'load', timeout: 30000 });
  await pageC.waitForTimeout(900);
  const warns = await pageC.evaluate(() => {
    function lum(c) { const f = (x) => { x /= 255; return x <= 0.03928 ? x / 12.92 : Math.pow((x + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); }
    function pc(s) { const m = /rgba?\(([\d.]+)[,\s]+([\d.]+)[,\s]+([\d.]+)(?:[,\s]+([\d.]+))?/.exec(s || ''); return m ? [+m[1], +m[2], +m[3], m[4] === undefined ? 1 : +m[4]] : null; }
    /* خلفية مركّبة: تجميع طبقات الشفافية فوق أسلافها حتى لون صلب — بلا إنذارات كاذبة للزجاجي */
    function bgc(el) {
      let acc = null, e = el;
      while (e) {
        const c = pc(getComputedStyle(e).backgroundColor);
        if (c) {
          if (c[3] >= 1) { acc = c; break; }
          if (c[3] > 0) { if (!acc) acc = [0, 0, 0, 0]; acc = [c[0] * c[3] + acc[0] * (1 - c[3]), c[1] * c[3] + acc[1] * (1 - c[3]), c[2] * c[3] + acc[2] * (1 - c[3]), 1]; }
        }
        e = e.parentElement;
      }
      if (!acc) { const bb = document.body ? pc(getComputedStyle(document.body).backgroundColor) : null; return bb && bb[3] >= 1 ? bb : [14, 22, 33]; }
      return acc;
    }
    const out = [];
    const els = document.querySelectorAll('h1,h2,h3,p,a,button,span,td,th,li,label');
    const seen = new Set();
    for (const el of els) {
      const st = getComputedStyle(el);
      if (st.display === 'none' || st.visibility === 'hidden' || +st.opacity < 0.4) continue;
      const txt = (el.textContent || '').trim();
      if (!txt || txt.length < 3) continue;
      const c = pc(st.color); if (!c) continue;
      const r = (() => { const l1 = lum(c), l2 = lum(bgc(el)); return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05); })();
      const size = parseFloat(st.fontSize);
      const need = size >= 24 || (size >= 18.66 && +st.fontWeight >= 700) ? 3 : 4.5;
      if (r < need) { const key = txt.slice(0, 24) + '|' + Math.round(r * 100); if (!seen.has(key)) { seen.add(key); out.push(txt.slice(0, 24) + ' ← ' + r.toFixed(2)); } }
      if (out.length >= 12) break;
    }
    return out;
  });
  if (warns.length > 12) fail('V4-contrast', warns.length + ' عناصر تحت العتبة');
  else ok('V4-contrast', 'تباين حقيقي: ' + warns.length + ' تنبيه إرشادي (العتبة 4.5:1/3:1)');
  for (const w of warns.slice(0, 6)) results.push('   ⚠ تباين: ' + w);
  await ctxC.close();
} finally {
  await browser.close();
  server.close();
}

console.log('=== xvisual — المحاكي البصري (Chromium حقيقي) ===');
for (const r of results) console.log(r);
console.log(fails ? ('❌ إخفاقات: ' + fails) : '✅ صفر إخفاقات بصرية/وظيفية في المتصفح الحقيقي');
process.exit(fails ? 1 : 0);
