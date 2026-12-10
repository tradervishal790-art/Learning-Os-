// api/_lib/mentorUiKinds.ts
//
// Which quick-prompt button asked for an interactive (OpenUI) Mentor reply. The client sends the kind, so
// the layout does not depend on the language the student writes in. Keep the list in step with `UiKind`
// in src/mentorUiReply.ts (a test checks that).

export const MENTOR_UI_KINDS = ['quiz', 'steps', 'mistakes', 'deepdive', 'analogy'] as const;
export type MentorUiKind = (typeof MENTOR_UI_KINDS)[number];

export function parseUiKind(value: unknown): MentorUiKind | null {
  return typeof value === 'string' && (MENTOR_UI_KINDS as readonly string[]).includes(value) ? (value as MentorUiKind) : null;
}

const HINTS: Record<MentorUiKind, string> = {
  quiz: 'The student tapped "Quiz me". Build a Quiz of 3 to 5 Question items on the topic they are studying.',
  steps: 'The student tapped "Project idea". Suggest one small project as a Steps checklist of 3 to 5 Step items.',
  mistakes: 'The student tapped "Find mistake". Show 2 to 3 Mistake items: the mistakes learners most often make with this topic.',
  deepdive: 'The student tapped "Deep dive". Explain in depth with 2 to 4 Section items; set open to true on the first one only.',
  analogy: 'The student tapped "Real analogy". Give one Analogy that fits the topic, then at most a short Table that maps its parts.',
};

export function uiKindHint(kind: MentorUiKind): string {
  return HINTS[kind];
}
