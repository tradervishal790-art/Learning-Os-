import { useEffect, useState } from 'react';
import { loadNoteContent, pageToHtml } from './notebookStore';
import { extractHighlights } from './revisionExtract';

// Home preview for a "My files" revision row: what the learner marked on Day 0, right in the box.
// Typed highlights are shown as text; handwriting can't be turned into text, so those pages are listed.

export default function StudyPreview({ noteId, onOpen }: { noteId?: string; onOpen: () => void }) {
  const [lines, setLines] = useState<string[] | null>(null);
  const [marked, setMarked] = useState<number[]>([]);

  useEffect(() => {
    let alive = true;
    (async () => {
      try {
        const content = noteId ? await loadNoteContent(noteId) : null;
        if (!content) return alive && setLines([]);
        const pages = content.pages.map((p) => ({ id: p.id, html: pageToHtml(p) }));
        const hl = extractHighlights(pages).map((h) => h.text);
        const ink = content.pages
          .map((p, i) => ((p.hasInk || p.ink?.length) ? p.pdf?.pageNumber ?? i + 1 : 0))
          .filter(Boolean);
        if (alive) {
          setLines(hl);
          setMarked(ink);
        }
      } catch {
        if (alive) setLines([]);
      }
    })();
    return () => { alive = false; };
  }, [noteId]);

  if (lines === null) return <p className="pb-3 text-sm text-gray-400 dark:text-white/40">…</p>;
  return (
    <div className="space-y-2 pb-3 text-sm leading-relaxed text-gray-700 dark:text-white/75">
      {lines.length > 0 && <ul className="space-y-2">{lines.map((l, i) => <li key={i}>• {l}</li>)}</ul>}
      {marked.length > 0 && <p>✍️ Pages: {marked.join(', ')}</p>}
      {lines.length === 0 && marked.length === 0 && <p className="text-gray-400 dark:text-white/40">—</p>}
      <button type="button" onClick={onOpen} className="rounded-lg bg-indigo-600 px-3 py-1.5 text-xs font-semibold text-white dark:bg-indigo-500">
        Open
      </button>
    </div>
  );
}
