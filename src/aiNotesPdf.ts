import { downloadBlob, fileName } from './noteExport';

// AI notes (Deep Notes) as a PDF file. The text is escaped first; only **bold** is turned into emphasis.

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const line = (s: string) => `<p>${esc(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')}</p>`;

export interface AiNoteSection {
  label: string;
  content: string | string[] | null | undefined;
}

export function aiNotesToHtml(topic: string, sections: AiNoteSection[]): string {
  const body = sections
    .map((s) => {
      const items = Array.isArray(s.content) ? s.content : typeof s.content === 'string' ? [s.content] : [];
      const text = items
        .flatMap((it) => String(it).split('\n'))
        .map((l) => l.trim())
        .filter(Boolean)
        .map(line)
        .join('');
      return text ? `<section><h2>${esc(s.label)}</h2>${text}</section>` : '';
    })
    .join('');
  return `<!doctype html><html><head><meta charset="utf-8"><title>${esc(topic)}</title>
<style>body{font:16px/1.6 system-ui,sans-serif;color:#111}h1{font-size:1.8rem;margin:0 0 1rem}h2{font-size:1.1rem;margin:1.6rem 0 .4rem;padding-top:.6rem;border-top:1px solid #ddd}p{margin:.35rem 0}</style></head><body><h1>${esc(topic)}</h1>${body}</body></html>`;
}

export async function downloadAiNotesPdf(topic: string, sections: AiNoteSection[]): Promise<void> {
  const { htmlToPdfBlob } = await import('./notePdf');
  downloadBlob(fileName(topic, 'pdf'), await htmlToPdfBlob(topic, aiNotesToHtml(topic, sections)));
}
