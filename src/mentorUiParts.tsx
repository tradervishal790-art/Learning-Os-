// The visual parts of the Mentor's interactive answers. The OpenUI component definitions that use them
// (names, props, descriptions for the model) are in mentorUiLibrary.tsx.
import { useContext, useId, useState, type ReactNode } from 'react';
import { Check, ChevronDown, X } from 'lucide-react';
import { format } from './i18n/format';
import MentorText from './MentorText';
import { MentorUiLabelsContext, TallyContext, useTally } from './mentorUiContext';

export function MentorQuestionCard({
  question, options, answer, explanation,
}: { question: string; options: string[]; answer: number; explanation: string }) {
  const labels = useContext(MentorUiLabelsContext);
  const tally = useContext(TallyContext);
  const id = useId();
  const [picked, setPicked] = useState<number | null>(null);
  const done = picked !== null;
  const pick = (i: number) => {
    if (done) return;
    setPicked(i);
    tally?.(id, i === answer);
  };
  return (
    <div className="rounded-xl border border-gray-200 dark:border-white/10 p-3">
      <div className="text-sm font-medium mb-2">{question}</div>
      <div className="space-y-2">
        {options.map((opt, i) => {
          const isRight = i === answer;
          const isPicked = i === picked;
          let tone = 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10';
          if (done && isRight) tone = 'border-emerald-500 bg-emerald-50 dark:bg-emerald-400/10';
          else if (done && isPicked) tone = 'border-red-500 bg-red-50 dark:bg-red-400/10';
          return (
            <button
              key={i}
              disabled={done}
              onClick={() => pick(i)}
              className={`flex w-full items-start justify-between gap-2 text-left text-sm rounded-lg border px-3 py-2 transition disabled:cursor-default ${tone}`}
            >
              <span>{opt}</span>
              {done && isRight && (
                <>
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
                  <span className="sr-only">{labels.right}</span>
                </>
              )}
              {done && isPicked && !isRight && (
                <>
                  <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-300" aria-hidden="true" />
                  <span className="sr-only">{labels.wrong}</span>
                </>
              )}
            </button>
          );
        })}
      </div>
      {done && <div className="mt-2 text-sm text-gray-600 dark:text-white/70">{explanation}</div>}
    </div>
  );
}


export function MentorQuizBody({ total, children }: { total: number; children: ReactNode }) {
  const labels = useContext(MentorUiLabelsContext);
  const { report, reported, yes } = useTally();
  return (
    <TallyContext.Provider value={report}>
      <div className="space-y-3">
        {children}
        {total > 0 && reported >= total && (
          <div role="status" className="rounded-xl border border-indigo-300 bg-indigo-50 px-3 py-2 text-sm font-semibold dark:border-indigo-400/30 dark:bg-indigo-400/10">
            {format(labels.score, yes, total)}
          </div>
        )}
      </div>
    </TallyContext.Provider>
  );
}


export function MentorStepRow({ title, detail }: { title: string; detail: string }) {
  const tally = useContext(TallyContext);
  const id = useId();
  const [done, setDone] = useState(false);
  const toggle = () => {
    const next = !done;
    setDone(next);
    tally?.(id, next);
  };
  return (
    <li className="list-none [counter-increment:step]">
      <button
        type="button"
        role="checkbox"
        aria-checked={done}
        onClick={toggle}
        className="flex w-full items-start gap-3 rounded-xl border border-gray-200 px-3 py-2 text-left transition hover:bg-gray-100 dark:border-white/10 dark:hover:bg-white/10"
      >
        <span
          aria-hidden="true"
          className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border text-xs font-semibold before:[content:counter(step)] ${
            done ? 'border-emerald-500 bg-emerald-500 text-white before:hidden' : 'border-gray-300 dark:border-white/30'
          }`}
        >
          {done && <Check className="h-3.5 w-3.5" />}
        </span>
        <span className="min-w-0">
          <span className={`block text-sm font-semibold ${done ? 'text-gray-500 line-through dark:text-white/50' : ''}`}>{title}</span>
          <span className="block text-sm text-gray-600 dark:text-white/70">{detail}</span>
        </span>
      </button>
    </li>
  );
}


export function MentorStepsBody({ total, children }: { total: number; children: ReactNode }) {
  const labels = useContext(MentorUiLabelsContext);
  const { report, yes } = useTally();
  const pct = total > 0 ? Math.round((yes / total) * 100) : 0;
  return (
    <TallyContext.Provider value={report}>
      <div className="space-y-2">
        <div className="flex items-center gap-2 text-xs text-gray-500 dark:text-white/60">
          <div aria-hidden="true" className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200 dark:bg-white/10">
            <div className="h-full rounded-full bg-emerald-500 transition-all motion-reduce:transition-none" style={{ width: `${pct}%` }} />
          </div>
          <span aria-live="polite">{format(labels.stepsDone, yes, total)}</span>
        </div>
        <ol className="space-y-2 [counter-reset:step]">{children}</ol>
      </div>
    </TallyContext.Provider>
  );
}


export function MentorMistakeCard({ wrong, right, why }: { wrong: string; right: string; why: string }) {
  const labels = useContext(MentorUiLabelsContext);
  return (
    <div className="overflow-hidden rounded-xl border border-gray-200 text-sm dark:border-white/10">
      <div className="flex items-start gap-2 bg-red-50 px-3 py-2 dark:bg-red-400/10">
        <X className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-300" aria-hidden="true" />
        <div>
          <div className="text-xs font-semibold text-red-700 dark:text-red-300">{labels.wrong}</div>
          <div>{wrong}</div>
        </div>
      </div>
      <div className="flex items-start gap-2 bg-emerald-50 px-3 py-2 dark:bg-emerald-400/10">
        <Check className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-300" aria-hidden="true" />
        <div>
          <div className="text-xs font-semibold text-emerald-700 dark:text-emerald-300">{labels.right}</div>
          <div>{right}</div>
        </div>
      </div>
      <div className="px-3 py-2 text-gray-600 dark:text-white/70">
        <span className="font-semibold">{labels.why}: </span>
        {why}
      </div>
    </div>
  );
}


export function MentorSectionCard({ title, body, open }: { title: string; body: string; open: boolean }) {
  const [isOpen, setOpen] = useState(open);
  const bodyId = useId();
  return (
    <div className="rounded-xl border border-gray-200 dark:border-white/10">
      <button
        type="button"
        aria-expanded={isOpen}
        aria-controls={bodyId}
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between gap-2 rounded-xl px-3 py-2 text-left text-sm font-semibold transition hover:bg-gray-100 dark:hover:bg-white/10"
      >
        <span>{title}</span>
        <ChevronDown className={`h-4 w-4 shrink-0 transition-transform motion-reduce:transition-none ${isOpen ? 'rotate-180' : ''}`} aria-hidden="true" />
      </button>
      <div id={bodyId} hidden={!isOpen} className="border-t border-gray-200 px-3 py-2 dark:border-white/10">
        <MentorText text={body} />
      </div>
    </div>
  );
}

