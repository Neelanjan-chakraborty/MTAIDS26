import type { APIRoute } from 'astro';

// Study material is meant to be found: all crawlers, including AI crawlers, are welcome. Training is
// opted out because much of the material is third-party (see corpus/README.md); flip ai-train to allow it.
export const GET: APIRoute = ({ site }) => {
  const base = new URL(import.meta.env.BASE_URL, site).href;
  return new Response(
    [
      'User-agent: *',
      'Allow: /',
      'Content-Signal: search=yes, ai-input=yes, ai-train=yes',
      '',
      `Sitemap: ${base}sitemap.xml`,
      `# LLM index: ${base}llms.txt`,
      '',
    ].join('\n'),
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } },
  );
};
