// Copies contributed files from ../Semester-* into public/files so the site can serve/preview them.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const out = path.resolve(root, 'site/public/files');
const MAX = 90 * 1024 * 1024;
const SKIP = new Set(['.gitkeep', '.DS_Store', 'Thumbs.db']);

fs.rmSync(out, { recursive: true, force: true });
let n = 0;
function walk(dir, rel) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    if (SKIP.has(e.name) || e.name.startsWith('~$')) continue;
    if (e.name === 'README.md' && /^MTAI26-/.test(path.basename(dir))) continue;
    const src = path.join(dir, e.name);
    const r = path.join(rel, e.name);
    if (e.isDirectory()) walk(src, r);
    else {
      if (fs.statSync(src).size > MAX) { console.warn(`skip (>90MB): ${r}`); continue; }
      fs.mkdirSync(path.dirname(path.join(out, r)), { recursive: true });
      fs.copyFileSync(src, path.join(out, r));
      n++;
    }
  }
}
for (const d of fs.readdirSync(root)) {
  if (/^Semester-\d+$/.test(d) && fs.statSync(path.join(root, d)).isDirectory()) walk(path.join(root, d), d);
}
console.log(`synced ${n} files`);

// AI/RAG corpus (built by tools/build_corpus.py) is published as-is under /corpus/.
const corpus = path.join(root, 'corpus');
const corpusOut = path.resolve(root, 'site/public/corpus');
fs.rmSync(corpusOut, { recursive: true, force: true });
if (fs.existsSync(corpus)) {
  fs.cpSync(corpus, corpusOut, { recursive: true });
  console.log('synced corpus/');
}
