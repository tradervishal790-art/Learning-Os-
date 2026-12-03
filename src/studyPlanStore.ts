// ============================================================
// studyPlanStore.ts — "My files": one FOLDER per day of study content.
//
// Rules (decided with Vishal):
//  - A folder = one day's content. Inside it are sub-boxes (one per subject / part), each
//    holding any photos or PDFs. A long PDF can be split into 2-5 sub-boxes inside the folder.
//  - The folder's date is the day it was made. It comes back on Day +1, +3, +7 and +15.
//  - There is NO Done button and no tracking of what was read: the app only presents the
//    right folder on the right day. A day that is missed is simply gone (nothing "overdue").
//  - The day after its Day +15 date the folder and its files are cleared automatically.
//    Notes made from the files stay in the Notes library.
//  - Metadata lives in localStorage; the files live in IndexedDB (studyFiles.ts).
//    No AI, no cloud — this device only.
// ============================================================

export const CHECKPOINTS = [1, 3, 7, 15] as const;
export const MAX_FOLDERS = 20;
export const MAX_BOXES = 12;

const KEY = 'learning_os_study_plan';
const BACKUP_KEY = 'learning_os_study_plan_v2_backup';

export interface StudyFile {
  key: string; // IndexedDB key
  name: string;
  kind: 'pdf' | 'image';
  /** Already moved into the box's note (the file now lives in the Notes store). */
  imported?: boolean;
}

/** A sub-box inside a folder (one subject, or one part of a split PDF). */
export interface StudyBox {
  id: string;
  name: string;
  files: StudyFile[];
  /** Notes note holding this box's files (created on first Open). Kept when the folder clears. */
  noteId?: string;
}

export interface StudyFolder {
  id: string;
  name: string;
  /** Local date (YYYY-MM-DD) the folder was made — Day 0. */
  date: string;
  boxes: StudyBox[];
}

export interface StudyPlanState {
  version: 3;
  folders: StudyFolder[];
  /** Folders that reached their end date and were cleared. */
  completed: number;
}

const empty = (): StudyPlanState => ({ version: 3, folders: [], completed: 0 });

export function todayKey(d = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

function parseKey(k: string): Date {
  const [y, m, d] = k.split('-').map(Number);
  return new Date(y, m - 1, d, 12);
}

export function addDays(k: string, n: number): string {
  const d = parseKey(k);
  d.setDate(d.getDate() + n);
  return todayKey(d);
}

export function daysBetween(from: string, to: string): number {
  return Math.round((parseKey(to).getTime() - parseKey(from).getTime()) / 86400000);
}

export function newId(): string {
  return `st_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 7)}`;
}

// ---- migration: old boxes (T1, T2, ...) -> folders --------------------------------------------

/** "Book_Summary (pages 1-12).pdf" -> "Book_Summary" (parts of one split file share this). */
export function baseFileName(name: string): string {
  return name.replace(/\.[^.]+$/, '').replace(/\s*\(pages?\s[^)]*\)\s*$/i, '').trim();
}

interface OldTopic {
  id: string;
  subject: string;
  seq: number;
  files: StudyFile[];
  noteId?: string;
  learnedOn: string | null;
}

/** Boxes cut from the same file (same subject + same base name) become ONE folder with parts. */
export function migrateV2(old: { topics: OldTopic[] }, today = todayKey()): StudyPlanState {
  const groups = new Map<string, OldTopic[]>();
  for (const t of [...old.topics].sort((a, b) => a.seq - b.seq)) {
    if (!t.files || t.files.length === 0) continue; // empty boxes carry nothing
    const key = `${t.subject}::${baseFileName(t.files[0].name)}`;
    groups.set(key, [...(groups.get(key) ?? []), t]);
  }
  const folders: StudyFolder[] = [];
  for (const list of groups.values()) {
    const dates = list.map((t) => t.learnedOn).filter((d): d is string => !!d).sort();
    const many = list.length > 1;
    folders.push({
      id: newId(),
      name: baseFileName(list[0].files[0].name) || list[0].subject,
      date: dates[0] ?? today,
      boxes: list.map((t, i) => ({
        id: t.id,
        name: many ? `Part ${i + 1}` : t.subject,
        files: t.files,
        ...(t.noteId ? { noteId: t.noteId } : {}),
      })),
    });
  }
  folders.sort((a, b) => a.date.localeCompare(b.date));
  return { ...empty(), folders };
}

export function loadPlan(): StudyPlanState {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return empty();
    const p = JSON.parse(raw);
    if (!p) return empty();
    if (p.version === 3 && Array.isArray(p.folders)) return { ...empty(), ...p };
    if (p.version === 2 && Array.isArray(p.topics)) {
      const migrated = migrateV2(p);
      try {
        localStorage.setItem(BACKUP_KEY, raw); // keep the old data once, just in case
        localStorage.setItem(KEY, JSON.stringify(migrated));
      } catch {
        // storage full: the migrated view still works in memory
      }
      return migrated;
    }
    return empty();
  } catch {
    return empty();
  }
}

/** Returns false if the browser refused to store it (storage full). */
export function savePlan(s: StudyPlanState): boolean {
  try {
    localStorage.setItem(KEY, JSON.stringify(s));
    return true;
  } catch {
    return false;
  }
}

// ---- edits -------------------------------------------------------------------------------------

