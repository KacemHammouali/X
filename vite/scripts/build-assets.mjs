/*
 * build-assets.mjs — الأصول المهشّمة: نسخ محتوى-مُسمّاة من ملفات التطبيق + بيان في versions.json
 * + ترقيع index.html وsw.js بالأسماء المهشّمة.
 *   node vite/scripts/build-assets.mjs --write   ← يولّد assets/ ويحدّث versions.json وindex.html وsw.js
 *   node vite/scripts/build-assets.mjs --check   ← بوابة CI: يفشل إن انحرف أي مما سبق
 * الخوارزمية ck: h=0; h=((h*31)+charCodeAt)>>>0 — مطابقة حرفيًا لطبقة x146 في js/x-app.js.
 * الاحتفاظ: أصول الجيل السابق تبقى (من يعتمد على index.html مخبأً لا ينكسر) — القديمة قبله تُحذف.
 */
import { readFileSync, writeFileSync, readdirSync, rmSync, existsSync, mkdirSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const assetsDir = join(root, 'assets');
const versionsFile = join(root, 'versions.json');
const indexFile = join(root, 'index.html');
const swFile = join(root, 'sw.js');

const FILES = ['js/00-keys.js', 'js/02-katex.min.js', 'js/03-katex-auto.min.js', 'js/x-app.js', 'css/x.css'];
const SWITCHED = { 'js/x-app.js': true, 'css/x.css': true };

function ckOf(text) {
  let h = 0;
  for (let i = 0; i < text.length; i++) {
    h = (((h * 31) + text.charCodeAt(i)) >>> 0) >>> 0;
  }
  return h;
}

function hashedName(p, md5) {
  const base = p.split('/').pop().replace(/\.[^.]+$/, '');
  const ext = p.split('.').pop();
  return base + '.' + md5.slice(0, 8) + '.' + ext;
}

function entryFor(p) {
  const bytes = readFileSync(join(root, p));
  const text = bytes.toString('utf8');
  const md5 = createHash('md5').update(bytes).digest('hex');
  return { path: 'assets/' + hashedName(p, md5), src: p, md5: md5, ck: ckOf(text), bytes: bytes.length };
}

const write = process.argv.indexOf('--write') !== -1;
const check = process.argv.indexOf('--check') !== -1;

const entries = FILES.map(entryFor);
const bySrc = {};
for (const e of entries) bySrc[e.src] = e;

if (write) {
  const v = JSON.parse(readFileSync(versionsFile, 'utf8'));
  const prevPaths = new Set((v.assets || []).map(e => e.path));

  mkdirSync(assetsDir, { recursive: true });
  const keep = new Set(entries.map(e => e.path));
  for (const p of prevPaths) keep.add(p);
  for (const f of readdirSync(assetsDir)) {
    const rel = 'assets/' + f;
    if (!keep.has(rel)) rmSync(join(assetsDir, f));
  }
  for (const e of entries) {
    writeFileSync(join(root, e.path), readFileSync(join(root, e.src)));
  }

  v.assets = entries;
  writeFileSync(versionsFile, JSON.stringify(v, null, 2) + '\n', 'utf8');

  let h = readFileSync(indexFile, 'utf8');
  const css = bySrc['css/x.css'], app = bySrc['js/x-app.js'];
  h = h.replace(/href="css\/x\.css(\?v=[\d.]+)?"/, 'href="' + css.path + '"');
  h = h.replace(/href="assets\/x\.[0-9a-f]{8}\.css"/, 'href="' + css.path + '"');
  h = h.replace(/src="js\/x-app\.js(\?v=[\d.]+)?"/, 'src="' + app.path + '"');
  h = h.replace(/src="assets\/x-app\.[0-9a-f]{8}\.js"/, 'src="' + app.path + '"');
  writeFileSync(indexFile, h, 'utf8');

  let s = readFileSync(swFile, 'utf8');
  const rescuePaths = ['./index.html', './versions.json', './manifest.json', './css/site.css', './css/x.css', './js/00-keys.js', './js/02-katex.min.js', './js/03-katex-auto.min.js', './' + css.path, './' + app.path];
  const rescueLine = '/* x106-rescue: لا يُحذف — مستخرج المحدّث القديم (137.1/138.x) يقرأ هذه المسارات المفردة المقتبسة وينزّل الإصدار الحقيقي: ' + rescuePaths.map(function (p) { return "'" + p + "'"; }).join(' ') + ' */';
  if (/\/\* x106-rescue:.*\*\//.test(s)) {
    s = s.replace(/\/\* x106-rescue:.*\*\//, function () { return rescueLine; });
  } else {
    s = s.replace(/(var VERSION='[^']*';)/, function (m1) { return m1 + '\n' + rescueLine; });
  }
  s = s.replace(/var VERSION='x-v[\d.]+';/, function () { return "var VERSION='x-v" + v.ver + "';"; });
  s = s.replace(/var CORE=\[([^\]]*)\]/, function (m, inner) {
    const parts = inner.split(',').map(x => x.trim()).filter(x => x && !/^'(\.\/)?css\/x\.css'$/.test(x) && !/^'assets\/x\.[0-9a-f]{8}\.css'$/.test(x));
    parts.splice(parts.indexOf("'js/00-keys.js'"), 0, "'" + css.path + "'");
    return 'var CORE=[' + parts.join(',') + ']';
  });
  s = s.replace(/var EXTRA=\[([^\]]*)\]/, function (m, inner) {
    const parts = inner.split(',').map(x => x.trim()).filter(x => x && !/^'(\.\/)?js\/x-app\.js'$/.test(x) && !/^'assets\/x-app\.[0-9a-f]{8}\.js'$/.test(x));
    parts.unshift("'" + app.path + "'");
    return 'var EXTRA=[' + parts.join(',') + ']';
  });
  writeFileSync(swFile, s, 'utf8');

  console.log('assets written: ' + entries.length + ' (versions.json + index.html + sw.js patched)');
}

if (check || !write) {
  let fail = 0;
  const v = JSON.parse(readFileSync(versionsFile, 'utf8'));
  const listed = v.assets || [];
  if (listed.length !== FILES.length) { console.log('CHECK-FAIL: assets في versions.json ليس ' + FILES.length); fail = 1; }
  for (const e of listed) {
    const hashed = join(root, e.path);
    if (!existsSync(hashed)) { console.log('CHECK-FAIL: مفقود ' + e.path); fail = 1; continue; }
    const bytes = readFileSync(hashed);
    const srcBytes = readFileSync(join(root, e.src));
    const md5 = createHash('md5').update(bytes).digest('hex');
    const ck = ckOf(bytes.toString('utf8'));
    if (md5 !== e.md5) { console.log('CHECK-FAIL: md5 انحراف في ' + e.path); fail = 1; }
    if (ck !== e.ck) { console.log('CHECK-FAIL: ck انحراف في ' + e.path); fail = 1; }
    if (!bytes.equals(srcBytes)) { console.log('CHECK-FAIL: ' + e.path + ' لا يطابق ' + e.src); fail = 1; }
  }
  const idx = readFileSync(indexFile, 'utf8');
  const sw = readFileSync(swFile, 'utf8');
  for (const src of Object.keys(SWITCHED)) {
    const e = listed.find(x => x.src === src);
    if (!e) { console.log('CHECK-FAIL: لا بيان لـ ' + src); fail = 1; continue; }
    if (idx.indexOf('"' + e.path + '"') === -1) { console.log('CHECK-FAIL: index.html لا يحيل إلى ' + e.path); fail = 1; }
    if (sw.indexOf("'" + e.path + "'") === -1) { console.log('CHECK-FAIL: sw.js لا يخزّن ' + e.path); fail = 1; }
  }
  const rescueM = /\/\* x106-rescue:.*\*\//.exec(sw);
  if (!rescueM) { console.log('CHECK-FAIL: سطر النجدة x106-rescue مفقود من sw.js'); fail = 1; }
  else {
    for (const src of Object.keys(SWITCHED)) {
      const e = listed.find(x => x.src === src);
      if (e && rescueM[0].indexOf("'./" + e.path + "'") === -1) { console.log('CHECK-FAIL: سطر النجدة لا يحمل ' + './' + e.path); fail = 1; }
    }
    if (rescueM[0].indexOf("'./css/site.css'") === -1) { console.log('CHECK-FAIL: سطر النجدة لا يحمل ./css/site.css'); fail = 1; }
  }
  if (!fail) console.log('ASSETS-CHECK-OK: ' + listed.length + ' أصول مهشّمة مطابقة (md5+ck+محتوى+المراجع في index.html وsw.js)');
  process.exit(fail);
}
