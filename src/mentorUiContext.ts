import { createContext, useCallback, useState } from 'react';

// ---- words the components show themselves (the model never writes these) -------------------------
// Mentor.tsx wraps the Renderer in a provider with the translated words; English is the fallback.
export interface MentorUiLabels {
  wrong: string;
  right: string;
  why: string;
  score: string; // "{0}" = correct answers, "{1}" = questions
  stepsDone: string; // "{0}" = ticked steps, "{1}" = all steps
}
export const defaultMentorUiLabels: MentorUiLabels = {
  wrong: 'Wrong',
  right: 'Right',
  why: 'Why',
  score: 'Score: {0} / {1}',
  stepsDone: '{0} of {1} done',
};
export const MentorUiLabelsContext = createContext<MentorUiLabels>(defaultMentorUiLabels);

// ---- a parent that counts what its children report (answers picked, steps ticked) ----------------
export type Tally = (id: string, value: boolean) => void;
export const TallyContext = createContext<Tally | null>(null);
export function useTally() {
  const [flags, setFlags] = useState<Record<string, boolean>>({});
  const report = useCallback<Tally>((id, value) => setFlags((f) => (f[id] === value ? f : { ...f, [id]: value })), []);
  const values = Object.values(flags);
  return { report, reported: values.length, yes: values.filter(Boolean).length };
}
