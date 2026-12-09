import { getNoteSnapshot } from './notebookStore';
import { downloadBlob, fileName, noteToMarkdown, noteToText } from './noteExport';
import { buildZip, uniqueNames } from './zipStore';

// "Download notes": the student picks notes + a format; a single note arrives as one file, several as one .zip.

export type DownloadFormat = 'pdf' | 'docx' | 'md' | 'txt';

export const FORMAT_EXT: Record<DownloadFormat, string> = { pdf: 'pdf', docx: 'docx', md: 'md', txt: 'txt' };

export interface DocxLabels {
  pdfPage: string;
  photo: string;
  recording: string;
}

const MIME: Record<DownloadFormat, string> = {
  pdf: 'application/pdf',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  md: 'text/markdown',
  txt: 'text/plain',
};

export interface BulkResult {
  saved: number; // notes that made it into the download
  skipped: number; // notes whose content could not be read / drawn
}

/** Build the chosen notes in `format` and start the download. Calls onProgress(done, total) before each note. */
export async function downloadNotes(
  ids: string[],
  format: DownloadFormat,
  docxLabels: DocxLabels,
  onProgress?: (done: number, total: number) => void
): Promise<BulkResult> {
  const files: { name: string; blob: Blob }[] = [];
  let skipped = 0;
  for (let i = 0; i < ids.length; i++) {
    onProgress?.(i, ids.length);
    try {
      const snap = await getNoteSnapshot(ids[i]);
      if (!snap) {
        skipped += 1;
        continue;
      }
      const hasInk = snap.pages.some((p) => (p.ink?.length ?? 0) > 0);
      let blob: Blob;
      if (format === 'pdf') {
        const { noteToPdfBlob } = await import('./notePdf');
        blob = await noteToPdfBlob(snap.title, snap.pages, { ink: hasInk });
      } else if (format === 'docx') {
        const { exportDocx } = await import('./noteExportWord');
        blob = await exportDocx(snap.title, snap.pages, { includeInk: hasInk, labels: docxLabels });
      } else if (format === 'md') {
        blob = new Blob([noteToMarkdown(snap.title, snap.pages)], { type: MIME.md });
      } else {
        blob = new Blob([noteToText(snap.title, snap.pages)], { type: MIME.txt });
      }
      files.push({ name: fileName(snap.title, FORMAT_EXT[format]), blob });
    } catch {
      skipped += 1;
    }
  }
  onProgress?.(ids.length, ids.length);
  if (files.length === 0) return { saved: 0, skipped };

  if (files.length === 1) {
    downloadBlob(files[0].name, files[0].blob);
  } else {
    const names = uniqueNames(files.map((f) => f.name));
    const entries = await Promise.all(
      files.map(async (f, i) => ({ name: names[i], data: new Uint8Array(await f.blob.arrayBuffer()) }))
    );
    const day = new Date().toISOString().slice(0, 10);
    downloadBlob(`learning-os-notes-${day}-${format}.zip`, new Blob([buildZip(entries) as BlobPart], { type: 'application/zip' }));
  }
  return { saved: files.length, skipped };
}
