// ============================================================
// flashcardUiLibrary.tsx
//
// OpenUI component library for the notes AI "Flashcards" result — the same OpenUI approach the AI Mentor
// uses (see mentorUiLibrary.tsx), so a card is a real flashcard: only the FRONT is visible, the student
// taps it and it flips to show the BACK.
//
// The cards come from the notes AI as plain data; cardsToOpenUi() turns them into OpenUI Lang and
// <Renderer> draws the components below. Styling is plain Tailwind (same look as the app).
// ============================================================

import { createContext, useContext, useState } from 'react';
import { createLibrary, defineComponent } from '@openuidev/react-lang';
import { z } from 'zod/v4';

export interface FlashcardLabels {
  front: string; // small label on the front face
  back: string; // small label on the back face
  show: string; // hint on the front: "Show answer"
  hide: string; // hint on the back: "Hide answer"
}

const LabelsContext = createContext<FlashcardLabels>({ front: 'Front', back: 'Back', show: 'Show answer', hide: 'Hide answer' });

const FACE =
  'col-start-1 row-start-1 flex min-h-[8.5rem] flex-col rounded-xl border p-3 text-left [backface-visibility:hidden] [-webkit-backface-visibility:hidden]';
const SMALL = 'text-xs text-slate-500 dark:text-slate-400';

function FlashcardView({ front, back }: { front: string; back: string }) {
  const labels = useContext(LabelsContext);
  const [flipped, setFlipped] = useState(false);
  return (
    <button
      type="button"
      onClick={() => setFlipped((f) => !f)}
      aria-pressed={flipped}
      className="group block w-full rounded-xl text-left [perspective:1000px] focus-visible:outline focus-visible:outline-2 focus-visible:outline-indigo-500"
    >
      <span
        className={`grid transition-transform duration-500 motion-reduce:transition-none [transform-style:preserve-3d] ${
          flipped ? '[transform:rotateY(180deg)]' : ''
        }`}
      >
        <span
          aria-hidden={flipped}
          className={`${FACE} border-slate-200 bg-white dark:border-slate-600 dark:bg-slate-800`}
        >
          <span className={SMALL}>{labels.front}</span>
          <span className="my-2 whitespace-pre-line text-sm font-medium leading-relaxed text-slate-900 dark:text-slate-100">{front}</span>
          <span className="mt-auto text-xs font-medium text-indigo-600 dark:text-indigo-300">{labels.show}</span>
        </span>
        <span
          aria-hidden={!flipped}
          className={`${FACE} border-emerald-400 bg-emerald-50 [transform:rotateY(180deg)] dark:border-emerald-400/40 dark:bg-emerald-950/40`}
        >
          <span className={SMALL}>{labels.back}</span>
          <span className="my-2 whitespace-pre-line text-sm leading-relaxed text-emerald-950 dark:text-emerald-100">{back}</span>
          <span className="mt-auto text-xs font-medium text-emerald-700 dark:text-emerald-300">{labels.hide}</span>
        </span>
      </span>
    </button>
  );
}

const Flashcard = defineComponent({
  name: 'Flashcard',
  description: 'One flashcard. "front" is the question or term, "back" is the answer. The back stays hidden until tapped.',
  props: z.object({ front: z.string(), back: z.string() }),
  component: ({ props }) => <FlashcardView front={props.front} back={props.back} />,
});

const Flashcards = defineComponent({
  name: 'Flashcards',
  description: 'A deck of flashcards. Always the root. The four labels are the on-screen words (front, back, show answer, hide answer).',
  props: z.object({
    cards: z.array(Flashcard.ref),
    front: z.string(),
    back: z.string(),
    show: z.string(),
    hide: z.string(),
  }),
  component: ({ props, renderNode }) => (
    <LabelsContext.Provider value={{ front: props.front, back: props.back, show: props.show, hide: props.hide }}>
      <div className="space-y-2">{renderNode(props.cards)}</div>
    </LabelsContext.Provider>
  ),
});

export const flashcardUiLibrary = createLibrary({
  root: 'Flashcards',
  components: [Flashcards, Flashcard],
});

/** OpenUI Lang for a deck. Every string goes through JSON.stringify, so quotes / new lines / Hindi stay intact. */
export function cardsToOpenUi(cards: { front: string; back: string }[], labels: FlashcardLabels): string {
  const q = (s: string) => JSON.stringify(String(s));
  const ids = cards.map((_, i) => `c${i + 1}`);
  return [
    `root = Flashcards([${ids.join(', ')}], ${q(labels.front)}, ${q(labels.back)}, ${q(labels.show)}, ${q(labels.hide)})`,
    ...cards.map((c, i) => `${ids[i]} = Flashcard(${q(c.front)}, ${q(c.back)})`),
  ].join('\n');
}
