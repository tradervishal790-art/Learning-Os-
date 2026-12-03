import { Suspense, lazy, useEffect, useRef, useState } from 'react';
import { useLanguage } from './i18n/LanguageContext';
import { studyPlanText } from './studyPlanText';
import { ensureStudyNote } from './studyNote';
import { askConfirm } from './dialogApi';
import type { StudyTopic } from './studyPlanStore';

const btnGhost =
  'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border border-gray-200 dark:border-white/10 text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10';

const NoteEditor = lazy(() => import('./NoteEditor'));

/** Opens the box as a Notes note (pen, highlighter, zoom...). Closing asks whether to mark it done. */
export default function StudyNoteViewer({
  topic,
  title,
  onPrepared,
  onDone,
  onClose,
}: {
  topic: StudyTopic;
  title: string;
  onPrepared: (noteId: string, imported: string[]) => void;
  onDone: () => void;
  onClose: () => void;
}) {
  const { locale } = useLanguage();
  const s = studyPlanText[locale];
  const [noteId, setNoteId] = useState<string | null>(null);
  const [failed, setFailed] = useState(false);
  const started = useRef(false);

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    ensureStudyNote(topic, title)
      .then((r) => {
        onPrepared(r.noteId, r.imported);
        setNoteId(r.noteId);
      })
      .catch(() => setFailed(true));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const leave = async () => {
    if (await askConfirm(s.markDone, { confirmLabel: s.done })) onDone();
    else onClose();
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-white dark:bg-black text-black dark:text-white">
      {failed ? (
        <div className="p-6 space-y-4">
          <p className="text-sm text-gray-500 dark:text-white/60">{s.openFailed}</p>
          <button className={btnGhost} onClick={onClose}>
            {s.close}
          </button>
        </div>
      ) : !noteId ? (
        <p className="p-6 text-sm text-gray-500 dark:text-white/60">{s.preparing}</p>
      ) : (
        <Suspense fallback={<p className="p-6 text-sm text-gray-500 dark:text-white/60">{s.preparing}</p>}>
          <NoteEditor id={noteId} onBack={() => void leave()} />
        </Suspense>
      )}
    </div>
  );
}
