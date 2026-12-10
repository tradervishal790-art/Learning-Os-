import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Spinner } from './Spinner';
import { useLocation } from 'react-router-dom';
import type { TestPaper, TestUserAnswer } from './types';
import { isAnswered } from './testGrading';
import { TakingScreen, type QuestionStatus } from './Test';
import { JoinError, beginLiveAttempt, ensureSignedIn, joinLiveSession, normalizeAccessCode, normalizeCode, normalizePhone, submitLiveAnswers, subscribeSession, type LiveSession } from './liveTest';
import { loadSavedTheme } from './ThemeContext';
import ConfirmDialog from './ConfirmDialog';

// ============================================================
// LiveJoin.tsx — public page at /live/:code (outside the login gate).
// A participant types name + phone (must be on the host's list), presses
// Start whenever they are ready — their own timer begins then — and takes
// the same NTA-style test. Answers are sent once, at submit
// (or automatically when the timer ends). No answer key ever reaches
// this page — the host's device grades everyone.
// ============================================================

interface SavedPlayer {
  name: string;
  phone: string;
  accessCode: string;
}
interface SavedDraft {
  answers: TestUserAnswer[];
  statusMap: Record<string, QuestionStatus>;
  step: number;
}

const playerKey = (code: string) => `learning_os_live_player_${code}`;
const doneKey = (code: string) => `learning_os_live_done_${code}`;
const draftKey = (code: string, phone: string) => `learning_os_live_draft_${code}_${phone}`;

function readJson<T>(key: string): T | null {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}
function writeJson(key: string, value: unknown): void {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // non-critical
  }
}

