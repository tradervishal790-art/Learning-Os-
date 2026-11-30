import { RotateCcw, Check } from 'lucide-react';
import { useTranslation } from './i18n/LanguageContext';
import { addToRevision, removeFromRevision, useInRevision, type RevisionItemKind } from './revisionItemsStore';

/** One tap adds this video / note to the revision engine (day 1, 3, 5, 7, 15); tap again removes it. */
export default function RevisionAddButton({
  kind, refId, title, channel, className = '',
}: { kind: RevisionItemKind; refId: string; title: string; channel?: string; className?: string }) {
  const t = useTranslation().revisionAdd;
  const added = useInRevision(kind, refId);
  return (
    <button
      type="button"
      onClick={() => (added ? removeFromRevision(kind, refId) : addToRevision({ kind, refId, title, channel }))}
      aria-pressed={added}
      className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition border ${
        added
          ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent'
          : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'
      } ${className}`}
    >
      {added ? <Check className="w-4 h-4" strokeWidth={2.2} /> : <RotateCcw className="w-4 h-4" strokeWidth={1.9} />}
      {added ? t.added : t.add}
    </button>
  );
}
