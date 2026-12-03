import { marked } from 'marked';
import sanitizeHtml from 'sanitize-html';
import { codeToHtml } from 'shiki';

const opts: sanitizeHtml.IOptions = {
  allowedTags: sanitizeHtml.defaults.allowedTags.concat(['img', 'h1', 'h2', 'details', 'summary', 'figure', 'figcaption', 'del', 'sup', 'sub']),
  allowedAttributes: { a: ['href', 'name', 'target', 'rel'], img: ['src', 'alt', 'width', 'height'], th: ['align'], td: ['align'], '*': ['class', 'id'] },
  allowedSchemes: ['http', 'https', 'mailto'],
  allowedSchemesByTag: { img: ['http', 'https', 'data'] },
  transformTags: { a: sanitizeHtml.simpleTransform('a', { rel: 'noopener noreferrer' }) },
};

export function md(src: string): string {
  return sanitizeHtml(marked.parse(src, { async: false }) as string, opts);
}
export const clean = (html: string) => sanitizeHtml(html, opts);

const LANG: Record<string, string> = {
  sh: 'bash', bash: 'bash', zsh: 'bash', py: 'python', js: 'javascript', ts: 'typescript', json: 'json', yml: 'yaml', yaml: 'yaml',
  ps1: 'powershell', bat: 'bat', cmd: 'bat', c: 'c', cpp: 'cpp', h: 'c', java: 'java', sql: 'sql', xml: 'xml', html: 'html', css: 'css',
  r: 'r', go: 'go', rs: 'rust', ini: 'ini', toml: 'toml', conf: 'ini', rules: 'text', txt: 'text', log: 'log', md: 'markdown',
};
export const langOf = (ext: string) => LANG[ext] ?? 'text';

export async function highlight(code: string, lang: string): Promise<string> {
  try {
    return await codeToHtml(code, { lang, themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false });
  } catch {
    return await codeToHtml(code, { lang: 'text', themes: { light: 'github-light', dark: 'github-dark' }, defaultColor: false });
  }
}
export const escapeHtml = (s: string) => s.replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]!));

export function csvToRows(text: string, max = 500): string[][] {
  const rows: string[][] = [];
  let row: string[] = [], cur = '', q = false;
  for (let i = 0; i < text.length && rows.length < max; i++) {
    const c = text[i];
    if (q) { if (c === '"') { if (text[i + 1] === '"') { cur += '"'; i++; } else q = false; } else cur += c; }
    else if (c === '"') q = true;
    else if (c === ',') { row.push(cur); cur = ''; }
    else if (c === '\n' || c === '\r') { if (c === '\r' && text[i + 1] === '\n') i++; row.push(cur); rows.push(row); row = []; cur = ''; }
    else cur += c;
  }
  if (cur || row.length) { row.push(cur); rows.push(row); }
  return rows;
}