export default function LiveJoin() {
  const location = useLocation();
  const code = normalizeCode(location.pathname.split('/')[2] ?? '');

  const [session, setSession] = useState<LiveSession | null | 'loading'>('loading');
  const [player, setPlayer] = useState<SavedPlayer | null>(() => readJson<SavedPlayer>(playerKey(code)));
  const [joined, setJoined] = useState(false);
  const [offsetMs, setOffsetMs] = useState(0);
  const [startedAtMs, setStartedAtMs] = useState<number | null>(null);
  const [name, setName] = useState(player?.name ?? '');
  const [phoneInput, setPhoneInput] = useState(player?.phone ?? '');
  const [accessCodeInput, setAccessCodeInput] = useState(player?.accessCode ?? '');
  const [formError, setFormError] = useState('');
  const [busy, setBusy] = useState(false);
  const [now, setNow] = useState(Date.now());
  const [submitted, setSubmitted] = useState(() => localStorage.getItem(doneKey(code)) === '1');
  const [submitState, setSubmitState] = useState<'idle' | 'sending' | 'failed'>('idle');
  const [submitNote, setSubmitNote] = useState('');
  // In-app confirm box instead of window.confirm(): WhatsApp / Instagram / other in-app
  // browsers (where live-test links are usually opened) can silently block native dialogs,
  // which would make the Submit button look dead in the middle of a timed test.
  const [submitPrompt, setSubmitPrompt] = useState<string | null>(null);

  // ── test-taking state (same shape as Test.tsx) ──
  const [answers, setAnswers] = useState<TestUserAnswer[]>([]);
  const [statusMap, setStatusMap] = useState<Record<string, QuestionStatus>>({});
  const [step, setStep] = useState(0);
  const initialisedRef = useRef(false);
  const sendingRef = useRef(false);

  // theme (this page renders outside AuthGate/ThemeProvider)
  useEffect(() => {
    document.documentElement.classList.toggle('dark', loadSavedTheme() === 'dark');
  }, []);

  useEffect(() => {
    if (!code) {
      setSession(null);
      return;
    }
    let active = true;
    let unsubscribe: (() => void) | undefined;
    // This route deliberately sits outside AuthGate. Establish the anonymous
    // session first because Firestore only permits authenticated session reads.
    void ensureSignedIn()
      .then(() => {
        if (active) unsubscribe = subscribeSession(code, setSession);
      })
      .catch(() => {
        if (active) setSession(null);
      });
    return () => {
      active = false;
      unsubscribe?.();
    };
  }, [code]);

  useEffect(() => {
    const t = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(t);
  }, []);

  const join = useCallback(
    async (n: string, phone: string, accessCode: string) => {
      setBusy(true);
      setFormError('');
      try {
        const res = await joinLiveSession(code, n, phone, accessCode);
        setOffsetMs(res.offsetMs);
        setStartedAtMs(res.startedAtMs);
        const p = { name: res.name, phone, accessCode };
        writeJson(playerKey(code), p);
        setPlayer(p);
        setJoined(true);
      } catch (e) {
        const reason = e instanceof JoinError ? e.reason : null;
        if (reason === 'ALREADY_DONE') {
          localStorage.setItem(doneKey(code), '1');
          setSubmitted(true);
          setSubmitNote('already-or-closed');
        } else if (reason === 'NOT_ALLOWED') {
          setFormError('This number/access code could not be verified, or the number is already linked to another device. Ask your host for help.');
        } else if (reason === 'OTHER_DEVICE') {
          setFormError('This number is already in use on another device. Ask your host to unlock it.');
        } else {
          setFormError('Could not join. Check your internet and try again.');
        }
      } finally {
        setBusy(false);
      }
    },
    [code]
  );

  // Refresh / reopen: silently re-join with the saved name + phone.
  const autoJoinedRef = useRef(false);
  useEffect(() => {
    if (autoJoinedRef.current || !player || session === 'loading' || session === null || submitted) return;
    autoJoinedRef.current = true;
    void join(player.name, player.phone, player.accessCode ?? '');
  }, [player, session, submitted, join]);

  const handleJoin = () => {
    const n = name.trim();
    const phone = normalizePhone(phoneInput);
    if (n.length < 2) return setFormError('Please enter your full name.');
    if (!phone) return setFormError('Please enter a valid 10-digit phone number.');
    const accessCode = normalizeAccessCode(accessCodeInput);
    if (!/^[A-HJ-NP-Z2-9]{12}$/.test(accessCode)) return setFormError('Enter the 12-character access code given to you by the host.');
    void join(n, phone, accessCode);
  };

  const live = session !== 'loading' && session !== null ? session : null;

  const paper: TestPaper | null = useMemo(
    () =>
      live
        ? { id: live.code, title: live.title, topic: live.topic, durationMinutes: live.durationMinutes, questions: live.questions, createdAt: '', updatedAt: '' }
        : null,
    [live]
  );

  const isRunning = !!live && live.status !== 'ended' && joined && !submitted && startedAtMs !== null;

  // Set up answers/palette once the test is running (restoring a saved draft after refresh).
  useEffect(() => {
    if (!isRunning || !paper || !player || initialisedRef.current) return;
    initialisedRef.current = true;
    const draft = readJson<SavedDraft>(draftKey(code, player.phone));
    if (draft && draft.answers.length === paper.questions.length) {
      setAnswers(draft.answers);
      setStatusMap(draft.statusMap);
      setStep(draft.step);
      return;
    }
    setAnswers(
      paper.questions.map((q) => (q.type === 'mcq' ? { questionId: q.id, type: 'mcq', selectedIndex: null } : { questionId: q.id, type: 'subjective', text: '' }))
    );
    const initial: Record<string, QuestionStatus> = {};
    paper.questions.forEach((q, i) => {
      initial[q.id] = i === 0 ? 'not-answered' : 'not-visited';
    });
    setStatusMap(initial);
    setStep(0);
  }, [isRunning, paper, player, code]);

  useEffect(() => {
    if (!isRunning || !player || answers.length === 0) return;
    writeJson(draftKey(code, player.phone), { answers, statusMap, step });
  }, [isRunning, player, code, answers, statusMap, step]);

  // Personal countdown: the server-stamped moment THIS student pressed Start + this device's clock offset.
  const elapsed = startedAtMs ? Math.max(0, Math.floor((now + offsetMs - startedAtMs) / 1000)) : 0;
  const durationSec = (live?.durationMinutes ?? 0) * 60;
  const timeLeft = durationSec > 0 ? durationSec - elapsed : null;

  const answersRef = useRef(answers);
  answersRef.current = answers;
  const elapsedRef = useRef(elapsed);
  elapsedRef.current = elapsed;

  const doSubmit = useCallback(async () => {
    if (sendingRef.current || !player) return;
    sendingRef.current = true;
    setSubmitState('sending');
    setSubmitNote('');
    const limit = durationSec;
    const taken = limit > 0 ? Math.min(elapsedRef.current, limit) : elapsedRef.current;
    try {
      await submitLiveAnswers(code, player.name, player.phone, answersRef.current, taken);
      localStorage.setItem(doneKey(code), '1');
      setSubmitted(true);
      setSubmitState('idle');
    } catch (e) {
      const codeStr = (e as { code?: string })?.code ?? '';
      if (codeStr.includes('permission-denied')) {
        // Either this phone already submitted (a retry after a flaky network) or the host already ended the test.
        localStorage.setItem(doneKey(code), '1');
        setSubmitted(true);
        setSubmitNote('already-or-closed');
        setSubmitState('idle');
      } else {
        setSubmitState('failed');
        sendingRef.current = false;
      }
    }
  }, [code, player, durationSec]);

  // Auto-submit when the timer runs out.
  useEffect(() => {
    if (isRunning && answers.length > 0 && timeLeft !== null && timeLeft <= 0) void doSubmit();
  }, [isRunning, answers.length, timeLeft, doSubmit]);

  // Host ended the test while this person was still answering → send what they have.
  useEffect(() => {
    if (live?.status === 'ended' && joined && !submitted && answers.length > 0) void doSubmit();
  }, [live?.status, joined, submitted, answers.length, doSubmit]);

  const handleBegin = async () => {
    if (!player) return;
    setBusy(true);
    setFormError('');
    try {
      const r = await beginLiveAttempt(code, player.phone);
      setOffsetMs(r.offsetMs);
      setStartedAtMs(r.startedAtMs);
    } catch {
      setFormError('Could not start. Check your internet and try again.');
    } finally {
      setBusy(false);
    }
  };

  // ── palette handlers (same behaviour as Test.tsx) ──
  const currentQuestion = paper?.questions[step];
  const currentAnswer = currentQuestion ? answers.find((a) => a.questionId === currentQuestion.id) : undefined;

  const goToStep = (index: number) => {
    if (!paper) return;
    const q = paper.questions[index];
    setStatusMap((prev) => ({ ...prev, [q.id]: prev[q.id] === 'not-visited' ? 'not-answered' : prev[q.id] }));
    setStep(index);
  };
  const selectMCQ = (index: number) => {
    if (!currentQuestion) return;
    setAnswers((prev) => prev.map((a) => (a.questionId === currentQuestion.id ? { ...a, type: 'mcq', selectedIndex: index } : a)));
  };
  const setSubjectiveText = (text: string) => {
    if (!currentQuestion) return;
    setAnswers((prev) => prev.map((a) => (a.questionId === currentQuestion.id ? { ...a, type: 'subjective', text } : a)));
  };
  const saveAndNext = () => {
    if (!currentQuestion || !paper) return;
    setStatusMap((prev) => ({ ...prev, [currentQuestion.id]: isAnswered(currentAnswer) ? 'answered' : 'not-answered' }));
    if (step < paper.questions.length - 1) goToStep(step + 1);
  };
  const markForReview = () => {
    if (!currentQuestion || !paper) return;
    setStatusMap((prev) => ({ ...prev, [currentQuestion.id]: isAnswered(currentAnswer) ? 'answered-marked' : 'marked' }));
    if (step < paper.questions.length - 1) goToStep(step + 1);
  };
  const clearResponse = () => {
    if (!currentQuestion) return;
    setAnswers((prev) =>
      prev.map((a) => (a.questionId === currentQuestion.id ? (a.type === 'mcq' ? { ...a, selectedIndex: null } : { ...a, text: '' }) : a))
    );
    setStatusMap((prev) => ({ ...prev, [currentQuestion.id]: 'not-answered' }));
  };
  const confirmSubmit = () => {
    const unanswered = paper ? paper.questions.length - answers.filter((a) => isAnswered(a)).length : 0;
    const msg = unanswered > 0 ? `${unanswered} question(s) unanswered. Submit anyway?` : 'Submit the test now?';
    setSubmitPrompt(msg);
  };

  // ── screens ──
  const shell = (children: ReactNode) => (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white p-4 md:p-8 flex flex-col items-center justify-center">{children}</div>
  );
  const box = 'w-full max-w-md card rounded-2xl p-6 text-center';

  if (session === 'loading') return shell(<Spinner size={32} />);
  if (!live) {
    return shell(
      <div className={box}>
        <p className="font-semibold mb-1">Test not found</p>
        <p className="text-sm text-gray-500 dark:text-white/60">Check the code or link ({code || 'no code'}) and try again.</p>
      </div>
    );
  }

  if (submitted) {
    return shell(
      <div className={box}>
        <p className="text-xl font-bold mb-2">Submitted ✓</p>
        <p className="text-sm text-gray-500 dark:text-white/60">
          {submitNote ? 'Your answers are already recorded (or the test has closed). ' : 'Your answers have been recorded. '}
          The ranking will be shared by your host. You can safely close this page now.
        </p>
        {/* Funnel for the people who joined via a shared link: let them build their own practice. */}
        <a
          href="/dashboard/test"
          className="mt-5 inline-block w-full py-3 rounded-xl border border-gray-200 dark:border-white/10 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10"
        >
          Make your own practice tests — free
        </a>
      </div>
    );
  }

  if (live.status === 'ended' && !joined) {
    return shell(
      <div className={box}>
        <p className="font-semibold mb-1">{live.title}</p>
        <p className="text-sm text-gray-500 dark:text-white/60">This test has already ended.</p>
      </div>
    );
  }

  if (!joined) {
    return shell(
      <div className={box}>
        <p className="text-xs uppercase tracking-wide text-gray-400 dark:text-white/40 mb-1">Live test</p>
        <h1 className="text-2xl font-bold mb-1">{live.title}</h1>
        <p className="text-sm text-gray-500 dark:text-white/60 mb-5">
          {live.questions.length} questions{live.durationMinutes > 0 ? ` · ${live.durationMinutes} min` : ''}
        </p>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Your full name"
          className="w-full mb-3 px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:outline-none focus:border-black dark:focus:border-white"
        />
        <input
          value={phoneInput}
          onChange={(e) => setPhoneInput(e.target.value)}
          inputMode="numeric"
          placeholder="Phone number (10 digits)"
          className="w-full mb-3 px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:outline-none focus:border-black dark:focus:border-white"
        />
        <input
          value={accessCodeInput}
          onChange={(e) => setAccessCodeInput(e.target.value.toUpperCase())}
          autoCapitalize="characters"
          autoComplete="one-time-code"
          maxLength={12}
          placeholder="12-character access code from host"
          className="w-full mb-3 px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-gray-200 dark:border-white/10 focus:outline-none focus:border-black dark:focus:border-white font-mono tracking-widest"
        />
        <p className="text-xs text-gray-500 dark:text-white/60 mb-3">Your host must share your private 12-character access code. A phone number alone is not enough.</p>
        {formError && <p className="text-sm text-red-500 mb-3">{formError}</p>}
        <button onClick={handleJoin} disabled={busy} className="w-full py-3 rounded-xl bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white font-semibold disabled:opacity-40">
          {busy ? 'Joining...' : 'Join test'}
        </button>
      </div>
    );
  }

  if (live.status === 'ended' && startedAtMs === null) {
    return shell(
      <div className={box}>
        <p className="font-semibold mb-1">{live.title}</p>
        <p className="text-sm text-gray-500 dark:text-white/60">The host has closed this test.</p>
      </div>
    );
  }

  if (startedAtMs === null) {
    return shell(
      <div className={box}>
        <p className="text-xs uppercase tracking-wide text-gray-400 dark:text-white/40 mb-1">Ready, {player?.name}?</p>
        <h1 className="text-2xl font-bold mb-3">{live.title}</h1>
        <ul className="text-sm text-gray-500 dark:text-white/60 text-left space-y-1.5 mb-5 list-disc pl-5">
          <li>{live.questions.length} questions</li>
          <li>{live.durationMinutes > 0 ? `${live.durationMinutes} minutes — the timer starts when you press Start` : 'No timer'}</li>
          <li>You can take this test only once</li>
          <li>Keep this page open until you submit</li>
        </ul>
        {formError && <p className="text-sm text-red-500 mb-3">{formError}</p>}
        <button onClick={handleBegin} disabled={busy} className="w-full py-3 rounded-xl bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white font-semibold disabled:opacity-40">
          {busy ? 'Starting...' : 'Start test'}
        </button>
      </div>
    );
  }

  if (live.status === 'ended' && answers.length === 0) {
    return shell(
      <div className={box}>
        <p className="font-semibold mb-1">{live.title}</p>
        <p className="text-sm text-gray-500 dark:text-white/60">The host has ended this test.</p>
      </div>
    );
  }

  // running (or ended-while-sending)
  if (!paper || !currentQuestion || answers.length === 0) return shell(<p className="text-gray-400">Loading test...</p>);

  return (
    <div className="min-h-screen bg-white dark:bg-black text-black dark:text-white p-4 md:p-8">
      {submitState !== 'idle' && (
        <div className="max-w-6xl mx-auto mb-4 px-4 py-3 rounded-xl bg-amber-100 dark:bg-amber-500/10 text-amber-700 dark:text-amber-300 text-sm flex items-center justify-between gap-3">
          <span>{submitState === 'sending' ? 'Sending your answers...' : 'Could not send your answers. Check your internet.'}</span>
          {submitState === 'failed' && (
            <button onClick={() => void doSubmit()} className="px-3 py-1.5 rounded-lg bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white font-semibold">
              Retry
            </button>
          )}
        </div>
      )}
      <TakingScreen
        paper={paper}
        step={step}
        currentQuestion={currentQuestion}
        currentAnswer={currentAnswer}
        answers={answers}
        statusMap={statusMap}
        timeLeft={timeLeft}
        secondsElapsed={elapsed}
        onGoToStep={goToStep}
        onSelectMCQ={selectMCQ}
        onSubjectiveText={setSubjectiveText}
        onSaveAndNext={saveAndNext}
        onMarkForReview={markForReview}
        onClearResponse={clearResponse}
        onSubmit={confirmSubmit}
      />
      {submitPrompt && (
        <ConfirmDialog
          message={submitPrompt}
          confirmLabel="Submit"
          cancelLabel="Keep working"
          onConfirm={() => { setSubmitPrompt(null); void doSubmit(); }}
          onCancel={() => setSubmitPrompt(null)}
        />
      )}
    </div>
  );
}
