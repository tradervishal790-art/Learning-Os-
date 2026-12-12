// The visual parts of the Deep Notes cards. The OpenUI component definitions that use them are in
// deepNotesUiLibrary.tsx. Plain Tailwind, same look as the rest of the app (light + dark, phone first).
import { useContext, useId, useState } from 'react';
import { Check, ChevronDown, Lightbulb, PenLine, Sparkles, X } from 'lucide-react';
import { NotesCardLabelsContext } from './deepNotesUiContext';

const BORDER = 'border-gray-200 dark:border-white/10';
const BODY = 'text-sm md:text-base leading-relaxed';

/** A tap target that opens / closes a region (the answer). The region keeps its place in the page when closed. */
function RevealButton({ open, controls, onClick, label }: { open: boolean; controls: string; onClick: () => void; label: string }) {
  return (
    <button
      type="button"
      aria-expanded={open}
      aria-controls={controls}
      onClick={onClick}
      className="flex min-h-11 w-full items-center justify-between gap-2 px-3 py-2 text-left text-sm font-medium text-indigo-600 transition hover:bg-gray-50 dark:text-indigo-300 dark:hover:bg-white/5"
    >
      <span>{label}</span>
      <ChevronDown className={`h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none ${open ? 'rotate-180' : ''}`} aria-hidden="true" />
    </button>
  );
}

export function NotesPointCard({ text, label }: { text: string; label: string }) {
  return (
    <div className={`rounded-xl border p-3 md:p-4 ${BORDER}`}>
      {label && (
        <span className="mb-1.5 inline-block rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-200">{label}</span>
      )}
      <p className={`${BODY} whitespace-pre-line text-gray-700 dark:text-white/80`}>{text}</p>
    </div>
  );
}

export function NotesInsightCard({ text }: { text: string }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-300 bg-amber-50 p-3 md:p-4 dark:border-amber-400/30 dark:bg-amber-400/10">
      <Sparkles className="mt-0.5 h-5 w-5 shrink-0 text-amber-600 dark:text-amber-300" aria-hidden="true" />
      <p className={`${BODY} whitespace-pre-line font-medium text-gray-900 dark:text-white/90`}>{text}</p>
    </div>
  );
}

export function NotesExampleCard({ title, steps, takeaway, open }: { title: string; steps: string[]; takeaway: string; open: boolean }) {
  const L = useContext(NotesCardLabelsContext);
  const [isOpen, setOpen] = useState(open);
  const bodyId = useId();
  return (
    <div className={`rounded-xl border ${BORDER}`}>
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={() => setOpen((o) => !o)}
        className="flex min-h-11 w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left font-semibold transition hover:bg-gray-50 dark:hover:bg-white/5 md:px-4"
      >
        <span className={BODY}>{title || steps[0]}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div id={bodyId} hidden={!isOpen} className={`border-t px-3 py-3 md:px-4 ${BORDER}`}>
        <ol className="space-y-2 [counter-reset:step]">
          {steps.map((s, i) => (
            <li key={i} className="flex items-start gap-3 [counter-increment:step]">
              <span
                aria-hidden="true"
                className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-gray-300 text-xs font-semibold before:[content:counter(step)] dark:border-white/30"
              />
              <span className={`${BODY} text-gray-700 dark:text-white/80`}>{s}</span>
            </li>
          ))}
        </ol>
        {takeaway && (
          <div className="mt-3 flex items-start gap-2 rounded-lg bg-emerald-50 p-3 dark:bg-emerald-400/10">
            <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
            <p className="text-sm leading-relaxed text-emerald-950 dark:text-emerald-100">
              <span className="font-semibold">{L.takeaway}: </span>
              {takeaway}
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export function NotesMythCard({ myth, why, truth }: { myth: string; why: string; truth: string }) {
  const L = useContext(NotesCardLabelsContext);
  const [shown, setShown] = useState(false);
  const id = useId();
  return (
    <div className={`overflow-hidden rounded-xl border ${BORDER}`}>
      <div className="flex items-start gap-2 bg-red-50 px-3 py-3 md:px-4 dark:bg-red-400/10">
        <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-300" aria-hidden="true" />
        <div>
          <div className="text-xs font-semibold text-red-700 dark:text-red-300">{L.myth}</div>
          <p className={`${BODY} whitespace-pre-line`}>{myth}</p>
        </div>
      </div>
      <RevealButton open={shown} controls={id} onClick={() => setShown((s) => !s)} label={shown ? L.hideAnswer : L.showAnswer} />
      <div id={id} hidden={!shown} className={`space-y-2 border-t px-3 py-3 md:px-4 ${BORDER}`}>
        {why && (
          <p className="text-sm leading-relaxed text-gray-600 dark:text-white/70">
            <span className="font-semibold">{L.why}: </span>
            {why}
          </p>
        )}
        <div className="flex items-start gap-2 rounded-lg bg-emerald-50 p-3 dark:bg-emerald-400/10">
          <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
          <div>
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">{L.truth}</div>
            <p className={`${BODY} whitespace-pre-line text-emerald-950 dark:text-emerald-100`}>{truth}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotesRecallCard({ kind, prompt, answer }: { kind: string; prompt: string; answer: string }) {
  const L = useContext(NotesCardLabelsContext);
  const [shown, setShown] = useState(false);
  const id = useId();
  const think = kind === 'think';
  const Icon = think ? Lightbulb : PenLine;
  return (
    <div className={`overflow-hidden rounded-xl border ${BORDER}`}>
      <div className="px-3 py-3 md:px-4">
        <span className="mb-1.5 inline-flex items-center gap-1 rounded-full bg-indigo-50 px-2 py-0.5 text-xs font-semibold text-indigo-700 dark:bg-indigo-400/15 dark:text-indigo-200">
          <Icon className="h-3 w-3" aria-hidden="true" />
          {think ? L.think : L.exercise}
        </span>
        <p className={`${BODY} whitespace-pre-line font-medium`}>{prompt}</p>
      </div>
      {answer && (
        <>
          <div className={`border-t ${BORDER}`}>
            <RevealButton open={shown} controls={id} onClick={() => setShown((s) => !s)} label={shown ? L.hideAnswer : L.showAnswer} />
          </div>
          <div id={id} hidden={!shown} className="border-t border-emerald-200 bg-emerald-50 px-3 py-3 md:px-4 dark:border-emerald-400/20 dark:bg-emerald-400/10">
            <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">{L.answer}</div>
            <p className={`${BODY} whitespace-pre-line text-emerald-950 dark:text-emerald-100`}>{answer}</p>
          </div>
        </>
      )}
    </div>
  );
}