const mapFolder = (s: StudyPlanState, id: string, fn: (f: StudyFolder) => StudyFolder): StudyPlanState => ({
  ...s,
  folders: s.folders.map((f) => (f.id === id ? fn(f) : f)),
});

const mapBox = (s: StudyPlanState, folderId: string, boxId: string, fn: (b: StudyBox) => StudyBox): StudyPlanState =>
  mapFolder(s, folderId, (f) => ({ ...f, boxes: f.boxes.map((b) => (b.id === boxId ? fn(b) : b)) }));

/** New folder for `date` (default today) with one empty box, ready for files. */
export function addFolder(state: StudyPlanState, name: string, boxName: string, date = todayKey()): StudyPlanState {
  if (state.folders.length >= MAX_FOLDERS) return state;
  const folder: StudyFolder = { id: newId(), name, date, boxes: [{ id: newId(), name: boxName, files: [] }] };
  return { ...state, folders: [...state.folders, folder] };
}

export function renameFolder(state: StudyPlanState, id: string, name: string): StudyPlanState {
  return mapFolder(state, id, (f) => ({ ...f, name }));
}

export function removeFolder(state: StudyPlanState, id: string): StudyPlanState {
  return { ...state, folders: state.folders.filter((f) => f.id !== id) };
}

export function addBox(state: StudyPlanState, folderId: string, name: string): StudyPlanState {
  return mapFolder(state, folderId, (f) =>
    f.boxes.length >= MAX_BOXES ? f : { ...f, boxes: [...f.boxes, { id: newId(), name, files: [] }] }
  );
}

export function renameBox(state: StudyPlanState, folderId: string, boxId: string, name: string): StudyPlanState {
  return mapBox(state, folderId, boxId, (b) => ({ ...b, name }));
}

export function removeBox(state: StudyPlanState, folderId: string, boxId: string): StudyPlanState {
  return mapFolder(state, folderId, (f) => ({ ...f, boxes: f.boxes.filter((b) => b.id !== boxId) }));
}

export function addFilesToBox(state: StudyPlanState, folderId: string, boxId: string, files: StudyFile[]): StudyPlanState {
  return mapBox(state, folderId, boxId, (b) => ({ ...b, files: [...b.files, ...files] }));
}

export function removeFileFromBox(state: StudyPlanState, folderId: string, boxId: string, key: string): StudyPlanState {
  return mapBox(state, folderId, boxId, (b) => ({ ...b, files: b.files.filter((x) => x.key !== key) }));
}

/** Splitting a PDF: the box is replaced, in place, by one box per part (all inside the same folder). */
export function splitBox(state: StudyPlanState, folderId: string, boxId: string, parts: StudyFile[]): StudyPlanState {
  return mapFolder(state, folderId, (f) => {
    const i = f.boxes.findIndex((b) => b.id === boxId);
    if (i < 0) return f;
    const base = f.boxes[i].name;
    const made: StudyBox[] = parts.map((p, j) => ({ id: newId(), name: `${base} · ${j + 1}/${parts.length}`, files: [p] }));
    return { ...f, boxes: [...f.boxes.slice(0, i), ...made, ...f.boxes.slice(i + 1)] };
  });
}

/** Records the box's note and flags the given files as moved into it. */
export function attachNote(state: StudyPlanState, folderId: string, boxId: string, noteId: string, imported: string[]): StudyPlanState {
  return mapBox(state, folderId, boxId, (b) => ({
    ...b,
    noteId,
    files: b.files.map((f) => (imported.includes(f.key) ? { ...f, imported: true } : f)),
  }));
}

// ---- dates -------------------------------------------------------------------------------------

/** The last day a folder is still available (its Day +15 date). */
export function endDate(f: StudyFolder): string {
  return addDays(f.date, CHECKPOINTS[CHECKPOINTS.length - 1]);
}

/** Clears every folder whose end date has passed. */
export function sweepExpired(state: StudyPlanState, today = todayKey()): { state: StudyPlanState; expired: StudyFolder[] } {
  const expired = state.folders.filter((f) => daysBetween(endDate(f), today) > 0);
  if (expired.length === 0) return { state, expired };
  return {
    state: { ...state, folders: state.folders.filter((f) => !expired.includes(f)), completed: state.completed + expired.length },
    expired,
  };
}

export interface FolderTask {
  folder: StudyFolder;
  day: number;
  dueDate: string;
}

export interface TodayView {
  /** Folders made today (Day 0). */
  todayFolders: StudyFolder[];
  /** Folders whose Day +1/+3/+7/+15 is today. Missed days are not carried over. */
  revisions: FolderTask[];
  upcoming: FolderTask[];
}

export function buildToday(state: StudyPlanState, today = todayKey()): TodayView {
  const todayFolders = state.folders.filter((f) => f.date === today);
  const revisions: FolderTask[] = [];
  const upcoming: FolderTask[] = [];
  for (const folder of state.folders) {
    for (const day of CHECKPOINTS) {
      const dueDate = addDays(folder.date, day);
      const diff = daysBetween(today, dueDate);
      if (diff === 0) revisions.push({ folder, day, dueDate });
      else if (diff > 0) upcoming.push({ folder, day, dueDate });
    }
  }
  upcoming.sort((a, b) => a.dueDate.localeCompare(b.dueDate));
  return { todayFolders, revisions, upcoming };
}
