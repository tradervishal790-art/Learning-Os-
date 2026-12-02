import { useEffect, useRef, useState } from 'react';
import { openPdf, type OpenPdf } from './pdfTools';

// Shows a PDF as page images inside the app. Phone browsers cannot show a PDF inside an
// <iframe> (they show a grey "PDF + Open" placeholder that does nothing), so we draw each
// page ourselves with pdf.js. Works on-device, no network.

function Page({ pdf, n, width }: { pdf: OpenPdf; n: number; width: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const c = ref.current;
    if (c) void pdf.renderPage(n, c, width).catch(() => undefined);
  }, [pdf, n, width]);
  return <canvas ref={ref} className="block mx-auto rounded-lg bg-white shadow" />;
}

export default function PdfPages({ blob, name }: { blob: Blob; name: string }) {
  const box = useRef<HTMLDivElement>(null);
  const [pdf, setPdf] = useState<OpenPdf | null>(null);
  const [failed, setFailed] = useState(false);
  const [width, setWidth] = useState(0);

  useEffect(() => {
    const measure = () => setWidth(Math.floor(box.current?.clientWidth ?? 0));
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, []);

  useEffect(() => {
    let dead = false;
    let doc: OpenPdf | null = null;
    setPdf(null);
    setFailed(false);
    (async () => {
      try {
        doc = await openPdf(await blob.arrayBuffer());
        if (dead) doc.destroy();
        else setPdf(doc);
      } catch {
        if (!dead) setFailed(true);
      }
    })();
    return () => {
      dead = true;
      doc?.destroy();
    };
  }, [blob]);

  return (
    <div ref={box} className="w-full space-y-3" aria-label={name}>
      {failed && <p className="p-4 text-sm text-gray-500 dark:text-white/60">Could not show this PDF.</p>}
      {!pdf && !failed && <p className="p-4 text-sm text-gray-400 dark:text-white/40">…</p>}
      {pdf && width > 0 && Array.from({ length: pdf.numPages }, (_, i) => <Page key={i} pdf={pdf} n={i + 1} width={width} />)}
    </div>
  );
}
