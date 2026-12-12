// All extracted text in one file, for LLMs that ingest a single document.
import fs from 'node:fs';
import path from 'node:path';
import type { APIRoute } from 'astro';
import { REPO_ROOT } from '../lib/content';
import { corpusDocs } from '../lib/corpus';

export const GET: APIRoute = () => {
  const parts = ['# MTAIDS26 Study Library: full text\n\nM.Tech. AI & Data Science (Cyber Security), NFSU. Each document starts with its metadata block.\n'];
  for (const d of corpusDocs().values()) {
    if (!d.text_path) continue;
    const p = path.join(REPO_ROOT, d.text_path);
    if (fs.existsSync(p)) parts.push(fs.readFileSync(p, 'utf8'));
  }
  return new Response(parts.join('\n\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
