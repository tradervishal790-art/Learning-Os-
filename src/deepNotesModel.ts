// ============================================================
// deepNotesModel.ts
//
// What the Deep Notes screen does with the AI's notes, kept free of React so it can be tested on its own:
//   - read the three structured sections (worked examples, misconceptions, practice) in the new object shape
//     AND in the old plain-string shape (notes cached before the change), never throwing on odd model output;
//   - turn a section into OpenUI Lang for the interactive cards (see deepNotesUiLibrary.tsx);
//   - turn a section into plain text lines (PDF download);
//   - tell new notes from old ones (NOTES_SCHEMA).
// ============================================================

/** Written onto every freshly generated set of notes. Older cached notes do not have it (see isCurrentSchema). */
export const NOTES_SCHEMA = 2;

export const isCurrentSchema = (n: { schema?: number } | null | undefined): boolean => (n?.schema ?? 1) >= NOTES_SCHEMA;

/**
 * What to do with notes found in the cache when the student asks for notes on a topic:
 *  - written in another language (missing `locale` = Hinglish, as before)  -> not usable: generate new ones;
 *  - current shape                                                         -> use them, no network call;
 *  - older shape (plain strings)                                           -> generate new ones once, but keep
 *    these as `fallback` so an offline / failed request still shows the student their notes.
 */
export function planCachedNotes<T extends { locale?: string; schema?: number }>(
  cached: T | null | undefined,
  locale: string
): { useCached: boolean; fallback: T | null } {
  if (!cached || (cached.locale ?? 'hinglish') !== locale) return { useCached: false, fallback: null };
  if (isCurrentSchema(cached)) return { useCached: true, fallback: null };
  return { useCached: false, fallback: cached };
}

export interface WorkedExample { title: string; steps: string[]; takeaway: string }
export interface Misconception { myth: string; why: string; truth: string }
export interface PracticeItem { kind: 'exercise' | 'think'; prompt: string; answer: string }
/** An entry in the old shape (one long string), or one whose fields are too incomplete to build a card from. */
export interface PlainEntry { text: string }

export type ExampleEntry = WorkedExample | PlainEntry;
export type MythEntry = Misconception | PlainEntry;
export type PracticeEntry = PracticeItem | PlainEntry;

/** The sections that are shown as cards. */
export type CardSection = 'workedExamples' | 'misconceptions' | 'realWorldApps' | 'advancedConcepts' | 'practice' | 'keyInsights';
export const CARD_SECTIONS: readonly CardSection[] = ['workedExamples', 'misconceptions', 'realWorldApps', 'advancedConcepts', 'practice', 'keyInsights'];

/** Words the cards (and the plain-text export) use. Provided by the translations. */
export interface NotesCardLabels {
  myth: string;
  truth: string;
  why: string;
  exercise: string;
  think: string;
  answer: string;
  showAnswer: string;
  hideAnswer: string;
  takeaway: string;
}

const str = (v: unknown): string => (typeof v === 'string' ? v.trim() : typeof v === 'number' ? String(v) : '');
const strList = (v: unknown): string[] => (Array.isArray(v) ? v.map(str).filter(Boolean) : []);
const asObject = (v: unknown): Record<string, unknown> | null => (v && typeof v === 'object' && !Array.isArray(v) ? (v as Record<string, unknown>) : null);

/** A list of strings (key insights, real-world uses, advanced ideas): trimmed, empty and non-text entries dropped. */
export function normalizeTexts(list: unknown): string[] {
  // only real text becomes a card (a stray number or object in the list is not a note)
  return Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string').map((x) => x.trim()).filter(Boolean) : [];
}

export function normalizeExamples(list: unknown): ExampleEntry[] {
  if (!Array.isArray(list)) return [];
  return list.flatMap((item): ExampleEntry[] => {
    if (typeof item === 'string') return item.trim() ? [{ text: item.trim() }] : [];
    const o = asObject(item);
    if (!o) return [];
    const title = str(o.title);
    const steps = strList(o.steps);
    const takeaway = str(o.takeaway);
    if (steps.length > 0) return [{ title, steps, takeaway }];
    const text = [title, takeaway].filter(Boolean).join(' — '); // no steps: keep whatever text there is
    return text ? [{ text }] : [];
  });
}

export function normalizeMisconceptions(list: unknown): MythEntry[] {
  if (!Array.isArray(list)) return [];
  return list.flatMap((item): MythEntry[] => {
    if (typeof item === 'string') return item.trim() ? [{ text: item.trim() }] : [];
    const o = asObject(item);
    if (!o) return [];
    const myth = str(o.myth);
    const why = str(o.why);
    const truth = str(o.truth);
    if (myth && truth) return [{ myth, why, truth }];
    const text = [myth, why, truth].filter(Boolean).join(' ');
    return text ? [{ text }] : [];
  });
}

