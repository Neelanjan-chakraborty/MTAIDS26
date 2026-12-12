// Reads ../corpus (built by tools/build_corpus.py) so pages can expose extracted text to crawlers and AI tools.
import fs from 'node:fs';
import path from 'node:path';
import { REPO_ROOT } from './content';

export interface CorpusDoc {
  id: string;
  title: string;
  source_path: string;
  section: string;
  semester?: number;
  subject_code?: string;
  subject_name?: string;
  pages?: number;
  chars?: number;
  text_path?: string;
}

const DIR = path.join(REPO_ROOT, 'corpus');
let cache: Map<string, CorpusDoc> | null = null;

export function corpusDocs(): Map<string, CorpusDoc> {
  if (cache) return cache;
  cache = new Map();
  const mf = path.join(DIR, 'manifest.jsonl');
  if (!fs.existsSync(mf)) return cache;
  for (const line of fs.readFileSync(mf, 'utf8').split('\n')) {
    if (!line.trim()) continue;
    const d = JSON.parse(line) as CorpusDoc;
    cache.set(d.source_path, d);
  }
  return cache;
}

/** Extracted text for a source file (front matter stripped), or '' if none. */
export function corpusText(rel: string): string {
  const d = corpusDocs().get(rel);
  if (!d?.text_path) return '';
  const p = path.join(REPO_ROOT, d.text_path);
  if (!fs.existsSync(p)) return '';
  return fs.readFileSync(p, 'utf8').replace(/^---\n[\s\S]*?\n---\n+/, '').replace(/^# .*\n+/, '');
}

/** Site-relative path of the published Markdown copy of a source file. */
export const corpusMdPath = (d: CorpusDoc) => d.text_path!.split('/').map(encodeURIComponent).join('/');
