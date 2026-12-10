// ============================================================
// mentorUiLibrary.tsx
//
// OpenUI (https://github.com/thesysdev/openui, MIT) component library for the
// AI Mentor. In "interactive" mode (e.g. the "Quiz me" button) the model answers
// in OpenUI Lang instead of plain text, and <Renderer> turns that into the real
// components below — clickable quiz options (with a score), tick-off steps, wrong-vs-right cards,
// collapsible sections, analogies, tables and callouts.
//
// Styling is plain Tailwind (same look as the rest of the app) — we use only
// @openuidev/react-lang, not its prebuilt react-ui kit. This file defines WHAT the model may use (names,
// props, descriptions); how each piece looks and behaves is in mentorUiParts.tsx, and the shared words /
// counters are in mentorUiContext.ts.
//
// The server needs the prompt that teaches the model this library. It is generated
// from THIS file by `npm run gen:mentor-ui` into api/_lib/mentorUiPrompt.ts —
// re-run it after changing any component or prop here.
// ============================================================

import { ArrowDown } from 'lucide-react';
import { createLibrary, defineComponent } from '@openuidev/react-lang';
import { z } from 'zod/v4';
import MentorText from './MentorText';
import { MentorQuestionCard, MentorQuizBody, MentorStepRow, MentorStepsBody, MentorMistakeCard, MentorSectionCard } from './mentorUiParts';


const Text = defineComponent({
  name: 'Text',
  description: 'A short paragraph. Supports **bold** and simple "- " bullet lines.',
  props: z.object({ text: z.string() }),
  component: ({ props }) => <MentorText text={props.text} />,
});

const CALLOUT_STYLE: Record<string, string> = {
  tip: 'border-emerald-300 bg-emerald-50 dark:border-emerald-400/30 dark:bg-emerald-400/10',
  warning: 'border-amber-300 bg-amber-50 dark:border-amber-400/30 dark:bg-amber-400/10',
  note: 'border-indigo-300 bg-indigo-50 dark:border-indigo-400/30 dark:bg-indigo-400/10',
};

const Callout = defineComponent({
  name: 'Callout',
  description: 'Highlighted box for a key idea, tip or common mistake.',
  props: z.object({
    variant: z.enum(['tip', 'warning', 'note']),
    text: z.string(),
  }),
  component: ({ props }) => (
    <div className={`rounded-xl border px-3 py-2 ${CALLOUT_STYLE[props.variant] ?? CALLOUT_STYLE.note}`}>
      <MentorText text={props.text} />
    </div>
  ),
});

