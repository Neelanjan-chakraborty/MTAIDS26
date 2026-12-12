// llms.txt (https://llmstxt.org): a Markdown map of the site for LLMs and AI agents.
import type { APIRoute } from 'astro';
import { getSubjects } from '../lib/content';
import { corpusDocs, corpusMdPath } from '../lib/corpus';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p, site).href;
  const docs = [...corpusDocs().values()].filter((d) => d.text_path);
  const out: string[] = [
    '# MTAIDS26 Study Library',
    '',
    '> Community-maintained notes, practicals, question papers and placement Q&A for the M.Tech. Artificial Intelligence & Data Science (Specialisation in Cyber Security) programme at National Forensic Sciences University (NFSU), India. Every PDF, scan, document and notebook has an extracted Markdown copy, and the whole collection is published as RAG-ready JSONL.',
    '',
    'Paths follow `Semester-N/<Notes|Practicals|Question Paper>/MTAI26-<CAT>-<NUM> - <Subject>/`. Older batches sit in `Batch <years> (<Campus>)` sub-folders. Question papers are grouped by exam: TA_1, Mid Sem, Block-Mid (Suppli Paper), TA_2, End Sem.',
    '',
    '## Machine-readable data',
    '',
    `- [Full text of every document](${abs('llms-full.txt')}): all extracted text in one file`,
    `- [chunks.jsonl](${abs('corpus/chunks.jsonl')}): ~2,000-character chunks with subject/semester/exam/page metadata, ready to embed`,
    `- [manifest.jsonl](${abs('corpus/manifest.jsonl')}): one record per source file (metadata, page count, extraction method, links)`,
    `- [subjects.json](${abs('corpus/subjects.json')}): subject catalogue with credits and syllabus units`,
    `- [Corpus README](${abs('corpus/README.md')}): schema and how to load it into a RAG pipeline`,
    '',
  ];
  for (const sem of [...new Set(getSubjects().map((s) => s.semester))]) {
    out.push(`## Semester ${sem}`, '');
    for (const s of getSubjects().filter((x) => x.semester === sem)) {
      const n = docs.filter((d) => d.subject_code === s.full);
      out.push(`- [${s.full} ${s.name}](${abs(`subject/${s.code.toLowerCase()}/`)}): ${s.category}; syllabus, ${n.length} text document${n.length === 1 ? '' : 's'}`);
      for (const d of n) out.push(`  - [${d.title.split(' › ').slice(2).join(' › ')}](${abs(corpusMdPath(d))})`);
    }
    out.push('');
  }
  const rest = docs.filter((d) => !d.subject_code);
  if (rest.length) {
    out.push('## Optional', '');
    for (const d of rest) out.push(`- [${d.title}](${abs(corpusMdPath(d))})`);
    out.push('');
  }
  return new Response(out.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
