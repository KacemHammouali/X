/*
 * release.mjs — خط الإصدار الكامل (المؤجل المُنجز): يجمع وحدات src/app/ ويتحقق بايتًا ببايت
 * من تطابقها مع js/x-app.js (بوابة VERIFY-OK إلزامية)، ثم يبني المنصة كاملة عبر Vite
 * (main.js يحقن js/00-keys.js + KaTeX + js/x-app.js نصًا خامًا)، ويتحقق من أختام
 * الإصدار داخل حزمة dist قبل الإعلان عن النجاح.
 * الاستعمال: node vite/scripts/release.mjs [الإصدار المتوقع مثل 151.2]
 * النشر الرسمي يبقى من جذر المستودع (index.html + js/ + assets/) — هذا البناء بوابة تحقق كاملة.
 */
import { spawnSync } from 'child_process';
import { readFileSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const expectedVer = process.argv[2] || null;
let failed = false;

function run(label, cmd, args, cwd) {
  const r = spawnSync(cmd, args, { cwd: cwd || root, encoding: 'utf8' });
  const out = (r.stdout || '') + (r.stderr || '');
  console.log('--- ' + label + ' ---');
  if (out.trim()) console.log(out.trim().split('\n').slice(-6).join('\n'));
  if (r.status !== 0) {
    console.error('GATE-FAIL: ' + label);
    failed = true;
  }
  return r;
}

function die(msg) {
  console.error('GATE-FAIL: ' + msg);
  process.exit(1);
}

/* 1. البوابة: التجميع مطابق للأصل بايتًا ببايت (بلا --out — وضع التحقق الكامل) */
run('تجميع الوحدات + التحقق البايتي', 'node', ['vite/scripts/build-app.mjs']);
if (failed) die('وحدات src/app لا تطابق js/x-app.js — شغّل build-app.mjs --out أولًا');

/* 2. بناء Vite الكامل (es2015 + esbuild minify) */
run('بناء Vite الكامل', 'npx', ['vite', 'build'], join(root, 'vite'));
if (failed) die('فشل بناء Vite');

/* 3. أختام الإصدار داخل حزمة dist */
const distBundle = resolve(root, 'vite', 'dist', 'assets', 'index.js');
let bundle;
try {
  bundle = readFileSync(distBundle, 'utf8');
} catch (e) {
  die('حزمة dist غير موجودة: ' + distBundle);
}
const md5 = b => createHash('md5').update(b).digest('hex');
console.log('dist bundle: ' + bundle.length + ' bytes, md5=' + md5(Buffer.from(bundle)));

if (expectedVer) {
  const stampRe = new RegExp("x\\d+t=\\{ver:'" + expectedVer.replace(/\./g, '\\.') + "'");
  if (!stampRe.test(bundle)) die('ختم الطبقة الأخيرة لا يطابق ' + expectedVer + ' داخل حزمة dist');
  const live = readFileSync(join(root, 'js', 'x-app.js'), 'utf8');
  if (live.indexOf("APP_META.ver='" + expectedVer + "'") < 0) die('APP_META.ver لا يطابق ' + expectedVer + ' في js/x-app.js');
  console.log('stamps: dist bundle + js/x-app.js = ' + expectedVer + ' ✓');
}

/* 4. أصل الحزمة يحوي التطبيق الحقيقي (علامات لا تُخطئها نسخة فارغة) */
for (const probe of ['x157SearchOpen', 'x158PushOn', 'push_subscriptions']) {
  if (bundle.indexOf(probe) < 0) die('حزمة dist بلا علامة ' + probe);
}
console.log('probes: x157SearchOpen / x158PushOn / push_subscriptions ✓');

if (failed) die('بوابة فشلت');
console.log('RELEASE-PIPELINE-OK: التجميع مطابق بايتًا + بناء Vite كامل + الأختام صحيحة');
