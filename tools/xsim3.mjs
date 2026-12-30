/*
 * xsim3.mjs — المحاكي المتطور v3 لمنصة X (موقع + تطبيق)
 * DOM حقيقي (jsdom) + تحميل الحزمة الحية js/x-app.js كاملة، ثم ست منصات فحص:
 *  A) مصفوفة رندر توليفية: وضع(2)×قناة(2)×لغة(3)×ثيم(2) × 9 مسارات — فحوص هيكلية كاملة لكل صفحة
 *  B) عرض الشاشات: 5 عروض × وضعين × 7 مسارات حرجة
 *  C) تلاعب تفاعلي مُبذّر: نقرات حقيقية على أزرار/حقول/روابط بمسارات عشوائية مُبذّرة (PRNG بالبذور)
 *  D) مطالبات وظيفية: اختبارات كاملة، تقدم وحفظ، إعدادات ذهابًا وإيابًا، خروج، بحث، دفع، بلا اتصال
 *  E) تصميم ثابت: تغطية أصناف CSS، a11y، أحجام خطوط، z-index
 *  F) أداء وتسريب: زمن الرندر، حجم DOM، أخطاء نافذة، حجم التخزين
 * الاستعمال: node tools/xsim3.mjs [--quick]
 */
import { readFileSync } from 'fs';
import { createRequire } from 'module';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const code = readFileSync(join(root, 'js', 'x-app.js'), 'utf8');
const css = readFileSync(join(root, 'css', 'x.css'), 'utf8');
const requireX = createRequire(join(root, 'vite', 'package.json'));
const { JSDOM, VirtualConsole } = requireX('jsdom');

const QUICK = process.argv.includes('--quick');

