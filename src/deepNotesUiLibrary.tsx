// ============================================================
// deepNotesUiLibrary.tsx
//
// OpenUI component library for the Deep Notes cards — the same approach as the Mentor (mentorUiLibrary.tsx)
// and the notes flashcards. The notes come from the AI as data; sectionToOpenUi() (deepNotesModel.ts) turns a
// section into OpenUI Lang and <Renderer> draws the components below. No model writes this Lang, so no server
// prompt is generated from this file. How each card looks is in deepNotesUiParts.tsx.
// ============================================================

import { createLibrary, defineComponent } from '@openuidev/react-lang';
import { z } from 'zod/v4';
import { NotesExampleCard, NotesInsightCard, NotesMythCard, NotesPointCard, NotesRecallCard } from './deepNotesUiParts';

const Point = defineComponent({
  name: 'Point',
  description: 'A plain note card. "label" is an optional short tag (empty string for none).',
  props: z.object({ text: z.string(), label: z.string() }),
  component: ({ props }) => <NotesPointCard text={props.text} label={props.label} />,
});

const Insight = defineComponent({
  name: 'Insight',
  description: 'A highlighted key insight.',
  props: z.object({ text: z.string() }),
  component: ({ props }) => <NotesInsightCard text={props.text} />,
});

const Example = defineComponent({
  name: 'Example',
  description: 'A worked example: a title, its steps in order, and a one-line takeaway. Collapsible; "open" says whether it starts open.',
  props: z.object({ title: z.string(), steps: z.array(z.string()), takeaway: z.string(), open: z.boolean() }),
  component: ({ props }) => <NotesExampleCard title={props.title} steps={props.steps} takeaway={props.takeaway} open={props.open} />,
});

const Myth = defineComponent({
  name: 'Myth',
  description: 'A common misconception. The reason and the correct understanding stay hidden until the student taps.',
  props: z.object({ myth: z.string(), why: z.string(), truth: z.string() }),
  component: ({ props }) => <NotesMythCard myth={props.myth} why={props.why} truth={props.truth} />,
});

const Recall = defineComponent({
  name: 'Recall',
  description: 'A practice item, "exercise" or "think". The answer stays hidden until the student taps.',
  props: z.object({ kind: z.string(), prompt: z.string(), answer: z.string() }),
  component: ({ props }) => <NotesRecallCard kind={props.kind} prompt={props.prompt} answer={props.answer} />,
});

const Cards = defineComponent({
  name: 'Cards',
  description: 'The cards of one section, in order. Always the root.',
  props: z.object({ items: z.array(z.union([Point.ref, Insight.ref, Example.ref, Myth.ref, Recall.ref])) }),
  component: ({ props, renderNode }) => <div className="space-y-3">{renderNode(props.items)}</div>,
});

export const deepNotesUiLibrary = createLibrary({
  root: 'Cards',
  components: [Cards, Point, Insight, Example, Myth, Recall],
});
