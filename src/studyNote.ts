// ============================================================
// studyNote.ts — turns a "My files" box (T1, T2, ...) into a Notes note, so the learner reads
// the files with the full Notes tools (pen, highlighter, eraser, text, laser, zoom...).
//  - Each PDF page becomes a note page (handwriting goes on top); each photo becomes a page.
//  - Files move into the Notes file store; the box keeps only a pointer (noteId) and flags
//    the file as imported. Day +1/+3/+7/+15 reopen the SAME note, so earlier marks are visible.
//  - The note is kept when the box clears (it lives in the Notes library).
// ============================================================
import { createNote, getIndex, loadNoteContent, saveNoteContent, type NotePage } from './notebookStore';
import { newAttachId, putImage, putPdf } from './attachStore';
import { newPageId } from './pageOps';
import { compressImage } from './imageTools';
import { deleteStudyFile, getStudyFile } from './studyFiles';
import type { StudyTopic } from './studyPlanStore';

const MAX_PDF_PAGES = 150;

export interface PreparedNote {
  noteId: string;
  /** Keys of the box files now inside the note. */
  imported: string[];
  /** Files that could not be read (kept in the box). */
  failed: number;
}

async function pagesFromFile(blob: Blob, name: string, kind: 'pdf' | 'image'): Promise<NotePage[]> {
  if (kind === 'image') {
    const { blob: small, width, height } = await compressImage(blob);
    const id = newAttachId('im');
    await putImage(id, small, name);
    return [{
      id: newPageId(), text: '', html: '<p></p>', ink: [],
      attachments: [{ id, kind: 'image', name, x: 0, y: 0, w: 1000, ar: Math.round((height / width) * 1000) / 1000 }],
    }];
  }
  const { openPdf } = await import('./pdfTools');
  const doc = await openPdf(await blob.arrayBuffer());
  const fileId = newAttachId('pd');
  const pages: NotePage[] = [];
  try {
    const count = Math.min(doc.numPages, MAX_PDF_PAGES);
    for (let n = 1; n <= count; n++) {
      let text = '';
      try {
        text = (await doc.getText(n)).slice(0, 20000);
      } catch {
        // a page without readable text is still a fine page
      }
      pages.push({ id: newPageId(), text, html: '<p></p>', ink: [], pdf: { fileId, pageNumber: n, name } });
    }
  } finally {
    doc.destroy();
  }
  await putPdf(fileId, blob, name);
  return pages;
}

/** Makes sure the box has a note holding all its files. Safe to call on every Open. */
export async function ensureStudyNote(box: StudyTopic, title: string): Promise<PreparedNote> {
  const todo = box.files.filter((f) => !f.imported);
  const existing = box.noteId ? await loadNoteContent(box.noteId) : null;

  const added: NotePage[] = [];
  const imported: string[] = [];
  let failed = 0;
  for (const f of todo) {
    try {
      const blob = await getStudyFile(f.key);
      if (!blob) throw new Error('missing');
      added.push(...(await pagesFromFile(blob, f.name, f.kind)));
      imported.push(f.key);
    } catch {
      failed++;
    }
  }

  if (existing && box.noteId) {
    if (added.length > 0) {
      const cur = existing.pages;
      const onlyEmpty = cur.length === 1 && !cur[0].text.trim() && !cur[0].ink?.length && !cur[0].attachments?.length && !cur[0].pdf;
      await saveNoteContent(box.noteId, getIndex().notes.find((n) => n.id === box.noteId)?.title ?? title, [...(onlyEmpty ? [] : cur), ...added], existing.video ?? null);
    }
    await Promise.all(imported.map((k) => deleteStudyFile(k)));
    return { noteId: box.noteId, imported, failed };
  }

  if (added.length === 0) throw new Error('nothing to open');
  const meta = await createNote(null, title);
  const ok = await saveNoteContent(meta.id, title, added);
  if (!ok) throw new Error('save failed');
  // The files now live in the Notes store; free the box's copy.
  await Promise.all(imported.map((k) => deleteStudyFile(k)));
  return { noteId: meta.id, imported, failed };
}
