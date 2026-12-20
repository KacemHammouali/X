/*
 * split-app.mjs — تفكيك js/x-app.js إلى وحدات src/app/ عند علامات X1-SRC.
 * الاستعمال: node vite/scripts/split-app.mjs
 * كل وحدة = العلامة + كتلتها كما هي حرفيًا (لا تحويل ولا إعادة تنسيق).
 */
import { readFileSync, writeFileSync, mkdirSync, rmSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';

const root = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const srcFile = join(root, 'js', 'x-app.js');
const outDir = join(root, 'src', 'app');

const MARK = /^\/\* ===== X1-SRC: js\/(.+?) ===== \*\/$/;

const text = readFileSync(srcFile, 'utf8');
const lines = text.split('\n');

const marks = [];
for (let i = 0; i < lines.length; i++) {
  const m = lines[i].match(MARK);
  if (m) marks.push({ i, name: m[1] });
}
if (marks.length === 0) throw new Error('لا علامات X1-SRC في ' + srcFile);

rmSync(outDir, { recursive: true, force: true });
mkdirSync(outDir, { recursive: true });

const pad = String(marks.length).length;
function write(name, chunkLines, isLast) {
  let content = chunkLines.join('\n');
  if (!isLast) content += '\n';
  writeFileSync(join(outDir, name), content, 'utf8');
}

write('000-header.js', lines.slice(0, marks[0].i), false);

for (let k = 0; k < marks.length; k++) {
  const start = marks[k].i;
  const end = k + 1 < marks.length ? marks[k + 1].i : lines.length;
  const idx = String(k + 1).padStart(pad, '0');
  const safe = marks[k].name.replace(/[^A-Za-z0-9._-]/g, '_');
  write(idx + '-' + safe, lines.slice(start, end), k + 1 === marks.length);
}

console.log('split: ' + (marks.length + 1) + ' files -> src/app/ from ' + marks.length + ' layers');
