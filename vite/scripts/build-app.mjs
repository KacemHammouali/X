/*
 * build-app.mjs — إعادة تجميع وحدات src/app/ وفق src/app.manifest.json
 * ومطابقتها مع js/x-app.js بايتًا ببايت (بوابة التحقق).
 * الاستعمال: node vite/scripts/build-app.mjs [--out dist/app/x-app.js]
 */
import { readFileSync, writeFileSync, mkdirSync } from 'fs';
import { join, resolve, dirname } from 'path';
import { fileURLToPath } from 'url';
import { createHash } from 'crypto';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const manifestFile = join(root, 'src', 'app.manifest.json');
const liveFile = join(root, 'js', 'x-app.js');

const outArg = process.argv.indexOf('--out');
const outFile = outArg !== -1 ? resolve(root, process.argv[outArg + 1]) : null;

const manifest = JSON.parse(readFileSync(manifestFile, 'utf8'));
if (!Array.isArray(manifest.order) || manifest.order.length === 0) {
  throw new Error('manifest فارغ أو تالف — شغّل split-app.mjs أولًا');
}

let buf = Buffer.alloc(0);
for (const rel of manifest.order) {
  buf = Buffer.concat([buf, readFileSync(join(root, rel))]);
}

const live = readFileSync(liveFile);
const identical = buf.equals(live);
const md5 = b => createHash('md5').update(b).digest('hex');

if (outFile) {
  mkdirSync(dirname(outFile), { recursive: true });
  writeFileSync(outFile, buf);
}

console.log('modules: ' + manifest.order.length);
console.log('assembled: ' + buf.length + ' bytes, md5=' + md5(buf));
console.log('live file: ' + live.length + ' bytes, md5=' + md5(live));
console.log(identical ? 'VERIFY-OK: مطابق بايتًا ببايت' : 'VERIFY-FAIL: اختلاف عن الأصل!');
process.exit(identical ? 0 : 1);
