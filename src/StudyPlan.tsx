import { useEffect, useMemo, useRef, useState } from 'react';
import { useLanguage } from './i18n/LanguageContext';
import { format } from './i18n/format';
import { studyPlanText, type StudyPlanText } from './studyPlanText';
import { getPersonalityProfile } from './personalityProfileStore';
import { buildPlanTip } from './personalityBrief';
import {
  MAX_BOXES,
  MAX_FOLDERS,
  addBox,
  addFilesToBox,
  addFolder,
  attachNote,
  buildToday,
  endDate,
  loadPlan,
  removeBox,
  removeFileFromBox,
  removeFolder,
  renameBox,
  renameFolder,
  savePlan,
  splitBox,
  sweepExpired,
  type StudyBox,
  type StudyFolder,
  type StudyPlanState,
} from './studyPlanStore';
import { deleteStudyFile, getStudyFile } from './studyFiles';
import StudyNoteViewer from './StudyNoteViewer';
import { splitPdfBlob, storeFiles } from './studyPlanFiles';
import { askConfirm } from './dialogApi';

const card = 'p-4 rounded-2xl card';
const btn = 'px-3 py-1.5 rounded-lg text-xs font-medium transition-all border';
const btnPrimary = `${btn} bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent hover:opacity-80`;
const btnGhost = `${btn} border-gray-200 dark:border-white/10 text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10`;
const inputCls =
  'px-3 py-2 rounded-lg border border-gray-200 dark:border-white/10 bg-white dark:bg-black text-sm text-black dark:text-white';
const sectionLabel = 'text-[11px] uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2';

type Viewing = { folder: StudyFolder; box: StudyBox };

function dateLabel(locale: string): string {
  return new Date().toLocaleDateString(locale === 'hi' ? 'hi-IN' : 'en-IN', { day: 'numeric', month: 'short' });
}