const Table = defineComponent({
  name: 'Table',
  description: 'Comparison table. Each row must have the same number of cells as headers.',
  props: z.object({
    headers: z.array(z.string()),
    rows: z.array(z.array(z.string())),
  }),
  component: ({ props }) => (
    <div className="overflow-x-auto rounded-xl border border-gray-200 dark:border-white/10">
      <table className="w-full text-sm text-left">
        <thead className="bg-gray-50 dark:bg-white/5">
          <tr>
            {props.headers.map((h, i) => (
              <th key={i} className="px-3 py-2 font-semibold">{h}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {props.rows.map((row, r) => (
            <tr key={r} className="border-t border-gray-200 dark:border-white/10">
              {row.map((cell, c) => (
                <td key={c} className="px-3 py-2 align-top">{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  ),
});

const Question = defineComponent({
  name: 'Question',
  description:
    'One multiple-choice question. "answer" is the 0-based index of the correct option in "options". Give 3-4 options.',
  props: z.object({
    question: z.string(),
    options: z.array(z.string()),
    answer: z.number(),
    explanation: z.string().describe('One or two sentences on why the answer is correct'),
  }),
  component: ({ props }) => <MentorQuestionCard {...props} />,
});

const Quiz = defineComponent({
  name: 'Quiz',
  description: 'A short interactive quiz. Use 3-5 Question items. The score is shown by the app after the last answer.',
  props: z.object({ questions: z.array(Question.ref) }),
  component: ({ props, renderNode }) => <MentorQuizBody total={props.questions.filter(Boolean).length}>{renderNode(props.questions)}</MentorQuizBody>,
});

// ---- Steps: a checklist the student ticks off (mini project, plan) --------------------------------
const Step = defineComponent({
  name: 'Step',
  description: 'One step: a short title (max 6 words) and one sentence of detail. The student can tick it off.',
  props: z.object({ title: z.string(), detail: z.string() }),
  component: ({ props }) => <MentorStepRow title={props.title} detail={props.detail} />,
});

const Steps = defineComponent({
  name: 'Steps',
  description: 'An ordered checklist of 3-5 Step items. The app shows the progress.',
  props: z.object({ items: z.array(Step.ref) }),
  component: ({ props, renderNode }) => <MentorStepsBody total={props.items.filter(Boolean).length}>{renderNode(props.items)}</MentorStepsBody>,
});

// ---- Mistake: what students get wrong, side by side with the right way ---------------------------
const Mistake = defineComponent({
  name: 'Mistake',
  description: 'A common mistake: "wrong" is the mistaken idea or action, "right" is the correct one, "why" is one sentence on why it matters. Each is one short line.',
  props: z.object({ wrong: z.string(), right: z.string(), why: z.string() }),
  component: ({ props }) => <MentorMistakeCard wrong={props.wrong} right={props.right} why={props.why} />,
});

// ---- Section: a collapsible part of a long answer (deep dive) ------------------------------------
const Section = defineComponent({
  name: 'Section',
  description: 'A collapsible part of a longer answer. "body" may use **bold** and "- " bullet lines. Set open to true on the first Section only.',
  props: z.object({ title: z.string(), body: z.string(), open: z.boolean().optional() }),
  component: ({ props }) => <MentorSectionCard title={props.title} body={props.body} open={props.open === true} />,
});

// ---- Analogy: the idea, and the everyday thing it is like ----------------------------------------
const Analogy = defineComponent({
  name: 'Analogy',
  description: 'A real-world analogy: "concept" is the technical idea, "like" is the everyday thing it resembles (both a few words), "why" is one or two sentences on how they match.',
  props: z.object({ concept: z.string(), like: z.string(), why: z.string() }),
  component: ({ props }) => (
    <div className="space-y-2">
      <div className="rounded-xl border border-indigo-300 bg-indigo-50 px-3 py-2 text-sm font-semibold dark:border-indigo-400/30 dark:bg-indigo-400/10">{props.concept}</div>
      <div aria-hidden="true" className="flex justify-center text-gray-400 dark:text-white/40">
        <ArrowDown className="h-4 w-4" />
      </div>
      <div className="rounded-xl border border-amber-300 bg-amber-50 px-3 py-2 text-sm font-semibold dark:border-amber-400/30 dark:bg-amber-400/10">{props.like}</div>
      <MentorText text={props.why} />
    </div>
  ),
});

const Stack = defineComponent({
  name: 'Stack',
  description: 'Vertical container. Always the root. Put short intro Text first, then the main component.',
  props: z.object({
    children: z.array(z.union([Text.ref, Callout.ref, Table.ref, Quiz.ref, Steps.ref, Mistake.ref, Section.ref, Analogy.ref])),
  }),
  component: ({ props, renderNode }) => <div className="space-y-3">{renderNode(props.children)}</div>,
});

export const mentorUiLibrary = createLibrary({
  root: 'Stack',
  components: [Stack, Text, Callout, Table, Quiz, Question, Steps, Step, Mistake, Section, Analogy],
});

export const MENTOR_UI_PROMPT_OPTIONS = {
  preamble:
    'You are a patient AI learning mentor for students in India. Answer by building a small interactive UI from the components below instead of plain text.',
  additionalRules: [
    'Keep every text short (max 2 sentences). Write all visible text in the requested reply language only.',
    'For a quiz request: root = Stack([Text(intro), Quiz([...3 to 5 Question(...)])]). Make wrong options plausible.',
    'For a project idea: root = Stack([Text(one-line idea), Steps([...3 to 5 Step(title, detail)]), Callout("tip", ...)]).',
    'For common mistakes: root = Stack([Text(intro), ...2 to 3 Mistake(wrong, right, why)]).',
    'For a deep dive: root = Stack([Text(one-line summary), ...2 to 4 Section(title, body)]). Set open to true on the first Section only.',
    'For a real-world analogy: root = Stack([Text(intro), Analogy(concept, like, why)]), optionally followed by a Table that maps each part.',
    'Use Table only for real comparisons, Callout for one key idea or tip.',
    'Never invent links, video titles or channel names. Output OpenUI Lang only, no markdown fences.',
  ],
  examples: [
    `root = Stack([intro, quiz])
intro = Text("Quick check — pick the best answer.")
quiz = Quiz([q1, q2])
q1 = Question("What does a variable store?", ["A value", "A color", "A file name"], 0, "A variable holds a value you can reuse later.")
q2 = Question("Which is a loop?", ["if", "for", "return"], 1, "for repeats a block of code.")`,
    `root = Stack([idea, plan, tip])
idea = Text("Build a tiny to-do list in the browser.")
plan = Steps([s1, s2, s3])
s1 = Step("Make the page", "Create an HTML file with an input and a button.")
s2 = Step("Store tasks", "Keep the tasks in an array and show them in a list.")
s3 = Step("Remove a task", "Add a delete button that removes one item.")
tip = Callout("tip", "Start with one task before adding the rest.")`,
    `root = Stack([intro, m1, m2])
intro = Text("Two mistakes students often make with loops.")
m1 = Mistake("A loop that never ends.", "Change the loop variable on every pass.", "Otherwise the program hangs.")
m2 = Mistake("Starting the count from 1.", "Lists start from index 0.", "The first item is then skipped.")`,
    `root = Stack([summary, a, b])
summary = Text("Recursion means a function calls itself on a smaller problem.")
a = Section("How it works", "- Solve the smallest case directly.\\n- Call itself on a smaller input.", true)
b = Section("A common trap", "Forgetting the base case makes it run forever.")`,
    `root = Stack([intro, analogy])
intro = Text("Think of it like this.")
analogy = Analogy("RAM", "A study desk", "The desk holds what you use right now; the cupboard (disk) stores everything else.")`,
  ],
};
