import { useEffect, useState } from 'react';
import { getIndex, loadNoteContent, pageToHtml } from './notebookStore';
import { extractHighlights } from './revisionExtract';
import type { TodaysRevision } from './revisionData';

// The content of one "Revise today" row, shown right inside the Home box.
// Nothing here opens another screen and nothing asks the learner to confirm anything.

function htmlToText(html: string): string {
  const doc = new DOMParser().parseFromString(html, 'text/html');
  return (doc.body.textContent ?? '').replace(/\s+/g, ' ').trim();
}

function NoteBody({ id }: { id: string }) {
  const [lines, setLines] = useState<string[] | null>(null);
  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const content = await loadNoteContent(id);
        if (!content) return alive && setLines([]);
        const pages = content.pages.map((p) => ({ id: p.id, html: pageToHtml(p) }));
        // The learner's own highlights first (that is what they marked as worth revising).
        const marked = extractHighlights(pages).map((h) => h.text);
        if (marked.length > 0) return alive && setLines(marked);
        const text = pages.map((p) => htmlToText(p.html)).filter(Boolean).join('\n\n').slice(0, 1500);
        if (alive) setLines(text ? text.split('\n\n') : []);
      } catch {
        if (alive) setLines([]);
      }
    })();
    return () => { alive = false; };
  }, [id]);
  if (lines === null) return <p className="pb-3 text-sm text-gray-400 dark:text-white/40">…</p>;
  if (lines.length === 0) return <p className="pb-3 text-sm text-gray-400 dark:text-white/40">{getIndex().notes.find((n) => n.id === id)?.preview || '—'}</p>;
  return (
    <ul className="space-y-2 pb-3 text-sm leading-relaxed text-gray-700 dark:text-white/75">
      {lines.map((l, i) => <li key={i}>• {l}</li>)}
    </ul>
  );
}

function AiBody({ cacheKey }: { cacheKey: string }) {
  let summary = '';
  let points: string[] = [];
  try {
    const raw = localStorage.getItem(cacheKey);
    if (raw) {
      const n = JSON.parse(raw) as { summary?: string; keyInsights?: string[]; coreConcept?: string };
      summary = n.summary || n.coreConcept || '';
      points = Array.isArray(n.keyInsights) ? n.keyInsights : [];
    }
  } catch {
    // unreadable cache -> show nothing rather than break Home
  }
  if (!summary && points.length === 0) return <p className="pb-3 text-sm text-gray-400 dark:text-white/40">—</p>;
  return (
    <div className="space-y-2 pb-3 text-sm leading-relaxed text-gray-700 dark:text-white/75">
      {summary && <p>{summary}</p>}
      {points.length > 0 && <ul className="space-y-1.5">{points.map((p, i) => <li key={i}>• {p}</li>)}</ul>}
    </div>
  );
}

export default function RevisionBody({ item }: { item: TodaysRevision }) {
  if (item.kind === 'video' && item.refId) {
    return (
      <div className="pb-3">
        <div className="aspect-video w-full overflow-hidden rounded-xl bg-black">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${encodeURIComponent(item.refId)}?rel=0`}
            title={item.topic}
            className="h-full w-full"
            allow="accelerometer; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        </div>
        {item.channel && <p className="mt-2 text-xs text-gray-500 dark:text-white/50">{item.channel}</p>}
      </div>
    );
  }
  if (item.kind === 'note' && item.refId) return <NoteBody id={item.refId} />;
  if (item.kind === 'ai' && item.refId) return <AiBody cacheKey={item.refId} />;
  return <p className="pb-3 text-sm leading-relaxed text-gray-600 dark:text-white/70">{item.task}</p>;
}
