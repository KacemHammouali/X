/*
 * build-app.mjs — إعادة تجميع وحدات src/app/ بالترتيب ومطابقتها مع js/x-app.js.
 * الاستعمال: node vite/scripts/build-app.mjs [--out dist/app/x-app.js]
 * يفشل (exit 1) إن لم يكن الناتج مطابقًا بايتًا ببايت للأصل.
 */
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const appDir = join(root, 'src', 'app');
const liveFile = join(root, 'js', 'x-app.js');

const outArg = process.argv.indexOf('--out');
const outFile = outArg !== -1 ? join(root, process.argv[outArg + 1]) : null;

const parts = readdirSync(appDir).filter(f => f.endsWith('.js')).sort();
if (parts.length === 0) throw new Error('src/app فارغ — شغّل split-app.mjs أولًا');

let buf = Buffer.alloc(0);
for (const f of parts) {
  buf = Buffer.concat([buf, readFileSync(join(appDir, f))]);
}

const live = readFileSync(liveFile);
const identical = buf.equals(live);
const md5 = b => createHash('md5').update(b).digest('hex');

if (outFile) {
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, buf);
}

console.log('modules: ' + parts.length);
console.log('assembled: ' + buf.length + ' bytes, md5=' + md5(buf));
console.log('live file: ' + live.length + ' bytes, md5=' + md5(live));
console.log(identical ? 'VERIFY-OK: مطابق بايتًا ببايت' : 'VERIFY-FAIL: اختلاف عن الأصل!');
process.exit(identical ? 0 : 1);
