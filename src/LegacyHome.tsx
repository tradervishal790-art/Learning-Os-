import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Film, ClipboardCheck, Lock, Bell, X as CloseIcon, Target, RotateCcw, Flame, Check, ChevronRight, ArrowUpRight } from 'lucide-react';
import WelcomeBack from './WelcomeBack';
import DailyHabit from './DailyHabit';
import { useTranslation } from './i18n/LanguageContext';
import { format } from './i18n/format';
import { formatClock } from './resumeStore';
import type { DashboardPageId } from './types';

/**
 * The original (pre-Mission-Control) Home screen, restored.
 * Hero card + 3 shortcuts, Welcome back, Daily habit, Current affairs,
 * onboarding checklist, revision banner, stats row and the learning-style section.
 * Plus the slim "Continue" strip that was added later.
 */

// Simple two-tone "bell" using Web Audio API — no audio file needed.
function playReminderBell() {
  try {
    const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    if (ctx.state === 'suspended') ctx.resume();
    const playTone = (freq: number, startAt: number, duration: number) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = 'sine';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, ctx.currentTime + startAt);
      gain.gain.exponentialRampToValueAtTime(0.2, ctx.currentTime + startAt + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.0001, ctx.currentTime + startAt + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + startAt);
      osc.stop(ctx.currentTime + startAt + duration);
    };
    playTone(880, 0, 0.35);
    playTone(1108.73, 0.15, 0.4);
  } catch {
    // Audio blocked — the banner still shows silently.
  }
}

const STAT_ICONS = { target: Target, refresh: RotateCcw, streak: Flame } as const;

export interface LegacyHomeProps {
  goals: any[];
  currentTopic: { title: string; estimatedTime: string; difficulty: string } | null;
  revisionStats: { dueToday: number; overdue: number };
  streak: number;
  hasLearningProfile: boolean;
  hasRoadmap: boolean;
  hasWatchedVideo: boolean;
  navItems: { id: DashboardPageId; label: string }[];
  onNavigate: (page: DashboardPageId) => void;
  onOpenLearningQuiz: () => void;
  onOpenTasteOnboarding: () => void;
  onClearProfile: () => void;
  /** Slim "Continue" strip (added in Nov) */
  resume: { kind: 'video'; title: string; seconds: number } | { kind: 'revision'; title: string } | { kind: 'test'; title: string } | { kind: 'note'; title: string } | null;
  onContinueLearning: () => void;
}

