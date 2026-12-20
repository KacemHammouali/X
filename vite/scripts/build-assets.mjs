/*
 * build-assets.mjs — الأصول المهشّمة: نسخ محتوى-مُسمّاة من ملفات التطبيق + بيان في versions.json.
 *   node vite/scripts/build-assets.mjs --write   ← يولّد assets/ ويحدّث حقل assets في versions.json
 *   node vite/scripts/build-assets.mjs --check   ← بوابة CI: يفشل إن انحرفت assets/ أو versions.json
 * الخوارزمية ck: h=0; h=((h*31)+charCodeAt)>>>0 — مطابقة حرفيًا لطبقة x146 في js/x-app.js.
 */
import { readFileSync, writeFileSync, readdirSync, rmSync, existsSync, mkdirSync } from 'fs';
import { join, dirname, resolve } from 'path';
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..', '..');
const assetsDir = join(root, 'assets');
const versionsFile = join(root, 'versions.json');

const FILES = ['js/00-keys.js', 'js/02-katex.min.js', 'js/03-katex-auto.min.js', 'js/x-app.js', 'css/x.css'];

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

if (write) {
  mkdirSync(assetsDir, { recursive: true });
  const keep = new Set(entries.map(e => e.path));
  for (const f of readdirSync(assetsDir)) {
    const rel = 'assets/' + f;
    if (!keep.has(rel)) rmSync(join(assetsDir, f));
  }
  for (const e of entries) {
    writeFileSync(join(root, e.path), readFileSync(join(root, e.src)));
  }
  const v = JSON.parse(readFileSync(versionsFile, 'utf8'));
  v.assets = entries;
  writeFileSync(versionsFile, JSON.stringify(v, null, 2) + '\n', 'utf8');
  console.log('assets written: ' + entries.length + ' (versions.json assets patched)');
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
  if (!fail) console.log('ASSETS-CHECK-OK: ' + listed.length + ' أصول مهشّمة مطابقة (md5+ck+محتوى)');
  process.exit(fail);
}
