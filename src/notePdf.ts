import type { NotePage } from './notebookStore';
import { imagesAsDataUrls, noteToHtml } from './noteExport';

// A real .pdf FILE for a note (no print dialog). The note is drawn by the browser (so Hindi / Hinglish text,
// highlights, tables, photos and handwriting all look right), then placed on A4 pages. The two libraries are
// loaded only now: most students never export.

const CSS_W = 794; // A4 width at 96 dpi
const PAGE_W = 210;
const PAGE_H = 297;
const MARGIN = 12;
const CONTENT_W = PAGE_W - MARGIN * 2;
const MAX_CANVAS_H = 14000; // keeps one drawing under the canvas limit of phones
// html2canvas draws text a few pixels lower than the browser does. With nothing below a block's last line,
// the tails of letters like g, y and the matras of Hindi were cut off. This empty strip gives them room.
const BLOCK_SLACK_PX = 12;

/** Cut a canvas strip [y, y+h) into its own canvas. */
function strip(src: HTMLCanvasElement, y: number, h: number): HTMLCanvasElement {
  const c = document.createElement('canvas');
  c.width = src.width;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) {
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, h);
    ctx.drawImage(src, 0, y, src.width, h, 0, 0, src.width, h);
  }
  return c;
}

/** Look upward from `want` for an empty (white) row so a page break does not cut through a line of text. */
function quietRow(src: HTMLCanvasElement, want: number, reach: number): number {
  const ctx = src.getContext('2d', { willReadFrequently: true });
  if (!ctx) return want;
  const top = Math.max(1, want - reach);
  for (let y = want; y > top; y--) {
    const row = ctx.getImageData(0, y, src.width, 1).data;
    let ink = false;
    for (let i = 0; i < row.length; i += 16) {
      if (row[i] < 245 || row[i + 1] < 245 || row[i + 2] < 245) {
        ink = true;
        break;
      }
    }
    if (!ink) return y;
  }
  return want;
}

export async function noteToPdfBlob(title: string, pages: NotePage[], opts: { ink?: boolean } = {}): Promise<Blob> {
  const images = await imagesAsDataUrls(pages);
  return htmlToPdfBlob(title, noteToHtml(title, pages, { ink: opts.ink, images }));
}

/** Any self-contained page of HTML (it must hold one <style> block) as a PDF file. Also used for AI notes. */
export async function htmlToPdfBlob(title: string, html: string): Promise<Blob> {
  const [{ default: html2canvas }, { jsPDF }] = await Promise.all([import('html2canvas'), import('jspdf')]);

  // Hidden frame at A4 width. No scripts run in it (sandbox), and it is removed afterwards.
  const frame = document.createElement('iframe');
  frame.setAttribute('sandbox', 'allow-same-origin');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = `position:fixed;left:-10000px;top:0;width:${CSS_W}px;height:1200px;border:0;visibility:hidden`;
  document.body.appendChild(frame);
  try {
    await new Promise<void>((resolve, reject) => {
      frame.onload = () => resolve();
      frame.onerror = () => reject(new Error('frame'));
      frame.srcdoc = html.replace(
        '</style>',
        `body{margin:0!important;padding:24px!important;max-width:none!important;background:#fff}body>*{padding-bottom:${BLOCK_SLACK_PX}px!important}</style>`
      );
    });
    const doc = frame.contentDocument;
    if (!doc) throw new Error('frame');
    await doc.fonts?.ready?.catch(() => undefined);
    // let photos finish decoding before drawing
    await Promise.all(Array.from(doc.images).map((im) => (im.decode ? im.decode().catch(() => undefined) : undefined)));

    // The title and each page of the note are drawn one by one, so a long note never makes one huge canvas.
    const blocks = Array.from(doc.body.children) as HTMLElement[];
    const pdf = new jsPDF({ unit: 'mm', format: 'a4', compress: true });
    pdf.setProperties({ title: title || 'Untitled', creator: 'Learning OS' });
    let y = MARGIN;
    let first = true;

    for (const el of blocks) {
      const h = el.scrollHeight;
      if (h === 0) continue;
      const scale = Math.min(1.5, MAX_CANVAS_H / h);
      const canvas = await html2canvas(el, { scale, backgroundColor: '#fff', useCORS: false, logging: false, windowWidth: CSS_W });
      const mmPerPx = CONTENT_W / canvas.width;
      let from = 0;
      while (from < canvas.height) {
        let room = PAGE_H - MARGIN - y;
        // too little room left on this sheet for anything useful: start the next sheet
        if (room < 18 && !first) {
          pdf.addPage();
          y = MARGIN;
          room = PAGE_H - MARGIN * 2;
        }
        let take = canvas.height - from;
        if (take * mmPerPx > room) {
          take = Math.floor(room / mmPerPx);
          take = quietRow(canvas, from + take, Math.floor(take * 0.25)) - from;
          if (take < 1) take = Math.floor(room / mmPerPx);
        }
        const piece = from === 0 && take === canvas.height ? canvas : strip(canvas, from, take);
        pdf.addImage(piece.toDataURL('image/jpeg', 0.82), 'JPEG', MARGIN, y, CONTENT_W, take * mmPerPx);
        first = false;
        from += take;
        y += take * mmPerPx + 2;
        if (from < canvas.height) {
          pdf.addPage();
          y = MARGIN;
        }
      }
    }
    return pdf.output('blob');
  } finally {
    frame.remove();
  }
}