export default function StudyPlan() {
  const { locale } = useLanguage();
  const s = studyPlanText[locale];
  // Folders past their end date are cleared as soon as the page opens; their files are deleted
  // from IndexedDB in the effect below.
  const expiredOnLoad = useRef<StudyFolder[]>([]);
  const [plan, setPlan] = useState<StudyPlanState>(() => {
    const swept = sweepExpired(loadPlan());
    expiredOnLoad.current = swept.expired;
    if (swept.expired.length > 0) savePlan(swept.state);
    return swept.state;
  });
  const [viewing, setViewing] = useState<Viewing | null>(null);
  const [notice, setNotice] = useState(() =>
    expiredOnLoad.current.length > 0 ? format(s.cleared, expiredOnLoad.current.map((f) => f.name).join(', ')) : ''
  );
  const [error, setError] = useState('');
  const [busyBox, setBusyBox] = useState<string | null>(null);
  const [newFolder, setNewFolder] = useState<string | null>(null);

  useEffect(() => {
    const files = expiredOnLoad.current.flatMap((f) => f.boxes.flatMap((b) => b.files));
    if (files.length) void Promise.all(files.map((f) => deleteStudyFile(f.key)));
    expiredOnLoad.current = [];
  }, []);

  const today = useMemo(() => buildToday(plan), [plan]);
  const tip = useMemo(() => buildPlanTip(getPersonalityProfile()), []);

  const planRef = useRef(plan);
  const commit = (next: StudyPlanState): boolean => {
    const ok = savePlan(next);
    planRef.current = next;
    setPlan(next);
    return ok;
  };

  const createFolder = (name: string) => {
    setNewFolder(null);
    setError('');
    if (plan.folders.length >= MAX_FOLDERS) return setError(s.folderLimit);
    commit(addFolder(plan, name, `${s.boxDefault} 1`));
  };

  const handleNewFolder = () => createFolder((newFolder ?? '').trim() || dateLabel(locale));

  const handleAddBox = (folder: StudyFolder) => {
    setError('');
    if (folder.boxes.length >= MAX_BOXES) return setError(s.boxLimit);
    commit(addBox(plan, folder.id, `${s.boxDefault} ${folder.boxes.length + 1}`));
  };

  const handleUpload = async (folder: StudyFolder, box: StudyBox, list: FileList | null) => {
    const picked = Array.from(list ?? []);
    if (picked.length === 0) return;
    setError('');
    setBusyBox(box.id);
    try {
      const stored = await storeFiles(picked);
      if (!commit(addFilesToBox(planRef.current, folder.id, box.id, stored))) throw new Error('save failed');
    } catch {
      setError(s.addFailed);
    } finally {
      setBusyBox(null);
    }
  };

  const handleRemoveFile = async (folder: StudyFolder, box: StudyBox, key: string) => {
    await deleteStudyFile(key);
    commit(removeFileFromBox(planRef.current, folder.id, box.id, key));
  };

  const handleRemoveBox = async (folder: StudyFolder, box: StudyBox) => {
    if (!(await askConfirm(s.confirmRemoveBox, { danger: true }))) return;
    await Promise.all(box.files.map((f) => deleteStudyFile(f.key)));
    commit(removeBox(planRef.current, folder.id, box.id));
  };

  const handleRemoveFolder = async (folder: StudyFolder) => {
    if (!(await askConfirm(s.confirmRemoveFolder, { danger: true }))) return;
    await Promise.all(folder.boxes.flatMap((b) => b.files).map((f) => deleteStudyFile(f.key)));
    commit(removeFolder(planRef.current, folder.id));
  };

  // Split the box's single PDF into parts — every part becomes a box inside the same folder.
  const handleSplit = async (folder: StudyFolder, box: StudyBox, parts: number) => {
    const file = box.files[0];
    setError('');
    setBusyBox(box.id);
    let made: Awaited<ReturnType<typeof splitPdfBlob>> = [];
    try {
      const blob = await getStudyFile(file.key);
      if (!blob) throw new Error('missing');
      made = await splitPdfBlob(blob, file.name, parts);
      const next = splitBox(planRef.current, folder.id, box.id, made);
      if (!savePlan(next)) throw new Error('save failed');
      planRef.current = next;
      setPlan(next);
      await deleteStudyFile(file.key);
    } catch {
      await Promise.all(made.map((m) => deleteStudyFile(m.key)));
      setError(s.splitFailed);
    } finally {
      setBusyBox(null);
    }
  };

  return (
    <div className="space-y-6">
      {notice && (
        <div className={`${card} flex items-center gap-3 text-sm`}>
          <span className="flex-1">{notice}</span>
          <button className={btnGhost} onClick={() => setNotice('')}>
            {s.close}
          </button>
        </div>
      )}

      {/* Today */}
      <section>
        <div className="flex items-center justify-between mb-3 flex-wrap gap-2">
          <h2 className="text-xl font-bold">{s.todayTitle}</h2>
          {plan.completed > 0 && <span className="text-xs text-gray-500 dark:text-white/60">{format(s.finished, plan.completed)}</span>}
        </div>
        {tip && (
          <p className="text-xs text-gray-500 dark:text-white/60 mb-3">
            {{ small: s.tipSmall, calm: s.tipCalm, talk: s.tipTalk, checklist: s.tipChecklist }[tip]}
          </p>
        )}
        <div className="space-y-4">
          <div>
            <div className={sectionLabel}>{s.todayFolder}</div>
            <div className="space-y-2">
              {today.todayFolders.map((f) => (
                <OpenFolder
                  key={f.id}
                  folder={f}
                  busyBox={busyBox}
                  onUpload={(box, l) => handleUpload(f, box, l)}
                  onOpen={(box) => setViewing({ folder: f, box })}
                  s={s}
                />
              ))}
              {today.todayFolders.length === 0 && (
                <div className={`${card} space-y-3`}>
                  <p className="text-sm text-gray-500 dark:text-white/60">{s.nothingToday}</p>
                  <button className={btnPrimary} onClick={() => createFolder(dateLabel(locale))}>
                    {s.newFolder}
                  </button>
                  {error && <p className="text-xs text-red-500">{error}</p>}
                </div>
              )}
            </div>
          </div>

          <div>
            <div className={sectionLabel}>{s.revisions}</div>
            <div className="space-y-2">
              {today.revisions.map((r) => (
                <OpenFolder
                  key={`${r.folder.id}-${r.day}`}
                  folder={r.folder}
                  badge={format(s.revisionDay, r.day)}
                  onOpen={(box) => setViewing({ folder: r.folder, box })}
                  s={s}
                />
              ))}
              {today.revisions.length === 0 && <p className="text-sm text-gray-500 dark:text-white/60">{s.allClear}</p>}
            </div>
          </div>

          {today.upcoming.length > 0 && (
            <div>
              <div className={sectionLabel}>{s.upcoming}</div>
              <div className="space-y-1">
                {today.upcoming.slice(0, 4).map((u) => (
                  <div key={`${u.folder.id}-${u.day}`} className="text-xs text-gray-500 dark:text-white/60 flex gap-2">
                    <span>{u.dueDate}</span>
                    <span className="truncate">{u.folder.name}</span>
                    <span>{format(s.revisionDay, u.day)}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Folders */}
      <section>
        <div className="flex items-center gap-2 mb-3 flex-wrap">
          <h2 className="text-xl font-bold mr-2">{s.foldersTitle}</h2>
          {newFolder === null ? (
            <button className={btnGhost} onClick={() => setNewFolder(dateLabel(locale))}>
              {s.newFolder}
            </button>
          ) : (
            <span className="flex items-center gap-2">
              <input
                autoFocus
                className={`${inputCls} py-1 text-xs`}
                value={newFolder}
                placeholder={s.folderNamePlaceholder}
                onChange={(e) => setNewFolder(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleNewFolder()}
              />
              <button className={btnPrimary} onClick={handleNewFolder}>
                {s.save}
              </button>
            </span>
          )}
        </div>

        {error && <p className="text-xs text-red-500 mb-2">{error}</p>}

        <div className="space-y-4">
          {[...plan.folders].reverse().map((folder) => (
            <FolderCard
              key={folder.id}
              folder={folder}
              busyBox={busyBox}
              s={s}
              onRename={(name) => commit(renameFolder(planRef.current, folder.id, name))}
              onRenameBox={(boxId, name) => commit(renameBox(planRef.current, folder.id, boxId, name))}
              onDelete={() => handleRemoveFolder(folder)}
              onAddBox={() => handleAddBox(folder)}
              onUpload={(box, l) => handleUpload(folder, box, l)}
              onRemoveFile={(box, k) => handleRemoveFile(folder, box, k)}
              onRemoveBox={(box) => handleRemoveBox(folder, box)}
              onSplit={(box, n) => handleSplit(folder, box, n)}
              onOpen={(box) => setViewing({ folder, box })}
            />
          ))}
        </div>
        <p className="text-[11px] text-gray-400 dark:text-white/40 mt-3">{s.onDevice}</p>
      </section>

      {viewing && (
        <StudyNoteViewer
          key={viewing.box.id}
          box={viewing.box}
          title={`${viewing.folder.name} · ${viewing.box.name}`}
          onPrepared={(noteId, imported) => commit(attachNote(planRef.current, viewing.folder.id, viewing.box.id, noteId, imported))}
          onClose={() => setViewing(null)}
        />
      )}
    </div>
  );
}

/** Today's plan: one bordered folder with its boxes; tap a box to open it. */
function OpenFolder({
  folder,
  badge,
  busyBox,
  onUpload,
  onOpen,
  s,
}: {
  folder: StudyFolder;
  badge?: string;
  busyBox?: string | null;
  /** Only today's folder passes this: its empty boxes then show an upload button right here. */
  onUpload?: (box: StudyBox, l: FileList | null) => void;
  onOpen: (box: StudyBox) => void;
  s: StudyPlanText;
}) {
  const boxes = folder.boxes.filter((b) => b.files.length > 0 || onUpload);
  return (
    <div className={`${card} space-y-3`}>
      <div className="flex items-center gap-2">
        <div className="flex-1 min-w-0 font-semibold truncate">{folder.name}</div>
        {badge && <span className="text-xs rounded-full px-2 py-0.5 bg-indigo-600 text-white dark:bg-indigo-500">{badge}</span>}
      </div>
      <div className="space-y-2">
        {boxes.map((b) => (
          <div key={b.id} className="flex items-center gap-3 rounded-xl border border-gray-200 dark:border-white/10 px-3 py-2">
            <span className="flex-1 min-w-0 truncate text-sm">{b.name}</span>
            {b.files.length > 0 ? (
              <button className={btnPrimary} onClick={() => onOpen(b)}>
                {s.open}
              </button>
            ) : (
              <UploadButton busy={busyBox === b.id} label={s.addFiles} onPick={(l) => onUpload?.(b, l)} />
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

/** Primary button that opens the file picker (photos or PDFs). */
function UploadButton({ label, busy, onPick }: { label: string; busy: boolean; onPick: (l: FileList | null) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <>
      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*,application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          onPick(e.target.files);
          e.target.value = '';
        }}
      />
      <button className={btnPrimary} onClick={() => inputRef.current?.click()} disabled={busy}>
        {busy ? '…' : label}
      </button>
    </>
  );
}

/** Inline text field that saves when you leave it. */
function NameField({ value, onSave, className, placeholder }: { value: string; onSave: (v: string) => void; className: string; placeholder: string }) {
  const [v, setV] = useState(value);
  useEffect(() => setV(value), [value]);
  return (
    <input
      className={className}
      value={v}
      placeholder={placeholder}
      onChange={(e) => setV(e.target.value)}
      onBlur={() => {
        const t = v.trim();
        if (!t) setV(value);
        else if (t !== value) onSave(t);
      }}
    />
  );
}

function FolderCard({
  folder,
  busyBox,
  s,
  onRename,
  onRenameBox,
  onDelete,
  onAddBox,
  onUpload,
  onRemoveFile,
  onRemoveBox,
  onSplit,
  onOpen,
}: {
  folder: StudyFolder;
  busyBox: string | null;
  s: StudyPlanText;
  onRename: (name: string) => void;
  onRenameBox: (boxId: string, name: string) => void;
  onDelete: () => void;
  onAddBox: () => void;
  onUpload: (box: StudyBox, l: FileList | null) => void;
  onRemoveFile: (box: StudyBox, key: string) => void;
  onRemoveBox: (box: StudyBox) => void;
  onSplit: (box: StudyBox, parts: number) => void;
  onOpen: (box: StudyBox) => void;
}) {
  return (
    <div className={`${card} space-y-3`}>
      <div className="flex items-start gap-2">
        <div className="flex-1 min-w-0">
          <NameField
            value={folder.name}
            onSave={onRename}
            placeholder={s.folderNamePlaceholder}
            className="w-full bg-transparent text-lg font-bold outline-none"
          />
          <div className="text-xs text-gray-500 dark:text-white/60">
            {folder.date} · {format(s.boxCount, folder.boxes.length)} · {format(s.folderEnds, endDate(folder))}
          </div>
        </div>
        <button className="text-xs text-gray-400 hover:text-black dark:hover:text-white shrink-0" onClick={onDelete}>
          {s.deleteFolder}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {folder.boxes.map((box) => (
          <BoxCard
            key={box.id}
            box={box}
            busy={busyBox === box.id}
            s={s}
            onRename={(name) => onRenameBox(box.id, name)}
            onUpload={(l) => onUpload(box, l)}
            onRemoveFile={(k) => onRemoveFile(box, k)}
            onRemoveBox={() => onRemoveBox(box)}
            onSplit={(n) => onSplit(box, n)}
            onOpen={() => onOpen(box)}
          />
        ))}
        <button
          onClick={onAddBox}
          className="rounded-xl border border-dashed border-gray-300 dark:border-white/20 text-sm font-medium text-gray-600 dark:text-white/70 hover:bg-gray-100 dark:hover:bg-white/10 min-h-[6rem]"
        >
          {s.addBox}
        </button>
      </div>
    </div>
  );
}

function BoxCard({
  box,
  busy,
  s,
  onRename,
  onUpload,
  onRemoveFile,
  onRemoveBox,
  onSplit,
  onOpen,
}: {
  box: StudyBox;
  busy: boolean;
  s: StudyPlanText;
  onRename: (name: string) => void;
  onUpload: (l: FileList | null) => void;
  onRemoveFile: (key: string) => void;
  onRemoveBox: () => void;
  onSplit: (parts: number) => void;
  onOpen: () => void;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [parts, setParts] = useState(2);
  const canSplit = !box.noteId && box.files.length === 1 && box.files[0].kind === 'pdf';

  return (
    <div className="rounded-xl border border-gray-200 dark:border-white/10 p-3 flex flex-col gap-3">
      <div className="flex items-center gap-2">
        <NameField
          value={box.name}
          onSave={onRename}
          placeholder={s.boxNamePlaceholder}
          className="flex-1 min-w-0 bg-transparent font-semibold outline-none"
        />
        <button className="text-xs text-gray-400 hover:text-black dark:hover:text-white shrink-0" onClick={onRemoveBox}>
          {s.removeBox}
        </button>
      </div>

      {box.files.length > 0 && (
        <ul className="space-y-1">
          {box.files.map((f) => (
            <li key={f.key} className="flex items-center gap-2 text-xs">
              <span className="flex-1 min-w-0 truncate">{f.name}</span>
              {!f.imported && (
                <button className="text-gray-400 hover:text-black dark:hover:text-white" onClick={() => onRemoveFile(f.key)}>
                  {s.removeFile}
                </button>
              )}
            </li>
          ))}
        </ul>
      )}

      <input
        ref={inputRef}
        type="file"
        multiple
        accept="image/*,application/pdf,.pdf"
        className="hidden"
        onChange={(e) => {
          onUpload(e.target.files);
          e.target.value = '';
        }}
      />
      <button
        className={`rounded-lg border border-dashed border-gray-300 dark:border-white/20 py-3 text-xs text-gray-500 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10 ${
          box.files.length === 0 ? 'min-h-[4rem]' : ''
        }`}
        onClick={() => inputRef.current?.click()}
        disabled={busy}
      >
        {busy ? '…' : box.files.length === 0 ? s.uploadHere : s.addFiles}
      </button>

      {canSplit && (
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-white/60 flex-wrap">
          <span>{s.splitLabel}</span>
          <select className={`${inputCls} py-1 text-xs`} value={parts} onChange={(e) => setParts(Number(e.target.value))} disabled={busy}>
            {[2, 3, 4, 5].map((n) => (
              <option key={n} value={n}>
                {format(s.parts, n)}
              </option>
            ))}
          </select>
          <button className={btnGhost} onClick={() => onSplit(parts)} disabled={busy}>
            {s.splitBtn}
          </button>
        </div>
      )}

      {box.files.length > 0 && (
        <button className={btnGhost} onClick={onOpen}>
          {s.open}
        </button>
      )}
    </div>
  );
}