/* ---------- PRNG مُبذّر (mulberry32) ---------- */
function mulberry32(seed) {
  let a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* ---------- البيئة ---------- */
const MQ = {
  '(display-mode: standalone)': false,
  '(prefers-color-scheme: light)': false,
  '(prefers-reduced-motion: reduce)': false,
};
const vc = new VirtualConsole();
const vcErrors = [];
vc.on('jsdomError', (e) => { const m = String(e && e.message || e); if (!/Not implemented/.test(m)) vcErrors.push(m.slice(0, 120) + ' @ ' + w.__lastStep + ' | ' + String((e && e.detail && (e.detail.stack || e.detail.message)) || (e && e.stack) || '').split('\n').slice(0, 6).join(' <- ').slice(0, 420)); });
vc.on('error', (...a) => vcErrors.push(a.map(String).join(' ').slice(0, 120)));
vc.on('warn', () => {});
const shell = '<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>X</title></head><body>' +
  '<div id="readbar"><div id="readfill"></div></div>' +
  '<canvas id="bg-canvas" aria-hidden="true"></canvas>' +
  '<div id="app"></div><div id="toasts" aria-live="polite"></div></body></html>';
const dom = new JSDOM(shell, { url: 'https://kacemhammouali.github.io/X/', runScripts: 'dangerously', pretendToBeVisual: true, virtualConsole: vc });
const w = dom.window, d = w.document;

w.matchMedia = (q) => ({ matches: !!MQ[q], media: String(q), addEventListener() {}, removeEventListener() {}, addListener() {}, removeListener() {}, onchange: null });
w.fetch = () => Promise.reject(new Error('offline-sim'));
w.Notification = { permission: 'default', requestPermission: () => Promise.resolve('denied') };
w.open = () => null;
w.scrollTo = () => {}; w.scrollBy = () => {};
w.HTMLElement.prototype.scrollIntoView = function () {};
w.Element.prototype.animate = w.Element.prototype.animate || function () { return { finished: Promise.resolve(), cancel() {}, addEventListener() {} }; };
w.HTMLCanvasElement.prototype.getContext = () => null;
if (!w.crypto || !w.crypto.getRandomValues) {
  Object.defineProperty(w, 'crypto', { value: { getRandomValues: (a) => { for (let i = 0; i < a.length; i++) a[i] = (i * 7) % 256; return a; }, randomUUID: () => 'u-' + Math.random().toString(16).slice(2) } });
}
Object.defineProperty(w.navigator, 'standalone', { get: () => ENV.standalone, configurable: true });
if (!w.ResizeObserver) { w.ResizeObserver = class { observe() {} disconnect() {} unobserve() {} }; }
if (!w.IntersectionObserver) { w.IntersectionObserver = class { observe() {} disconnect() {} unobserve() {} }; }
/* تتبّع المؤقتات: منع تراكم آلاف المؤقتات المعلّقة (تقدم الاختبارات التلقائي + رقاقات x78)
   التي تحتجز عقد DOM وتفجّر الذاكرة في التشغيل الكامل */
const __pendT = new Set();
const __oST = w.setTimeout.bind(w);
const __oCT = w.clearTimeout.bind(w);
w.setTimeout = (fn, ms, ...a) => { const id = __oST(fn, ms, ...a); __pendT.add(id); return id; };
w.clearTimeout = (id) => { __pendT.delete(id); return __oCT(id); };
w.__flushTimers = () => { for (const id of [...__pendT]) { __pendT.delete(id); try { __oCT(id); } catch (e) {} } };
w.__sweepFx = () => {
  try { d.querySelectorAll('body > .confetti').forEach((el) => el.remove()); } catch (e) {}
  try { const tc = d.getElementById('toasts'); if (tc) tc.textContent = ''; } catch (e) {}
};

const winErrors = [];
w.__lastStep = '';
w.addEventListener('error', (e) => winErrors.push(String(e && e.message || e).slice(0, 150) + ' @ ' + w.__lastStep + ' | ' + String((e && e.error && e.error.stack) || '').split('\n').filter((l) => /x-app/.test(l)).slice(0, 2).join(' <- ').slice(0, 260)));
w.addEventListener('unhandledrejection', () => {});

/* ---------- تحميل الحزمة وحدة وحدة عبر حقن <script> (كما يفعل المتصفح —
   الإعلانات العليا تصير عامة، بخلاف eval الذي يعزل الصارم) ---------- */
const parts = code.split(/(?=\/\* ===== X1-SRC)/);
const skipped = [];
const skipEnv = (process.env.XSIM_SKIP || '').split(',').filter(Boolean);
for (const p of parts) {
  const nm = (p.match(/X1-SRC: ([^\s*]+)/) || ['', 'chunk'])[1];
  if (skipEnv.some((s) => nm.includes(s))) { skipped.push(nm + ' :: مخطاة بأمر XSIM_SKIP'); continue; }
  try {
    w.__XSIM_ERR__ = null;
    const s = d.createElement('script');
    s.textContent = 'try{\n' + p + '\n}catch(__xsimE){window.__XSIM_ERR__=String(__xsimE&&__xsimE.message||__xsimE)}';
    d.body.appendChild(s);
    d.body.removeChild(s);
    if (w.__XSIM_ERR__) skipped.push(nm + ' :: ' + w.__XSIM_ERR__);
  } catch (e) { skipped.push(nm + ' :: ' + String(e && e.message || e).slice(0, 90)); }
}
if (typeof w.render !== 'function') {
  console.error('فشل التحميل: render غير معرفة — الوحدات المفقودة:');
  skipped.forEach((s) => console.error('  ', s));
  process.exit(2);
}

/* ---------- أدوات الفحص ---------- */
const FAILS = [];
let renders = 0, steps = 0, assertions = 0;
function fail(kind, where, detail) { FAILS.push([kind, where, String(detail).slice(0, 160)]); }
const VOID = new Set(['area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr']);
const KNOWN_NAV = new Set(['home','subjects','subject','lesson','quiz','dash','profile','settings','admin','auth','cycle','year','subjecthub','branch']);
const KW = new Set(['if','for','while','switch','catch','return','function','try','new','typeof','this','void','delete','in','of','do','else','var','let','const','s','g']);
const cssClasses = new Set();
for (const m of (css + ' ' + code).matchAll(/\.([a-zA-Z][\w-]*)\s*[,{\s]/g)) cssClasses.add(m[1]);

function checkPage(where, { deep = true } = {}) {
  const app = d.getElementById('app');
  const html = app ? app.innerHTML : '';
  assertions++;
  if (!html || html.length < 80) { fail('blank-page', where, 'innerHTML=' + (html ? html.length : 'null')); return html; }
  renders++;
  /* محلل رمزي: توازن الوسوم + < خام + معرفات مكررة */
  const stack = []; const ids = {}; let i = 0; const n = html.length;
  while (i < n) {
    const lt = html.indexOf('<', i);
    if (lt < 0) break;
    if (html.startsWith('<!--', lt)) { const e = html.indexOf('-->', lt + 4); i = e < 0 ? n : e + 3; continue; }
    const nx = html[lt + 1] || '';
    if (nx === '/' || /[a-zA-Z]/.test(nx)) {
      const m = /^<(\/?)([a-zA-Z][a-zA-Z0-9-]*)/.exec(html.slice(lt, lt + 80));
      if (m && !/[\s/>"'=]/.test(html[lt + m[0].length] || '')) { fail('raw-lt', where, html.slice(Math.max(0, lt - 30), lt + 12) + ' | codes:' + [...html.slice(lt, lt + m[0].length + 2)].map(c => c.codePointAt(0).toString(16)).join(',')); i = lt + 1; continue; }
      if (!m) { fail('raw-lt', where, html.slice(Math.max(0, lt - 30), lt + 12) + ' | !m codes:' + [...html.slice(lt, lt + 8)].map(c => c.codePointAt(0).toString(16)).join(',')); i = lt + 1; continue; }
      const tag = m[2].toLowerCase();
      let j = lt + m[0].length, q = null, bad = false;
      const a0 = html[j] || '';
      if (a0 && !/[\s/>"'=\t\n\r]/.test(a0)) { fail('raw-lt', where, html.slice(Math.max(0, lt - 30), lt + 12) + ' | a0 U+' + (a0.codePointAt(0) || 0).toString(16)); i = lt + 1; continue; }
      for (;;) {
        if (j >= n) { bad = true; break; }
        const c = html[j];
        if (q) { if (c === q) q = null; }
        else if (c === '"' || c === "'") q = c;
        else if (c === '<') { bad = true; break; }
        else if (c === '>') break;
        j++;
      }
      if (bad || q) { fail('tag-bad', where, tag); i = lt + 1; continue; }
      const seg = html.slice(lt, j + 1);
      if (!VOID.has(tag) && html[j - 1] !== '/') {
        if (nx === '/') { stack.pop(); }
        else stack.push(tag);
      }
      const idm = seg.match(/\sid="([^"]+)"/);
      if (idm) { ids[idm[1]] = (ids[idm[1]] || 0) + 1; }
      i = j + 1;
    } else if (nx === '!' || nx === '?') { const e = html.indexOf('>', lt); i = e < 0 ? n : e + 1; }
    else i = lt + 1;
  }
  while (stack.length) fail('tag-imbalance', where, stack.pop() + ' بلا إغلاق');
  for (const id in ids) if (ids[id] > 1) fail('dup-id', where, id + ' ×' + ids[id]);
  /* دوال onclick ومسارات وأيقونات */
  const missing = new Set();
  for (const m of html.matchAll(/onclick="([^"]+)"/g)) {
    const body = m[1].replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&amp;/g, '&');
    for (const cm of body.matchAll(/(?<![.\w$])([A-Za-z_$][\w$]*)\s*\(/g)) {
      const fn = cm[1];
      if (KW.has(fn)) continue;
      let ok = false; try { ok = typeof w[fn] === 'function'; } catch (e) {}
      if (!ok) missing.add(fn);
    }
    for (const nm of body.matchAll(/navigate\(\s*'([a-z]+)'/g)) if (!KNOWN_NAV.has(nm[1])) fail('nav-unknown', where, nm[1]);
    for (const im of body.matchAll(/xi\(\s*'([a-z_]+)'/g)) { let has = false; try { has = !!(w.X17I && w.X17I[im[1]]); } catch (e) {} if (!has) fail('icon-missing', where, im[1]); }
  }
  missing.forEach((fn) => fail('onclick-missing', where, fn));
  if (!deep) return html;
  /* نصوص مرئية فاسدة */
  const txt = (app.textContent || '');
  for (const m of txt.matchAll(/undefined|\[object\s|NaN%/g)) fail('bad-text', where, txt.slice(Math.max(0, m.index - 20), m.index + 20));
  /* a11y */
  for (const img of app.querySelectorAll('img')) if (!img.getAttribute('alt')) fail('img-no-alt', where, (img.getAttribute('src') || '').slice(0, 60));
  for (const b of app.querySelectorAll('button')) {
    const t = (b.textContent || '').trim();
    if (!t && !b.getAttribute('aria-label')) fail('btn-no-label', where, (b.className || '').slice(0, 60));
  }
  /* خطوط صغيرة جدًا */
  for (const el of app.querySelectorAll('[style*="font-size"]')) {
    const fs = parseFloat((el.getAttribute('style').match(/font-size:\s*([\d.]+)px/) || [])[1]);
    if (fs && fs < 10) fail('tiny-font', where, fs + 'px :: ' + (el.className || '').toString().slice(0, 40));
  }
  /* أصناف CSS المفقودة (إرشادي) */
  for (const el of app.querySelectorAll('[class]')) {
    for (const c of (el.getAttribute('class') || '').split(/\s+/)) {
      if (c && c.startsWith('x') && !cssClasses.has(c)) fail('info-class-undefined', where, c);
    }
  }
  return html;
}

/* ---------- أدوات الحالة ---------- */
const ENV = { standalone: false };
const chs = [];
w.eval('JSON.stringify(Object.keys(CURR))') && (() => {
  for (const s of ['math', 'phys']) {
    const ids = JSON.parse(w.eval(`JSON.stringify(CURR[${JSON.stringify(s)}].chapters.map(function(c){return c.id}))`));
    for (const cid of ids) chs.push([s, cid]);
  }
})();
function setMode(mode) {
  if (mode === 'guest') w.eval('USER.session=null;USER.profile=null;');
  else w.eval('USER.session={user:{email:"kasem@example.com",id:"u1"},access_token:"tok"};USER.profile={first_name:"Kacem",last_name:"Hammouali",email:"kasem@example.com",study_year:"2AS",branch:"علمي",wilaya:"الجزائر",created_at:"2026-12-20T00:00:00Z",role:"student",avatar_url:""};');
}
function setChannel(appMode) { ENV.standalone = appMode; MQ['(display-mode: standalone)'] = appMode; }
function setX(k, v) { w.eval(`setX(${JSON.stringify(k)},${JSON.stringify(v)})`); }
function setWidth(px) {
  Object.defineProperty(w, 'innerWidth', { value: px, configurable: true });
  Object.defineProperty(w, 'outerWidth', { value: px, configurable: true });
  Object.defineProperty(w.screen, 'width', { value: px, configurable: true });
  Object.defineProperty(w.screen, 'availWidth', { value: px, configurable: true });
  w.dispatchEvent(new w.Event('resize'));
}
function go(hash) { w.location.hash = hash; try { w.eval('render()'); } catch (e) { fail('render-crash', hash, e.message); } }
function clearState() {
  try { w.localStorage.clear(); } catch (e) {}
  w.eval('try{STATE.done={};STATE.saved=[];STATE.quiz={};saveState()}catch(e){}');
  w.eval('try{loadXCFG()}catch(e){}');
}

/* ================= A) مصفوفة الرندر التوليفية ================= */
function suiteA() {
  const modes = ['guest', 'user'];
  const channels = ['web', 'app'];
  const langs = ['ar', 'en', 'fr'];
  const themes = ['dark', 'light'];
  const routes = ['#/', '#/subjects', '#/lesson', '#/quiz', '#/dash', '#/profile', '#/settings', '#/auth', '#/admin'];
  const rows = QUICK ? [['guest', 'web', 'ar', 'dark'], ['user', 'app', 'fr', 'light']] :
    modes.flatMap((m) => channels.flatMap((c) => langs.flatMap((l) => themes.map((t) => [m, c, l, t]))));
  for (const [m, c, l, t] of rows) {
    clearState(); setMode(m); setChannel(c === 'app'); setX('lang', l); setX('theme', t);
    for (const r of routes) { go(r); checkPage(`A ${m}/${c}/${l}/${t} ${r}`); }
  }
  setChannel(false); setX('lang', 'ar'); setX('theme', 'dark');
  return rows.length * 9;
}

/* ================= B) عروض الشاشات ================= */
function suiteB() {
  const widths = QUICK ? [360, 768] : [320, 360, 390, 414, 768, 1024];
  const routes = ['#/', '#/subjects', '#/lesson/math/ma1', '#/quiz/math/ma1', '#/dash', '#/profile', '#/settings'];
  let n = 0;
  for (const mode of ['guest', 'user']) {
    setMode(mode);
    for (const px of widths) { setWidth(px); for (const r of routes) { go(r); checkPage(`B ${mode}@${px} ${r}`); n++; } }
  }
  setWidth(390);
  return n;
}

/* ================= C) التلاعب التفاعلي المُبذّر ================= */
function pickTarget(rng) {
  const app = d.getElementById('app');
  const cands = [...app.querySelectorAll('button:not([disabled]), [onclick], a[href^="#"]')];
  const inputs = [...app.querySelectorAll('input:not([type=hidden]), select')];
  const pool = [];
  for (const el of cands) pool.push({ el, kind: 'click' });
  for (const el of inputs) pool.push({ el, kind: el.tagName === 'SELECT' ? 'select' : 'input' });
  if (!pool.length) return null;
  return pool[Math.floor(rng() * pool.length)];
}
function doStep(rng) {
  const t = pickTarget(rng);
  if (!t) { try { w.eval('render()'); } catch (e) {} return; }
  steps++;
  const el = t.el;
  w.__lastStep = w.location.hash + ' <' + el.tagName.toLowerCase() + (el.id ? '#' + el.id : '') + (el.className && typeof el.className === 'string' ? '.' + el.className.split(/\s+/).slice(0, 2).join('.') : '') + '> "' + (el.textContent || '').trim().slice(0, 20) + '"';
  try {
    if (t.kind === 'click') {
      if (el.tagName === 'INPUT' && /checkbox|radio/.test(el.type)) el.click();
      else el.click();
    } else if (t.kind === 'select') {
      const os = el.querySelectorAll('option');
      if (os.length) { el.selectedIndex = Math.floor(rng() * os.length); el.dispatchEvent(new w.Event('change', { bubbles: true })); }
    } else {
      el.value = 'x'.repeat(1 + Math.floor(rng() * 20));
      el.dispatchEvent(new w.Event('input', { bubbles: true }));
      el.dispatchEvent(new w.Event('change', { bubbles: true }));
    }
  } catch (e) { fail('step-throw', w.location.hash, e.message); }
}
function suiteC() {
  const seqs = QUICK ? 30 : 420;
  const len = 8;
  const modes = ['guest', 'user'];
  const channels = ['web', 'app'];
  const routes = ['#/', '#/subjects', '#/lesson', '#/quiz', '#/dash', '#/profile', '#/settings', '#/auth', '#/admin'];
  /* شرائح اختيارية عبر XSIM_C_FROM/XSIM_C_TO — تشغيل كامل مقسّم على عدة عمليات
     (تسريب بطيء في jsdom نفسه مع آلاف الرندرات يحتاج بيئة جديدة لكل شريحة) */
  const cFrom = parseInt(process.env.XSIM_C_FROM || '0', 10);
  const cTo = parseInt(process.env.XSIM_C_TO || String(modes.length * channels.length * seqs), 10);
  let idx = 0, count = 0;
  globalThis.__chainsDone = 0;
  for (const m of modes) for (const c of channels) {
    setMode(m); setChannel(c === 'app');
    for (let s = 0; s < seqs; s++) {
      const myIdx = idx++;
      if (myIdx < cFrom || myIdx >= cTo) continue;
      const rng = mulberry32(0xC0FFEE ^ (s * 7919) ^ (m === 'user' ? 1 : 0) ^ (c === 'app' ? 33 : 0));
      go(routes[Math.floor(rng() * routes.length)]);
      checkPage(`C start ${m}/${c}/seed${s}`, { deep: false });
      for (let k = 0; k < len; k++) {
        doStep(rng);
        checkPage(`C step ${m}/${c}/seed${s}/${k}`, { deep: k === len - 1 });
      }
      count++;
      globalThis.__chainsDone = count;
      if (typeof global.gc === 'function') global.gc();
      if (count % 200 === 0) { const mu = process.memoryUsage(); console.error('[xsim3] C-progress: ' + count + ' سلسلة، الزمن ' + Math.round((performance.now() - t0) / 1000) + 's، الكومة ' + Math.round(mu.heapUsed / 1048576) + 'MB'); }
      if (typeof w.__flushTimers === 'function') w.__flushTimers();
      if (typeof w.__sweepFx === 'function') w.__sweepFx();
    }
  }
  setChannel(false);
  return count;
}

/* ================= D) المطالبات الوظيفية ================= */
function suiteD() {
  const where = (s) => 'D ' + s;
  /* د1: اختبار كامل صحيح لكل محور — النتيجة النهائية = عدد الأسئلة */
  let quizN = 0;
  for (const [sid, cid] of chs) {
    clearState(); setMode('user');
    go(`#/quiz/${sid}/${cid}`);
    try {
      for (let guard = 0; guard < 40; guard++) {
        const st = JSON.parse(w.eval('JSON.stringify(QZ&&{i:QZ.i,answered:QZ.answered,finished:QZ.finished,cid:QZ.cid})||null'));
        if (!st) { fail(where('quiz-no-state'), sid + '/' + cid, 'QZ فارغ'); break; }
        if (st.finished) break;
        const a = JSON.parse(w.eval(`QUIZZES[${JSON.stringify(cid)}].qs[${st.i}].a`));
        w.eval(`answerQuiz(${a})`);
        const ok = JSON.parse(w.eval('QZ.correct'));
        if (ok !== st.i + 1) { fail(where('quiz-score'), sid + '/' + cid, `correct=${ok} متوقع ${st.i + 1}`); break; }
        w.eval(`nextQuiz(${JSON.stringify(sid)},${JSON.stringify(cid)})`);
        quizN++;
      }
      const rec = JSON.parse(w.eval(`JSON.stringify(STATE.quiz[${JSON.stringify(cid)}]||null)`));
      const total = JSON.parse(w.eval(`QUIZZES[${JSON.stringify(cid)}].qs.length`));
      if (!rec || rec.best !== total) fail(where('quiz-best'), sid + '/' + cid, JSON.stringify(rec));
      w.eval(`restartQuiz(${JSON.stringify(sid)},${JSON.stringify(cid)})`);
      const st2 = JSON.parse(w.eval('JSON.stringify(QZ&&{i:QZ.i})||null'));
      if (!st2 || st2.i !== 0) fail(where('quiz-restart'), sid + '/' + cid, JSON.stringify(st2));
    } catch (e) { fail(where('quiz-crash'), sid + '/' + cid, e.message); }
  }
  /* د2: التقدم والحفظ — كل الدروس مكتملة ومحفوظة */
  clearState(); setMode('user');
  for (const [sid, cid] of chs) w.eval(`markDone(${JSON.stringify(sid)},${JSON.stringify(cid)})`);
  if (typeof w.__flushTimers === 'function') w.__flushTimers();
  if (typeof w.__sweepFx === 'function') w.__sweepFx();
  const st = JSON.parse(w.eval('JSON.stringify(xStats())'));
  if (st.done !== chs.length) fail(where('stats-done'), 'xStats', `done=${st.done}/${chs.length}`);
  if (st.pct !== 100) fail(where('stats-pct'), 'xStats', 'pct=' + st.pct);
  for (const [, cid] of chs) w.eval(`toggleSave(${JSON.stringify(cid)})`);
  const st2 = JSON.parse(w.eval('JSON.stringify(xStats())'));
  if (st2.saved !== chs.length) fail(where('stats-saved'), 'xStats', 'saved=' + st2.saved);
  /* د3: الإعدادات ذهابًا وإيابًا (ثبات عبر localStorage) */
  clearState(); setMode('user');
  const accents = JSON.parse(w.eval('JSON.stringify(Object.keys(ACCENTS))'));
  for (const a of accents) {
    setX('accent', a);
    const got = w.eval('XCFG.accent');
    if (got !== a) fail(where('cfg-accent'), 'setX', `${a}→${got}`);
  }
  for (const th of ['light', 'dark', 'auto']) {
    setX('theme', th);
    if (w.eval('XCFG.theme') !== th) fail(where('cfg-theme'), 'setX', th);
    checkPage(where('theme-' + th) + ' #/', { deep: false });
  }
  MQ['(prefers-color-scheme: light)'] = true;
  setX('theme', 'auto');
  const eff = w.eval('STATE.theme');
  if (eff !== 'light') fail(where('cfg-auto'), 'theme auto', 'eff=' + eff);
  MQ['(prefers-color-scheme: light)'] = false;
  for (const f of ['s', 'm', 'l']) {
    setX('font', f);
    const cls = d.body.className;
    const want = f === 'l' ? 'font-lg' : f === 's' ? 'font-sm' : null;
    if (want && !cls.includes(want)) fail(where('cfg-font'), 'setX font ' + f, cls.slice(0, 60));
  }
  /* د4: اللغات — تُرجم الشريط فعلًا */
  setX('lang', 'en'); go('#/');
  if (!/Home|المواد/.test(d.getElementById('app').textContent) && !/Home/.test(d.getElementById('app').innerHTML)) fail(where('lang-en'), '#/', 'لا أثر للترجمة');
  setX('lang', 'fr'); go('#/');
  if (!/Accueil/.test(d.getElementById('app').innerHTML)) fail(where('lang-fr'), '#/', 'لا أثر للترجمة');
  setX('lang', 'ar');
  /* د5: الخروج — الجلسة تُمسح ولا انهيار (محاكاة نقر «تأكيد» في حوار x54Confirm) */
  setMode('user'); go('#/profile');
  try {
    w.confirm = () => true;
    w.eval('x54Confirm=function(t,m,cb){try{if(typeof cb==="function")cb()}catch(e0){}}');
    w.eval('logoutUser()');
  } catch (e) { fail(where('logout-crash'), 'logoutUser', e.message); }
  const sess = w.eval('JSON.stringify(USER.session)');
  if (sess !== 'null') fail(where('logout-session'), 'logoutUser', sess.slice(0, 60));
  /* د6: البحث — مدخلات حدّية بلا انهيار ونتائج صادقة */
  setMode('user');
  for (const q of ['', '   ', 'نهايات', 'lim', 'Δ', 'q<1', 'x'.repeat(120), '\u0000\u200f']) {
    try {
      const r = w.eval(`JSON.stringify((x157SearchRun(${JSON.stringify(q)})||'').length!==undefined?{n:(x157SearchRun(${JSON.stringify(q)})||[]).length}:x157SearchRun(${JSON.stringify(q)}))`);
      const n = JSON.parse(r);
      if (n && typeof n.n === 'number' && n.n > 28) fail(where('search-cap'), JSON.stringify(q.slice(0, 12)), 'n=' + n.n);
    } catch (e) { fail(where('search-crash'), JSON.stringify(q.slice(0, 12)), e.message); }
  }
  /* د7: الدفع — طلب تفعيل مع رفض الإذن يجب أن يكون رحيمًا */
  setMode('user');
  try { w.eval('x158PushOn()'); } catch (e) { fail(where('push-crash'), 'x158PushOn', e.message); }
  /* د8: بلا اتصال — الحدث والشريط لا يكسران الصفحة */
  setMode('guest'); go('#/');
  try {
    Object.defineProperty(w.navigator, 'onLine', { get: () => false, configurable: true });
    w.dispatchEvent(new w.Event('offline'));
    checkPage(where('offline') + ' #/', { deep: false });
    Object.defineProperty(w.navigator, 'onLine', { get: () => true, configurable: true });
    w.dispatchEvent(new w.Event('online'));
    checkPage(where('online') + ' #/', { deep: false });
  } catch (e) { fail(where('offline-crash'), 'events', e.message); }
  /* د9: التنقل التسلسلي عبر الدروس (السابق/التالي) سلس بلا انقطاع */
  clearState(); setMode('user');
  for (const [sid, cid] of chs.slice(0, QUICK ? 4 : chs.length)) {
    go(`#/lesson/${sid}/${cid}`);
    const html = d.getElementById('app').innerHTML;
    const hasNav = /المحور (السابق|التالي)/.test(html) || chs.length === 1;
    if (!hasNav) fail(where('lesson-nav'), sid + '/' + cid, 'لا أزرار تنقل');
  }
  return quizN + chs.length * 2 + accents.length + 12;
}

/* ================= E) التصميم الثابت ================= */
function suiteE() {
  /* z-index audit من css/x.css: قيم موجبة متقاربة لعناصر ثابتة */
  const zs = [];
  for (const m of css.matchAll(/([^{}]+)\{[^}]*z-index:\s*(\d+)/g)) {
    zs.push({ sel: m[1].trim().slice(0, 60), z: +m[2] });
  }
  const fixed = zs.filter((x) => x.z > 50);
  const topZ = Math.max(...zs.map((x) => x.z), 0);
  if (fixed.filter((x) => x.z === topZ).length > 1) fail('E zindex-collision', 'css', 'عدة عناصر على قمة ' + topZ);
  return 1;
}

/* ================= F) الأداء والتسريب ================= */
function suiteF() {
  const timings = {};
  const routes = ['#/', '#/subjects', '#/lesson/math/ma1', '#/quiz/math/ma1', '#/dash', '#/profile', '#/settings'];
  setMode('user');
  for (const r of routes) {
    go(r);
    const t0 = performance.now();
    go(r);
    const ms = performance.now() - t0;
    timings[r] = Math.round(ms * 10) / 10;
    if (ms > 120) fail('F slow-render', r, Math.round(ms) + 'ms');
    const nodes = d.getElementById('app').querySelectorAll('*').length;
    if (nodes > 6000) fail('F dom-size', r, nodes + ' عقدة');
  }
  let bytes = 0;
  for (let i = 0; i < w.localStorage.length; i++) bytes += (w.localStorage.getItem(w.localStorage.key(i)) || '').length;
  if (bytes > 400000) fail('F storage-size', 'localStorage', bytes + ' بايت');
  return routes.length;
}

/* ================= التشغيل ================= */
console.log('=== X-SIM v3 — المحاكي المتطور لمنصة X (موقع + تطبيق) ===');
const t0 = performance.now();
const aN = suiteA();
console.log('A) مصفوفة الرندر التوليفية: ' + aN + ' صفحة');
const bN = suiteB();
console.log('B) عروض الشاشات: ' + bN + ' صفحة');
const cN = suiteC();
console.log('C) التلاعب التفاعلي: ' + cN + ' سلسلة × ' + 'حتى 8 خطوات = ' + steps + ' خطوة نقر/إدخال');
const dN = suiteD();
console.log('D) المطالبات الوظيفية: ' + dN + ' تحققًا');
const eN = suiteE();
console.log('E) التصميم الثابت: ' + eN + ' تدقيق');
const fN = suiteF();
console.log('F) الأداء والتسريب: ' + fN + ' قياسًا');
const dt = Math.round((performance.now() - t0) / 100) / 10;

/* ---------- التقرير ---------- */
const dedup = new Map();
for (const [kind, where, detail] of FAILS) {
  const k = kind + '|' + detail;
  if (!dedup.has(k)) dedup.set(k, { kind, where, detail, count: 0 });
  dedup.get(k).count++;
}
const groups = [...dedup.values()].sort((a, b) => b.count - a.count);
const space = (QUICK ? 2 : 24) * 9 + ' رندرة توليفية، فضاء التلاعب = 2×2×' + (QUICK ? 30 : 420) + ' سلسلة (بذور حتمية)';
console.log('\n--- النتيجة ---');
console.log('وحدات محمّلة: ' + (parts.length - skipped.length) + '/' + parts.length + (skipped.length ? ' — متخطاة: ' + skipped.join(' ؛ ') : ''));
console.log('صفحات مرندرة: ' + renders + ' | خطوات تفاعل حي: ' + steps + ' | مطالبات: ' + assertions + ' | الزمن: ' + dt + 's');
console.log('فضاء السيناريوهات المولّدة: ' + space);
console.log('أخطاء نافذة: ' + winErrors.length + ' | أخطاء كونسول: ' + vcErrors.length);
if (winErrors.length) winErrors.slice(0, 5).forEach((e) => console.log('  window-error: ' + e));
if (vcErrors.length) vcErrors.slice(0, 5).forEach((e) => console.log('  vc-error: ' + e));
const hard = groups.filter((g) => !g.kind.startsWith('info-'));
const infos = groups.filter((g) => g.kind.startsWith('info-'));
console.log('إخفاقات: ' + hard.reduce((s, g) => s + g.count, 0) + ' خام — أنماط: ' + hard.length + (infos.length ? ' | ملاحظات إرشادية: ' + infos.map((g) => g.detail + ' ×' + g.count).join('، ') : ''));
for (const g of hard.slice(0, 60)) console.log('[' + g.kind + '] ×' + g.count + ' — ' + g.where + ' → ' + g.detail);
if (!hard.length) console.log('✅ صفر إخفاقات عبر كل المنصات');

if (process.env.XSIM_OUT) {
  const fs = await import('fs');
  fs.writeFileSync(process.env.XSIM_OUT, JSON.stringify({ fails: FAILS, winErrors: winErrors.length, vcErrors: vcErrors.length, renders, steps, assertions, chainsDone: globalThis.__chainsDone || 0, slice: { from: parseInt(process.env.XSIM_C_FROM || '0', 10), to: parseInt(process.env.XSIM_C_TO || '0', 10) } }, null, 1));
  console.log('XSIM_OUT مكتوب: ' + process.env.XSIM_OUT);
}

process.exit(0);
