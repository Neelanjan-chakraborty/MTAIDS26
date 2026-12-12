import type { APIRoute } from 'astro';
import { getSubjects, allFiles } from '../lib/content';

export const GET: APIRoute = ({ site }) => {
  const abs = (p: string) => new URL(import.meta.env.BASE_URL.replace(/\/$/, '') + '/' + p, site).href;
  const subjects = getSubjects();
  const urls = [
    '', 'search/', 'llms.txt',
    ...[...new Set(subjects.map((s) => s.semester))].map((n) => `semester/${n}/`),
    ...subjects.map((s) => `subject/${s.code.toLowerCase()}/`),
    ...allFiles().map((x) => `view/${x.file.id}/`),
  ].map(abs);
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.map((u) => `  <url><loc>${esc(u)}</loc></url>`).join('\n')}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
