import { useMemo, useState } from 'react';
import { Archive, Check, LoaderCircle } from 'lucide-react';
import { format } from './i18n/format';
import type { NoteMeta } from './notebookStore';
import { downloadNotes, type DocxLabels, type DownloadFormat } from './noteBulkExport';
import { Dialog } from './NoteTools';

// "Download notes" — the student ticks the notes they want and picks a format (PDF, Word, Markdown, Text).
// One note arrives as one file, several as one .zip. The full restorable backup stays one tap away.

type L = Record<string, string>;

const FORMATS: DownloadFormat[] = ['pdf', 'docx', 'md', 'txt'];

export default function NoteDownloadDialog({
  notes, initialIds, labels: t, docxLabels, untitled, onClose, onMessage, onBackup,
}: {
  notes: NoteMeta[];
  initialIds: string[];
  labels: L;
  docxLabels: DocxLabels;
  untitled: string;
  onClose: () => void;
  onMessage: (m: string) => void;
  onBackup: () => void;
}) {
  const valid = useMemo(() => new Set(notes.map((n) => n.id)), [notes]);
  const [picked, setPicked] = useState<Set<string>>(() => new Set(initialIds.filter((id) => valid.has(id))));
  const [fmt, setFmt] = useState<DownloadFormat>('pdf');
  const [progress, setProgress] = useState<{ done: number; total: number } | null>(null);
  const busy = progress !== null;

  const allPicked = notes.length > 0 && picked.size === notes.length;
  const toggle = (id: string) =>
    setPicked((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  const go = async () => {
    if (busy || picked.size === 0) return;
    // keep the library order, not the order of ticking
    const ids = notes.filter((n) => picked.has(n.id)).map((n) => n.id);
    setProgress({ done: 0, total: ids.length });
    try {
      const r = await downloadNotes(ids, fmt, docxLabels, (done, total) => setProgress({ done, total }));
      if (r.saved === 0) {
        onMessage(t.fail);
        setProgress(null);
        return;
      }
      onMessage(format(t.done, r.saved) + (r.skipped > 0 ? ` ${format(t.skipped, r.skipped)}` : ''));
      onClose();
    } catch {
      onMessage(t.fail);
      setProgress(null);
    }
  };

  const fmtName = (f: DownloadFormat) => ({ pdf: t.fmtPdf, docx: t.fmtDocx, md: t.fmtMd, txt: t.fmtTxt })[f];

  return (
    <Dialog title={t.title} closeLabel={t.close} onClose={busy ? () => undefined : onClose}>
      {notes.length === 0 ? (
        <p className="text-sm text-gray-500 dark:text-white/60">{t.none}</p>
      ) : (
        <>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs text-gray-500 dark:text-white/60">{format(t.count, picked.size, notes.length)}</span>
            <button
              className="text-xs font-medium text-indigo-600 dark:text-indigo-300 min-h-9 px-2 disabled:opacity-40"
              disabled={busy}
              onClick={() => setPicked(allPicked ? new Set() : new Set(notes.map((n) => n.id)))}
            >
              {allPicked ? t.clearAll : t.selectAll}
            </button>
          </div>

          <ul className="max-h-[38dvh] overflow-y-auto space-y-1.5 pr-0.5" aria-label={t.title}>
            {notes.map((n) => {
              const on = picked.has(n.id);
              return (
                <li key={n.id}>
                  <label
                    className={`flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border px-3 py-2 ${
                      on ? 'border-indigo-500 bg-indigo-50 dark:bg-indigo-500/10' : 'border-gray-200 dark:border-white/10'
                    }`}
                  >
                    <input type="checkbox" checked={on} disabled={busy} onChange={() => toggle(n.id)} className="h-5 w-5 shrink-0 accent-indigo-600" />
                    <span className="min-w-0 flex-1">
                      <span className="block truncate text-sm font-medium">{n.title || untitled}</span>
                      <span className="block text-xs text-gray-500 dark:text-white/60">
                        {new Date(n.updatedAt).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })} · {format(t.pages, n.pageCount)}
                      </span>
                    </span>
                  </label>
                </li>
              );
            })}
          </ul>

          <div className="mt-4">
            <div className="mb-1.5 text-xs font-medium text-gray-500 dark:text-white/60">{t.formatLabel}</div>
            <div role="radiogroup" aria-label={t.formatLabel} className="grid grid-cols-4 gap-1.5">
              {FORMATS.map((f) => (
                <button
                  key={f}
                  role="radio"
                  aria-checked={fmt === f}
                  disabled={busy}
                  onClick={() => setFmt(f)}
                  className={`min-h-11 rounded-xl border px-1 text-sm font-medium disabled:opacity-40 ${
                    fmt === f ? 'border-indigo-600 bg-indigo-600 text-white' : 'border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/5'
                  }`}
                >
                  {fmtName(f)}
                </button>
              ))}
            </div>
            <p className="mt-2 text-xs text-gray-500 dark:text-white/60">{picked.size > 1 ? t.zipHint : fmt === 'pdf' ? t.pdfHint : ' '}</p>
          </div>

          <button
            onClick={() => void go()}
            disabled={busy || picked.size === 0}
            className="mt-3 w-full min-h-12 rounded-xl bg-indigo-600 text-white text-sm font-semibold disabled:opacity-40 inline-flex items-center justify-center gap-2"
          >
            {busy ? (
              <>
                <LoaderCircle size={16} className="animate-spin" aria-hidden="true" />
                {format(t.working, Math.min(progress.done + 1, progress.total), progress.total)}
              </>
            ) : (
              <>
                <Check size={16} aria-hidden="true" />
                {format(t.button, picked.size)}
              </>
            )}
          </button>
        </>
      )}

      <button
        onClick={() => {
          onClose();
          onBackup();
        }}
        disabled={busy}
        className="mt-3 w-full min-h-11 rounded-xl border border-gray-200 dark:border-white/10 px-3 text-left text-xs text-gray-600 dark:text-white/70 hover:bg-gray-50 dark:hover:bg-white/5 inline-flex items-center gap-2 disabled:opacity-40"
      >
        <Archive size={14} className="shrink-0" aria-hidden="true" />
        <span>{t.backup}</span>
      </button>
    </Dialog>
  );
}
