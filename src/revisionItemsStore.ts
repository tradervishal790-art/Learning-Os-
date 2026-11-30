import { useEffect, useState } from 'react';

// ============================================================
// revisionItemsStore.ts — things the learner adds to the revision engine by hand:
// a video, one of their own notes, or an AI (Deep) note.
//
// Rules (same formula as the topic engine in revisionData.ts):
//  - The day an item is added is day 0. It comes back on day 1, 3, 5, 7 and 15.
//  - Dates are fixed from the day it was added — there is no "mark done" anywhere.
//  - After day 15 it drops out on its own.
//  - Metadata only, in localStorage (this device). The content is read from where it
//    already lives (the YouTube id, the note, the cached Deep Notes).
// ============================================================

export const REVISION_DAYS = [1, 3, 5, 7, 15] as const;

export type RevisionItemKind = 'video' | 'note' | 'ai';

export interface RevisionItem {
  id: string; // `${kind}:${refId}`
  kind: RevisionItemKind;
  /** video: YouTube id · note: notebook note id · ai: deep-notes cache key */
  refId: string;
  title: string;
  /** Local calendar date 'YYYY-MM-DD' the item was added (day 0). */
  addedOn: string;
  channel?: string;
}

const KEY = 'learning_os_revision_items';
const EVENT = 'learning_os_revision_items_changed';

export function localDateKey(d: Date = new Date()): string {
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${d.getFullYear()}-${m}-${day}`;
}

/** Whole calendar days between two 'YYYY-MM-DD' dates (local, DST-safe). */
export function calendarDaysBetween(fromKey: string, toKey: string): number {
  const [fy, fm, fd] = fromKey.split('-').map(Number);
  const [ty, tm, td] = toKey.split('-').map(Number);
  return Math.round((Date.UTC(ty, tm - 1, td) - Date.UTC(fy, fm - 1, fd)) / 86400000);
}

function read(): RevisionItem[] {
  try {
    const raw = localStorage.getItem(KEY);
    if (!raw) return [];
    const value: unknown = JSON.parse(raw);
    if (!Array.isArray(value)) return [];
    return value.filter(
      (v): v is RevisionItem =>
        !!v && typeof v === 'object' && typeof (v as RevisionItem).id === 'string' &&
        typeof (v as RevisionItem).refId === 'string' && typeof (v as RevisionItem).addedOn === 'string'
    );
  } catch {
    return [];
  }
}

function write(items: RevisionItem[]): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(items));
  } catch {
    // storage full / unavailable — best effort
  }
  window.dispatchEvent(new Event(EVENT));
}

export function getRevisionItems(): RevisionItem[] {
  return read();
}

export function isInRevision(kind: RevisionItemKind, refId: string): boolean {
  return read().some((i) => i.id === `${kind}:${refId}`);
}

export function addToRevision(item: Omit<RevisionItem, 'id' | 'addedOn'>, today: string = localDateKey()): void {
  const id = `${item.kind}:${item.refId}`;
  const last = REVISION_DAYS[REVISION_DAYS.length - 1];
  // Keep the list tidy: anything past its last day is gone.
  const kept = read().filter((i) => i.id !== id && calendarDaysBetween(i.addedOn, today) <= last);
  write([...kept, { ...item, id, addedOn: today }]);
}

export function removeFromRevision(kind: RevisionItemKind, refId: string): void {
  const id = `${kind}:${refId}`;
  write(read().filter((i) => i.id !== id));
}

/** Items whose checkpoint (day 1, 3, 5, 7 or 15) is today. Pure — pass `today` in tests. */
export function getItemsDueOn(today: string = localDateKey(), items: RevisionItem[] = read()): (RevisionItem & { day: number })[] {
  const out: (RevisionItem & { day: number })[] = [];
  for (const it of items) {
    const day = calendarDaysBetween(it.addedOn, today);
    if ((REVISION_DAYS as readonly number[]).includes(day)) out.push({ ...it, day });
  }
  return out;
}

/** Re-renders when the revision list changes (this tab or another). */
export function useRevisionItems(): RevisionItem[] {
  const [items, setItems] = useState<RevisionItem[]>(read);
  useEffect(() => {
    const sync = () => setItems(read());
    window.addEventListener(EVENT, sync);
    window.addEventListener('storage', sync);
    return () => {
      window.removeEventListener(EVENT, sync);
      window.removeEventListener('storage', sync);
    };
  }, []);
  return items;
}

/** Toggle state for one item — what the "add to revision" buttons use. */
export function useInRevision(kind: RevisionItemKind, refId: string | null | undefined): boolean {
  const items = useRevisionItems();
  return !!refId && items.some((i) => i.id === `${kind}:${refId}`);
}