export function normalizePractice(list: unknown): PracticeEntry[] {
  if (!Array.isArray(list)) return [];
  return list.flatMap((item): PracticeEntry[] => {
    if (typeof item === 'string') return item.trim() ? [{ text: item.trim() }] : [];
    const o = asObject(item);
    if (!o) return [];
    const prompt = str(o.prompt);
    if (!prompt) return [];
    return [{ kind: str(o.kind).toLowerCase() === 'think' ? 'think' : 'exercise', prompt, answer: str(o.answer) }];
  });
}

// Labels like "Application 1" tell the student nothing, so they are not shown as a label.
const GENERIC_LABEL = /^(application|example|insight|concept|point|step|use case|usecase)\s*\d*$/i;

/** "Healthcare: AI reads scans" -> { label: "Healthcare", body: "AI reads scans" }. No clear label -> label ''. */
export function splitLabel(text: string): { label: string; body: string } {
  const m = text.match(/^([^:：\n]{2,40}?)\s*[:：]\s+(\S[\s\S]*)$/);
  if (!m) return { label: '', body: text };
  const label = m[1].trim();
  if (label.split(/\s+/).length > 5) return { label: '', body: text }; // a sentence, not a label: keep every word
  if (GENERIC_LABEL.test(label)) return { label: '', body: m[2].trim() }; // "Application 1:" says nothing
  return { label, body: m[2].trim() };
}

// ---------------------------------------------------------------------------
// OpenUI Lang for a section. Every string goes through JSON.stringify, so quotes, new lines and Hindi are safe.
// ---------------------------------------------------------------------------

const q = (s: string) => JSON.stringify(s);
const list = (items: string[]) => `[${items.map(q).join(', ')}]`;

/** OpenUI Lang for the cards of one section, or null when there is nothing to show. */
export function sectionToOpenUi(section: CardSection, data: unknown): string | null {
  const nodes: string[] = [];
  const add = (call: string) => nodes.push(call);

  if (section === 'workedExamples') {
    normalizeExamples(data).forEach((e, i) => add('steps' in e ? `Example(${q(e.title)}, ${list(e.steps)}, ${q(e.takeaway)}, ${i === 0})` : `Point(${q(e.text)}, "")`));
  } else if (section === 'misconceptions') {
    normalizeMisconceptions(data).forEach((m) => add('myth' in m ? `Myth(${q(m.myth)}, ${q(m.why)}, ${q(m.truth)})` : `Point(${q(m.text)}, "")`));
  } else if (section === 'practice') {
    normalizePractice(data).forEach((p) => add('prompt' in p ? `Recall(${q(p.kind)}, ${q(p.prompt)}, ${q(p.answer)})` : `Point(${q(p.text)}, "")`));
  } else if (section === 'keyInsights') {
    normalizeTexts(data).forEach((t) => add(`Insight(${q(t)})`));
  } else if (section === 'realWorldApps') {
    normalizeTexts(data).forEach((t) => {
      const { label, body } = splitLabel(t);
      add(`Point(${q(body)}, ${q(label)})`);
    });
  } else {
    normalizeTexts(data).forEach((t) => add(`Point(${q(t)}, "")`));
  }

  if (nodes.length === 0) return null;
  const ids = nodes.map((_, i) => `c${i + 1}`);
  return [`root = Cards([${ids.join(', ')}])`, ...nodes.map((n, i) => `${ids[i]} = ${n}`)].join('\n');
}

// ---------------------------------------------------------------------------
// Plain text lines for a section (PDF download). One entry per card; "\n" separates the lines of a card.
// ---------------------------------------------------------------------------

export function sectionToPlainLines(section: CardSection, data: unknown, L: NotesCardLabels): string[] {
  if (section === 'workedExamples') {
    return normalizeExamples(data).map((e) =>
      'steps' in e ? [e.title, ...e.steps.map((s, i) => `${i + 1}. ${s}`), e.takeaway ? `${L.takeaway}: ${e.takeaway}` : ''].filter(Boolean).join('\n') : e.text
    );
  }
  if (section === 'misconceptions') {
    return normalizeMisconceptions(data).map((m) =>
      'myth' in m ? [`${L.myth}: ${m.myth}`, m.why ? `${L.why}: ${m.why}` : '', `${L.truth}: ${m.truth}`].filter(Boolean).join('\n') : m.text
    );
  }
  if (section === 'practice') {
    return normalizePractice(data).map((p) =>
      'prompt' in p ? [`${p.kind === 'think' ? L.think : L.exercise}: ${p.prompt}`, p.answer ? `${L.answer}: ${p.answer}` : ''].filter(Boolean).join('\n') : p.text
    );
  }
  return normalizeTexts(data);
}