export default function LegacyHome({
  goals, currentTopic, revisionStats, streak, hasLearningProfile, hasRoadmap, hasWatchedVideo,
  navItems, onNavigate, onOpenLearningQuiz, onOpenTasteOnboarding, onClearProfile, resume, onContinueLearning,
}: LegacyHomeProps) {
  const t = useTranslation();
  const learningProfile = hasLearningProfile;
  const [revisionAlert, setRevisionAlert] = useState<{ dueToday: number; overdue: number } | null>(null);

  useEffect(() => {
    if (revisionStats.dueToday + revisionStats.overdue > 0) {
      setRevisionAlert({ dueToday: revisionStats.dueToday, overdue: revisionStats.overdue });
      // Banner shows every time; the chime rings only once every few hours.
      const BELL_KEY = 'learning_os_bell_last';
      const BELL_GAP_MS = 3 * 60 * 60 * 1000;
      let ring = true;
      try {
        const last = Number(localStorage.getItem(BELL_KEY) ?? 0);
        if (Date.now() - last < BELL_GAP_MS) ring = false;
        else localStorage.setItem(BELL_KEY, String(Date.now()));
      } catch { /* storage unavailable -> just ring */ }
      if (ring) playReminderBell();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const onboardingSteps = [
    { done: hasLearningProfile, title: t.dashboard.checklist.steps[0].title, subtitle: t.dashboard.checklist.steps[0].subtitle, action: () => onOpenLearningQuiz(), cta: t.dashboard.checklist.steps[0].cta },
    { done: hasRoadmap, title: t.dashboard.checklist.steps[1].title, subtitle: t.dashboard.checklist.steps[1].subtitle, action: () => onNavigate('roadmap'), cta: t.dashboard.checklist.steps[1].cta },
    { done: hasWatchedVideo, title: t.dashboard.checklist.steps[2].title, subtitle: t.dashboard.checklist.steps[2].subtitle, action: () => onNavigate('videos'), cta: t.dashboard.checklist.steps[2].cta },
  ];
  const showOnboardingChecklist = onboardingSteps.some((s) => !s.done);

  const statsCards = [
    { title: t.dashboard.home.statsCards.goal, value: currentTopic ? currentTopic.title : t.dashboard.home.statsCards.pickTopic, subtitle: currentTopic ? `${currentTopic.estimatedTime} - ${currentTopic.difficulty}` : t.dashboard.home.statsCards.openRoadmap, icon: 'target', onClick: () => onNavigate('roadmap') },
    { title: t.dashboard.home.statsCards.revision, value: format(t.dashboard.home.statsCards.dueSuffix, revisionStats.dueToday + revisionStats.overdue), subtitle: revisionStats.overdue > 0 ? format(t.dashboard.home.statsCards.overdueSuffix, revisionStats.overdue) : t.dashboard.home.statsCards.caughtUp, icon: 'refresh', onClick: () => onNavigate('revision') },
    { title: t.dashboard.home.statsCards.streak, value: `${streak} ${streak === 1 ? t.dashboard.home.statsCards.day : t.dashboard.home.statsCards.days}`, subtitle: streak > 0 ? t.dashboard.home.statsCards.keepGoing : t.dashboard.home.statsCards.startToday, icon: 'streak', onClick: () => onNavigate('progress') },
  ];
  const hub = t.dashboard.home.hub;

  return (
          <div className="p-4 md:p-8 flex flex-col gap-4 md:gap-6">
      {resume && (
        <button type="button" onClick={onContinueLearning} className="group flex w-full items-center gap-3 rounded-2xl border border-indigo-200/70 bg-white/80 p-3 text-left transition hover:border-indigo-300 dark:border-white/10 dark:bg-white/[0.05]">
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/15 dark:text-indigo-300"><ArrowUpRight className="h-[18px] w-[18px]" /></span>
          <span className="min-w-0 flex-1">
            <span className="block truncate text-sm font-semibold">{resume.kind === 'video' ? hub.resumeVideo : resume.kind === 'revision' ? hub.resumeRevision : resume.kind === 'note' ? hub.resumeNote : hub.resumeTest}</span>
            <span className="block truncate text-xs text-gray-500 dark:text-white/45">{resume.title}{resume.kind === 'video' ? ` · ${format(hub.stoppedAt, formatClock(resume.seconds))}` : ''}</span>
          </span>
          <ChevronRight className="h-4 w-4 shrink-0 text-gray-400" />
        </button>
      )}
            <section className="relative isolate overflow-hidden rounded-[28px] border border-indigo-200/60 bg-gradient-to-br from-white via-indigo-50 to-violet-100 p-5 shadow-[0_18px_55px_rgba(79,70,229,0.10)] dark:border-white/[0.09] dark:from-[#17171f] dark:via-[#11111a] dark:to-[#211735] dark:shadow-[0_20px_60px_rgba(0,0,0,0.22)] md:p-7">
              <div aria-hidden="true" className="pointer-events-none absolute -right-12 -top-20 -z-10 h-56 w-56 rounded-full bg-violet-400/20 blur-3xl dark:bg-violet-500/20" />
              <div aria-hidden="true" className="pointer-events-none absolute -bottom-24 left-1/3 -z-10 h-48 w-48 rounded-full bg-blue-400/15 blur-3xl dark:bg-blue-500/10" />
              <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                <div className="min-w-0 flex-1">
                  <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-indigo-200/70 bg-white/75 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-700 dark:border-white/10 dark:bg-white/[0.06] dark:text-indigo-200">
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 shadow-[0_0_0_3px_rgba(16,185,129,0.12)]" />
                    {statsCards[0].title}
                  </div>
                  <h3 className="max-w-2xl text-xl font-semibold leading-tight tracking-tight text-gray-950 dark:text-white sm:text-2xl md:text-3xl">
                    {statsCards[0].value}
                  </h3>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-gray-600 dark:text-white/55">
                    {currentTopic ? statsCards[0].subtitle : t.dashboard.home.learningStyleCard.subtitleNotReady}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigate(currentTopic ? 'videos' : 'roadmap')}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(79,70,229,0.25)] transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:ring-offset-[#17171f] sm:w-auto"
                >
                  {t.dashboard.home.suggestion.watchCta}
                  <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'roadmap' as DashboardPageId, icon: Target, hint: statsCards[0].subtitle },
                  { id: 'revision' as DashboardPageId, icon: RotateCcw, hint: revisionStats.overdue > 0 ? `${revisionStats.overdue} overdue` : revisionStats.dueToday > 0 ? `${revisionStats.dueToday} due today` : 'Review what you learned' },
                  { id: 'test' as DashboardPageId, icon: ClipboardCheck, hint: t.dashboard.sidebar.test },
                ].map((shortcut) => {
                  const item = navItems.find((entry) => entry.id === shortcut.id);
                  const locked = false;
                  const ShortcutIcon = shortcut.icon;
                  return (
                    <button
                      key={shortcut.id}
                      type="button"
                      onClick={() => item && onNavigate(item.id)}
                      className="group flex min-w-0 items-center gap-3 rounded-2xl border border-gray-200/80 bg-white/75 p-3 text-left transition hover:-translate-y-0.5 hover:border-indigo-200 hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-500 active:scale-[0.99] dark:border-white/[0.07] dark:bg-white/[0.035] dark:hover:border-indigo-400/30 dark:hover:bg-white/[0.07]"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 ring-1 ring-indigo-100/80 dark:bg-indigo-500/15 dark:text-indigo-300 dark:ring-indigo-300/10">
                        <ShortcutIcon className="h-[18px] w-[18px]" strokeWidth={1.8} />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate text-sm font-semibold text-gray-900 dark:text-white/90">{item?.label ?? shortcut.id}</span>
                        <span className="mt-0.5 block truncate text-xs text-gray-500 dark:text-white/45">{shortcut.hint}</span>
                      </span>
                      {locked ? <Lock className="h-3.5 w-3.5 shrink-0 text-gray-400" /> : <ChevronRight className="h-4 w-4 shrink-0 text-gray-400 transition group-hover:translate-x-0.5 group-hover:text-indigo-500" />}
                    </button>
                  );
                })}
              </div>
            </section>
            {/* Secondary destinations remain available from the navigation menu. */}

            <WelcomeBack goals={goals} revisionTasks={t.revisionTasks} onOpen={onNavigate} />
            <DailyHabit />
            {showOnboardingChecklist && (
              <motion.div
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                className="p-4 md:p-5 rounded-2xl card"
              >
                <h3 className="font-semibold mb-0.5">{t.dashboard.checklist.heading}</h3>
                <p className="text-xs text-gray-400 dark:text-white/40 mb-2">
                  {t.dashboard.checklist.subheading}
                </p>
                <div className="divide-y divide-gray-100 dark:divide-white/10">
                  {onboardingSteps.map((step, i) => (
                    <div
                      key={step.title}
                      className={`flex items-center gap-3 py-3 ${step.done ? 'opacity-50' : ''}`}
                    >
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-medium flex-shrink-0 ${
                          step.done
                            ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white'
                            : 'border border-gray-300 dark:border-white/30 text-gray-400 dark:text-white/40'
                        }`}
                      >
                        {step.done ? <Check className="w-3.5 h-3.5" strokeWidth={2.5} /> : i + 1}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="text-sm font-medium truncate">{step.title}</div>
                        <div className="text-xs text-gray-400 dark:text-white/40 truncate">{step.subtitle}</div>
                      </div>
                      {!step.done && (
                        <button
                          onClick={step.action}
                          className="px-3 py-1.5 rounded-full bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white text-xs font-medium hover:opacity-80 transition flex-shrink-0"
                        >
                          {step.cta}
                        </button>
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            )}

            <AnimatePresence>
              {revisionAlert && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="p-4 rounded-2xl border border-black/10 dark:border-white/20 bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white flex items-center gap-3 flex-wrap"
                >
                  <Bell className="w-5 h-5 flex-shrink-0" strokeWidth={1.75} />
                  <div className="flex-1 min-w-[200px]">
                    <div className="font-semibold text-sm">
                      {revisionAlert.overdue > 0
                        ? format(t.dashboard.home.revisionBanner.overdueTitle, revisionAlert.dueToday + revisionAlert.overdue, revisionAlert.overdue)
                        : format(t.dashboard.home.revisionBanner.dueTitle, revisionAlert.dueToday)}
                    </div>
                    <div className="text-xs opacity-70">{t.dashboard.home.revisionBanner.subtitle}</div>
                  </div>
                  <button
                    onClick={() => {
                      setRevisionAlert(null);
                      onNavigate('revision');
                    }}
                    className="px-4 py-2 rounded-full bg-white text-black dark:bg-black dark:text-white text-sm font-medium hover:opacity-80 transition whitespace-nowrap"
                  >
                    View Revision
                  </button>
                  <button
                    onClick={() => setRevisionAlert(null)}
                    aria-label="Dismiss"
                    className="px-3 py-2 rounded-full text-sm opacity-70 hover:opacity-100 transition"
                  >
                    <CloseIcon className="w-4 h-4" />
                  </button>
                </motion.div>
              )}
            </AnimatePresence>

            <div className="hidden md:grid rounded-2xl card overflow-hidden grid-cols-3 divide-x divide-gray-100 dark:divide-white/10">
              {statsCards.map((card) => {
                const StatIcon = STAT_ICONS[card.icon as keyof typeof STAT_ICONS];
                return (
                <button
                  key={card.title}
                  onClick={card.onClick}
                  aria-label={card.title}
                  className="text-center md:text-left px-2 md:px-5 py-4 md:py-5 hover:bg-gray-50 dark:hover:bg-white/5 active:bg-gray-100 dark:active:bg-white/10 transition-colors"
                >
                  <StatIcon className="md:hidden w-5 h-5 mx-auto mb-1.5 text-gray-500 dark:text-white/50" strokeWidth={1.75} />
                  <div className="hidden md:block text-xs text-gray-500 dark:text-white/50 mb-1">{card.title}</div>
                  <div className="text-sm md:text-xl font-semibold tabular-nums line-clamp-2 md:line-clamp-1">{card.value}</div>
                  <div className="hidden md:block text-sm text-gray-500 dark:text-white/50">{card.subtitle}</div>
                </button>
                );
              })}
            </div>

            <button
              onClick={() => onNavigate('videos')}
              className="hidden md:block px-5 py-2.5 rounded-full bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white text-sm font-medium hover:opacity-85 active:opacity-70 transition-opacity"
            >
              {t.dashboard.home.suggestion.watchCta}
            </button>

            <section className="pt-6 border-t border-gray-200 dark:border-white/10">
              <h3 className="font-semibold mb-1">{learningProfile ? t.dashboard.home.learningStyleCard.titleReady : t.dashboard.home.learningStyleCard.titleNotReady}</h3>
              <p className="text-sm text-gray-500 dark:text-white/50 mb-2">
                {learningProfile
                  ? t.dashboard.home.learningStyleCard.subtitleReady
                  : t.dashboard.home.learningStyleCard.subtitleNotReady}
              </p>
              {learningProfile && (
                <p className="text-sm text-gray-500 dark:text-white/50 mb-2">
                  {t.dashboard.home.learningStyleCard.detailReady}
                </p>
              )}
              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 mt-4">
                <button
                  onClick={() => onOpenLearningQuiz()}
                  className="px-4 py-2 rounded-full border border-gray-300 dark:border-white/20 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                >
                  {learningProfile ? t.dashboard.home.learningStyleCard.retakeCta : t.dashboard.home.learningStyleCard.startCta}
                </button>
                <button
                  onClick={() => onOpenTasteOnboarding()}
                  className="flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                >
                  <Film className="w-4 h-4" strokeWidth={1.75} />
                  {t.dashboard.home.learningStyleCard.analyzeVideosCta}
                </button>
                {learningProfile && (
                  <button
                    onClick={onClearProfile}
                    className="text-sm text-gray-400 dark:text-white/40 hover:text-red-500 dark:hover:text-red-400 transition-colors"
                  >
                    Clear my profile
                  </button>
                )}
              </div>
            </section>
          </div>
  );
}
