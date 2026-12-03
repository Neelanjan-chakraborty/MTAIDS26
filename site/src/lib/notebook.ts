import { clean, escapeHtml, highlight, md } from './render';

const joinSrc = (s: unknown) => (Array.isArray(s) ? s.join('') : String(s ?? ''));
const ansi = (s: string) => s.replace(/\u001b\[[0-9;]*m/g, '');

export async function renderNotebook(raw: string): Promise<string> {
  const nb = JSON.parse(raw);
  const lang = nb?.metadata?.language_info?.name ?? nb?.metadata?.kernelspec?.language ?? 'python';
  const cells: any[] = nb.cells ?? (nb.worksheets?.[0]?.cells ?? []);
  const out: string[] = [];
  for (const c of cells) {
    const src = joinSrc(c.source ?? c.input);
    if (c.cell_type === 'markdown') out.push(`<div class="cell prose">${md(src)}</div>`);
    else if (c.cell_type === 'code') {
      let h = `<div class="cell">${src.trim() ? await highlight(src, lang) : ''}`;
      for (const o of c.outputs ?? []) {
        if (o.output_type === 'stream') h += `<pre class="out">${escapeHtml(ansi(joinSrc(o.text)))}</pre>`;
        else if (o.output_type === 'error') h += `<pre class="out err">${escapeHtml(ansi((o.traceback ?? []).join('\n')))}</pre>`;
        else {
          const d = o.data ?? {};
          if (d['image/png']) h += `<div class="out"><img alt="output" src="data:image/png;base64,${String(joinSrc(d['image/png'])).replace(/\s/g, '')}"></div>`;
          else if (d['image/jpeg']) h += `<div class="out"><img alt="output" src="data:image/jpeg;base64,${String(joinSrc(d['image/jpeg'])).replace(/\s/g, '')}"></div>`;
          else if (d['text/html']) h += `<div class="out">${clean(joinSrc(d['text/html']))}</div>`;
          else if (d['text/plain']) h += `<pre class="out">${escapeHtml(ansi(joinSrc(d['text/plain'])))}</pre>`;
        }
      }
      out.push(h + '</div>');
    } else if (src) out.push(`<pre class="out">${escapeHtml(src)}</pre>`);
  }
  return out.join('\n');
}
