import JSZip from 'jszip';
import { escapeHtml } from './render';

const unxml = (s: string) => s.replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&quot;/g, '"').replace(/&apos;/g, "'").replace(/&amp;/g, '&');
const num = (p: string) => +(/(\d+)\.xml$/.exec(p)?.[1] ?? 0);

/** Extracts per-slide text (and speaker notes) from a .pptx. */
export async function pptxSlides(buf: Buffer): Promise<{ text: string; notes: string }[]> {
  const zip = await JSZip.loadAsync(buf);
  const texts = async (path: string) => {
    const xml = await zip.file(path)?.async('string');
    if (!xml) return '';
    return [...xml.matchAll(/<a:p[ >][\s\S]*?<\/a:p>/g)]
      .map((p) => [...p[0].matchAll(/<a:t[^>]*>([\s\S]*?)<\/a:t>/g)].map((t) => unxml(t[1])).join(''))
      .filter(Boolean)
      .join('\n');
  };
  const slidePaths = Object.keys(zip.files).filter((p) => /^ppt\/slides\/slide\d+\.xml$/.test(p)).sort((a, b) => num(a) - num(b));
  const out = [];
  for (const p of slidePaths) out.push({ text: await texts(p), notes: await texts(`ppt/notesSlides/notesSlide${num(p)}.xml`) });
  return out;
}

export const slidesToText = (s: { text: string; notes: string }[]) =>
  s.map((x, i) => `--- Slide ${i + 1} ---\n${x.text}${x.notes ? `\n[Speaker notes]\n${x.notes}` : ''}`).join('\n\n');

export const slidesToHtml = (s: { text: string; notes: string }[]) =>
  s.map((x, i) => `<section class="slide"><h3>Slide ${i + 1}</h3>${x.text ? `<p>${escapeHtml(x.text).replace(/\n/g, '<br>')}</p>` : '<p class="empty">(no text — image/diagram only)</p>'}${x.notes ? `<p class="notes"><b>Notes:</b> ${escapeHtml(x.notes).replace(/\n/g, '<br>')}</p>` : ''}</section>`).join('');
