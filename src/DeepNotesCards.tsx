import { useMemo, type ReactNode } from 'react';
import { Renderer, createParser } from '@openuidev/react-lang';
import { sectionToOpenUi, type CardSection, type NotesCardLabels } from './deepNotesModel';
import { deepNotesUiLibrary } from './deepNotesUiLibrary';
import { NotesCardLabelsContext } from './deepNotesUiContext';

// One Deep Notes section drawn as OpenUI cards. Loaded lazily by Notes.tsx so the OpenUI runtime is not part
// of the first download. If the section has nothing to show, or the generated Lang does not parse (never
// expected), the plain fallback is shown instead, so the student never loses their notes.

const parser = createParser(deepNotesUiLibrary.toJSONSchema(), deepNotesUiLibrary.root);

function isRenderable(code: string): boolean {
  try {
    const r = parser.parse(code);
    return Boolean(r.root) && !r.meta.incomplete && r.meta.errors.every((e) => e.severity === 'warning');
  } catch {
    return false;
  }
}

export default function DeepNotesCards({
  section, data, labels, fallback,
}: {
  section: CardSection;
  data: unknown;
  labels: NotesCardLabels;
  fallback: ReactNode;
}) {
  const code = useMemo(() => sectionToOpenUi(section, data), [section, data]);
  const ok = useMemo(() => (code ? isRenderable(code) : false), [code]);
  if (!code || !ok) return <>{fallback}</>;
  return (
    <NotesCardLabelsContext.Provider value={labels}>
      <Renderer response={code} library={deepNotesUiLibrary} isStreaming={false} />
    </NotesCardLabelsContext.Provider>
  );
}
