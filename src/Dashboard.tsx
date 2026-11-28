import { useCallback, useEffect, useLayoutEffect, useRef, useState, lazy, Suspense } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import TopControls from './TopControls';
import { preloadAllPagesWhenIdle } from './pagePreload';
import PagePlaceholder from './PagePlaceholder';
import BottomNav from './BottomNav';
import WelcomeBack from './WelcomeBack';
import DailyHabit from './DailyHabit';
import { getEngagementSessions } from './engagementStore';
import { Check, Flame, ChevronRight, ClipboardCheck, Film, Lock, RotateCcw, Settings as SettingsIcon, Target } from 'lucide-react';
import { useImmersive, useNoteOpen } from './immersive';
import PlayerHost from './PlayerHost';
import { useDockAlive, getDockSlot } from './miniPlayer';
import { getRoadmapData, getCurrentTopic } from './roadmapData';
import { getRevisionStats, getRevisionDataForGoals } from './revisionData';
import { getPersonalityProfile, savePersonalityProfile, clearPersonalityProfile } from './personalityProfileStore';
import type { PersonalityProfile } from './personalityScoring';
import GrowthEdgesCard from './GrowthEdgesCard';
import PersonalityReportCard from './PersonalityReportCard';
import { computeGrowthEdges } from './growthEdges';
import { getBehaviourStats } from './behaviourStats';
import { analyzeAttempt, analyzeHistory } from './testAnalytics';
import { getTestAttempts } from './testStore';
import { getLearningProfile, saveLearningProfile } from './learningProfileStore';
import { pushToCloud, pullFromCloud } from './cloudSync';
import { ACTIVE_DAYS_STORAGE_KEY, STUDY_DAY_EVENT, readStudyDays, readStudyStreak } from './studyDay';
import { buildCandidatePoolForConcept } from './conceptVideoPool';
import { selectPlaylistForConcept, analyzedVideoToVideo } from './PlaylistBuilder';
import { expandSearchQuery } from './queryExpander';
import { useTheme } from './ThemeContext';
import { signOutOfApp, getCurrentUser } from './authStore';
import { useAuthPrompt, SignInButton } from './AuthPrompt';
import type { DashboardPageId, PageConfig, UserOnboardingData, LearningProfile, Video, Topic, Goal, TopicBridge } from './types';
import { useTranslation } from './i18n/LanguageContext';
import { format } from './i18n/format';
import { isSharedLearningEnabled, setSharedLearningEnabled } from './sharedLearningIntelligence';

// Every real "page" is lazy-loaded: each one only downloads once the user
// actually navigates to its route, instead of every page's code shipping
// in the same bundle as the Dashboard shell. This is the main fix for the
// slow initial load — Dictionary alone used to pull in a 20MB fetch's
// worth of surrounding code paths on first paint even when unused.
const Roadmap = lazy(() => import('./Roadmap'));
const Revision = lazy(() => import('./Revision'));
const VideoIntel = lazy(() => import('./VideoIntel'));
const BlueprintInterview = lazy(() => import('./BlueprintInterview'));
const TasteOnboarding = lazy(() => import('./TasteOnboarding'));
const PersonalityQuiz = lazy(() => import('./PersonalityQuiz'));
const Mentor = lazy(() => import('./Mentor'));
const Notes = lazy(() => import('./NotesHome'));
const Progress = lazy(() => import('./progress'));
const Research = lazy(() => import('./Research'));
const Dictionary = lazy(() => import('./Dictionary'));
const CurrentAffairs = lazy(() => import('./CurrentAffairs'));
const Test = lazy(() => import('./Test'));

// Small, centered loading indicator shown while a lazy page's chunk is
// still downloading — kept intentionally minimal (no new deps).
function PageLoading() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const id = window.setTimeout(() => setShow(true), 180);
    return () => window.clearTimeout(id);
  }, []);
  return (
    <div role="status" aria-live="polite" className="flex min-h-[60dvh] items-center justify-center">
      {show && <span aria-label="Loading" className="h-6 w-6 animate-spin rounded-full border-2 border-white/15 border-t-white/70 motion-reduce:animate-none" />}
    </div>
  );
}

interface DashboardProps {
  userData: UserOnboardingData | null;
  onUpdateUserData: (data: UserOnboardingData) => void;
  /** Re-runs roadmap generation with current userData + latest learning
   *  profile, overwriting the cached roadmap. Returns true on success. */
  onRegenerateRoadmap: () => Promise<boolean>;
  /** Updates userData.goal/hours/deadline to the given subject + slider
   *  values and generates a roadmap for it directly — the Roadmap page's
   *  own inline "type a subject, set your time, and go" flow, no full
   *  onboarding needed. */
  onGenerateForSubject: (
    subject: string,
    hours: number,
    deadlineDays: number,
    deadlineLabel: string
  ) => Promise<boolean>;
  /** Bumped every successful regenerate — passed as <Roadmap key={...}>
   *  so it remounts and re-reads the fresh roadmap from localStorage. */
  roadmapVersion: number;
  /** Actual server/network error message from the last generation attempt,
   *  shown in Roadmap.tsx's failure banner so failures are debuggable. */
  lastRoadmapError: string | null;
  /** Up to 2 goals can be 'active' simultaneously — each with its own
   *  roadmap. Passed straight through to Roadmap.tsx for the goal tabs. */
  goals: Goal[];
  activeGoalId: string | null;
  /** Opens a 2nd goal slot (returns false if 2 are already active). */
  onAddGoal: () => boolean;
  /** Ends a goal, freeing its slot for a new one. */
  onEndGoal: (goalId: string, outcome?: 'completed' | 'abandoned') => void;
  onSwitchGoal: (goalId: string) => void;
}

interface Blueprint {
  role: string;
  goal: string;
  language: string;
  hours: number;
  style: {
    pace: number;
    practical: number;
    depth: number;
    structure: number;
    storytelling: number;
    languageComplexity: number;
  };
}

// Pages that need a real account. Guests (no sign-up yet) can use the home page,
// the Mind Blueprint, Videos and Dictionary; everything below asks them to sign in.
// (The server enforces the same split for AI endpoints — see api/_lib/auth.ts.)

const roleOptions = ['student', 'developer', 'researcher', 'business', 'exam', 'creator'];
const languageOptions = ['hindi', 'english', 'hinglish', 'any'];
const hoursOptions = [5, 10, 20, 40];
const deadlineOptions = [
  { id: 'none', label: 'None' },
  { id: '1m', label: '1M' },
  { id: '3m', label: '3M' },
  { id: '6m', label: '6M' },
  { id: '1y', label: '1Y' },
];

const pageConfigs: Partial<Record<DashboardPageId, PageConfig>> = {};

const TOPIC_TIMING_STORAGE_KEY = 'learning_os_topic_timing';

/**
 * Called once, the first time the user reaches the dashboard (see
 * App.tsx), to pull the active-days streak down from Firestore if this
 * device has none yet — otherwise a genuine multi-day streak would
 * appear to reset to 0 on a new device.
 */
export async function hydrateActiveDaysFromCloud(): Promise<void> {
  try {
    if (localStorage.getItem(ACTIVE_DAYS_STORAGE_KEY)) return; // already has local data
  } catch {
    return;
  }
  const cloud = await pullFromCloud<string[]>('activeDays');
  if (cloud && cloud.length > 0) {
    try {
      localStorage.setItem(ACTIVE_DAYS_STORAGE_KEY, JSON.stringify(cloud));
    } catch {
      // Best-effort.
    }
  }
}

function DashboardInner({ userData, onUpdateUserData, onRegenerateRoadmap, onGenerateForSubject, roadmapVersion, lastRoadmapError, goals, activeGoalId, onAddGoal, onEndGoal, onSwitchGoal }: DashboardProps) {
  const t = useTranslation();
  const prefersReducedMotion = useReducedMotion();
  const { isGuest, openSignIn } = useAuthPrompt();

  const { theme, toggleTheme } = useTheme();
  // activePage now mirrors the real URL (/dashboard/:page) instead of being
  // plain React state — this is what gives every page its own shareable,
  // bookmarkable, refreshable URL. react-router's BrowserRouter already
  // maintains the browser/PWA history entries, so the previous manual
  // window.history.pushState/popstate bookkeeping (which existed only to
  // stop the hardware back button from closing the app) is no longer
  // needed — real route entries give the back button the same thing to
  // land on.
  const location = useLocation();
  const navigate = useNavigate();
  // location.pathname looks like "/dashboard" or "/dashboard/roadmap" — the
  // segment right after "/dashboard/" (if any) is the active page.
  const activePage = (location.pathname.replace(/^\/dashboard\/?/, '').split('/')[0] || 'dashboard') as DashboardPageId;
  const setActivePage = useCallback(
    (page: DashboardPageId) => {
      navigate(page === 'dashboard' ? '/dashboard' : `/dashboard/${page}`, {
        state: { missionControlNavigation: true },
      });
    },
    [navigate]
  );

  // Tool routes are valid only when reached through Mission Control.
  // This also prevents bookmarked/direct URLs from becoming a second entry point.
  useEffect(() => {
    if (activePage !== 'dashboard' && location.state?.missionControlNavigation !== true) {
      navigate('/dashboard', { replace: true });
    }
  }, [activePage, location.state, navigate]);

  const [streak, setStreak] = useState(0);
  const videoAlive = useDockAlive(); // a video is playing/paused in the background -> keep the Videos screen mounted
  const immersive = useImmersive(); // true while a full-attention flow (e.g. a timed test) hides the bottom bar
  const noteOpen = useNoteOpen();
  // Top controls slide away while reading down a page and return on scroll up (or on any page change).
  const pageScrollRef = useRef<HTMLDivElement>(null);
  const [barScrollHidden, setBarScrollHidden] = useState(false);
  useEffect(() => {
    setBarScrollHidden(false);
    if (activePage === 'dashboard') return;
    let last = window.scrollY;
    const onScroll = (event: Event) => {
      const target = event.target;
      const y = target === document ? window.scrollY : target === pageScrollRef.current ? pageScrollRef.current!.scrollTop : null;
      if (y === null || y < 0) return; // ignore inner scrollers (chat lists etc.) and iOS rubber-band
      if (y <= 8 || y < last - 6) setBarScrollHidden(false);
      else if (y > 80 && y > last + 6) setBarScrollHidden(true);
      last = y;
    };
    window.addEventListener('scroll', onScroll, { passive: true, capture: true });
    return () => window.removeEventListener('scroll', onScroll, true);
  }, [activePage]);
  // A new screen always opens at its top (the old screen's scroll position used to carry over).
  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' });
    pageScrollRef.current?.scrollTo({ top: 0, left: 0, behavior: 'instant' });
  }, [activePage]);
  useEffect(() => preloadAllPagesWhenIdle(), []);
  // Back = the screen you came from; falls back to Home if there is nothing earlier in the app.
  const goBack = useCallback(() => {
    if ((window.history.state?.idx ?? 0) > 0) navigate(-1);
    else setActivePage('dashboard');
  }, [navigate, setActivePage]);
  const [showLearningQuiz, setShowLearningQuiz] = useState(false);
  // Alternative onboarding path — does NOT replace showLearningQuiz above,
  // both remain independently reachable from the home page.
  const [showTasteOnboarding, setShowTasteOnboarding] = useState(false);
  const [learningProfile, setLearningProfile] = useState<LearningProfile | null>(getLearningProfile);
  // Separate optional personality check (Settings only) — independent of
  // the Blueprint Interview / learning-style profile above.
  const [showPersonalityQuiz, setShowPersonalityQuiz] = useState(false);
  const [personalityProfile, setPersonalityProfile] = useState<PersonalityProfile | null>(getPersonalityProfile);
  const [showPersonalityResult, setShowPersonalityResult] = useState(false);
  const [preloadedPlaylist, setPreloadedPlaylist] = useState<{ primary: Video; fallbacks: Video[]; bridge?: TopicBridge; previousVideoId?: string | null } | null>(null);
  // Which topic's saved-video slot the Videos page is currently showing —
  // set whenever a topic's playlist is launched or its "Saved video" is
  // opened, so each topic keeps its own saved video instead of every topic
  // in a goal sharing one slot (see VideoIntel's activeTopicId).
  const [viewingTopicId, setViewingTopicId] = useState<string | null>(null);

  const [showSettings, setShowSettings] = useState(false);
  // Deep-settings: the full learning-profile report is hidden by default,
  // only rendered when the user explicitly expands it here — see the
  // "Learning Profile Report" section inside the Settings modal below.
  // The whole app now sits behind AuthGate.tsx's per-user login, so the
  // deep report just needs a plain expand/collapse — no separate re-auth.
  const [showFullProfileReport, setShowFullProfileReport] = useState(false);
  const [settingsName, setSettingsName] = useState(userData?.name ?? '');
  const [settingsRole, setSettingsRole] = useState(userData?.role ?? '');
  const [settingsGoal, setSettingsGoal] = useState(userData?.goal ?? '');
  const [regeneratingRoadmap, setRegeneratingRoadmap] = useState(false);
  const [regenerateResult, setRegenerateResult] = useState<'success' | 'error' | null>(null);
  const [settingsLanguage, setSettingsLanguage] = useState(userData?.language ?? '');
  const [shareLearningSignals, setShareLearningSignals] = useState(isSharedLearningEnabled);

  const [showCustomPlaylist, setShowCustomPlaylist] = useState(false);
  const [customTopic, setCustomTopic] = useState('');
  const [customHours, setCustomHours] = useState(0);
  const [customDeadline, setCustomDeadline] = useState('');
  const [customLoading, setCustomLoading] = useState(false);
  const [customError, setCustomError] = useState('');

  // The streak counts STUDY days only (see studyDay.ts) — opening the app no longer marks a day.
  useEffect(() => {
    setStreak(readStudyStreak());
    const onStudyDay = () => {
      setStreak(readStudyStreak());
      // Cross-device streak sync — only fires when a NEW study day is added.
      void pushToCloud('activeDays', readStudyDays());
    };
    window.addEventListener(STUDY_DAY_EVENT, onStudyDay);
    return () => window.removeEventListener(STUDY_DAY_EVENT, onStudyDay);
  }, []);

  useEffect(() => {
    setSettingsName(userData?.name ?? '');
    setSettingsRole(userData?.role ?? '');
    setSettingsGoal(userData?.goal ?? '');
    setSettingsLanguage(userData?.language ?? '');
  }, [userData]);

  const handleQuizComplete = (profile: LearningProfile) => {
    setLearningProfile(profile);
    saveLearningProfile(profile);
    setShowLearningQuiz(false);
  };

  const handleTasteOnboardingComplete = (profile: LearningProfile) => {
    // TasteOnboarding.tsx already persisted this via saveLearningProfile/
    // mergeLearningProfile internally — this just syncs Dashboard's own
    // state so the home page's Learning Style card reflects it immediately.
    setLearningProfile(profile);
  };

  const handleLaunchPlaylist = (payload: { primary: Video; fallbacks: Video[]; bridge?: TopicBridge; previousVideoId?: string | null; topicId: string }) => {
    setPreloadedPlaylist(payload);
    setViewingTopicId(payload.topicId);
    setActivePage('videos');
  };

  // "Saved video" — opens the Videos page WITHOUT a fresh search/playlist
  // handoff, so VideoIntel's own per-goal-per-topic restore just shows
  // whatever was last searched/watched for THIS topic (no new API calls).
  const handleOpenSavedVideo = (topicId: string) => {
    setPreloadedPlaylist(null);
    setViewingTopicId(topicId);
    setActivePage('videos');
  };

  // FIX: Pehle yahan sirf name/role/goal/language/hours bhej rahe the,
  // jisse `deadline` (aur userData ki koi bhi aur field) drop ho rahi thi
  // aur TypeScript sahi tarike se complain kar raha tha (Property 'deadline' is missing).
  // Ab existing userData ko spread karke sirf changed fields override kar rahe hain,
  // isliye deadline jaisi fields safely preserve hoti hain.
  const handleSaveSettings = () => {
    if (!settingsName.trim()) return;
    onUpdateUserData({
      ...(userData ?? { deadline: '' }),
      name: settingsName.trim(),
      role: settingsRole,
      goal: settingsGoal,
      language: settingsLanguage,
      hours: userData?.hours ?? 10,
    });
    setShowSettings(false);
  };

  // Re-runs roadmap generation with current userData + latest learning
  // profile — overwrites the cached roadmap in localStorage. Needed
  // because the roadmap is otherwise only generated ONCE, at onboarding;
  // improvements to generate-roadmap.ts (or a retaken quiz) never reach
  // an already-generated roadmap without this.
  const handleRegenerateRoadmap = async () => {
    setRegeneratingRoadmap(true);
    setRegenerateResult(null);
    const success = await onRegenerateRoadmap();
    setRegenerateResult(success ? 'success' : 'error');
    setRegeneratingRoadmap(false);
  };

  const buildBlueprint = (): Blueprint | null => {
    const profile = getLearningProfile();
    if (!profile || !userData) return null;
    // Same fix as Roadmap.tsx's handleWatchVideos: use the ACTIVE goal's
    // own title, not the single global userData.goal — otherwise the
    // free-text video search hands the AI query-expander whichever goal
    // was onboarded with FIRST (could be a completely different subject
    // than whatever goal tab the learner currently has open).
    const activeGoalTitle = goals.find((g) => g.id === activeGoalId)?.title ?? userData.goal;
    return {
      role: userData.role,
      goal: activeGoalTitle,
      language: userData.language,
      hours: userData.hours,
      style: {
        pace: profile.pace,
        practical: profile.theoryVsPractical,
        depth: profile.depth,
        structure: profile.structureNeed,
        storytelling: profile.storytelling,
        languageComplexity: profile.languageComplexity,
      },
    };
  };

  const handleCustomPlaylist = async () => {
    const trimmed = customTopic.trim();
    if (!trimmed) {
      setCustomError('Enter a topic first');
      return;
    }

    const profile = getLearningProfile();
    if (!profile) {
      setCustomError('Complete the Learning Style Quiz first.');
      return;
    }

    setCustomError('');
    setCustomLoading(true);

    if (customHours || customDeadline) {
      try {
        localStorage.setItem(
          TOPIC_TIMING_STORAGE_KEY,
          JSON.stringify({ topic: trimmed, hours: customHours, deadline: customDeadline })
        );
      } catch {
        // non-fatal
      }
    }

    const blueprint = buildBlueprint();
    let queries: string[] = [trimmed];
    let searchHint = `User-defined learning session for: ${trimmed}`;

    if (blueprint) {
      try {
        const expansion = await expandSearchQuery(trimmed, blueprint);
        if (expansion?.queries && expansion.queries.length > 0) {
          queries = expansion.queries;
          searchHint = expansion.searchHint ?? searchHint;
        }
      } catch {
        // Expansion failed - use literal query
      }
    }

    const topicIdHash = trimmed
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .slice(0, 40);

    const adhocTopic: Topic = {
      id: `custom-${topicIdHash}`,
      title: trimmed,
      description: searchHint,
      status: 'learning',
      estimatedTime: '-',
      difficulty: 'Beginner',
      why: { learn: '', connect: '', system: '', risk: '' },
      topicKeywords: queries.map((q) => q.toLowerCase()),
    };

    try {
      const candidates = await buildCandidatePoolForConcept(adhocTopic, queries, userData?.language);
      if (candidates.length === 0) {
        setCustomError('No video found. Try different words.');
        return;
      }

      const result = selectPlaylistForConcept(candidates, profile, undefined);
      if (!result) {
        setCustomError('Playlist could not be built, please try again.');
        return;
      }

      handleLaunchPlaylist({
        primary: analyzedVideoToVideo(result.primary),
        fallbacks: result.fallbacks.map(analyzedVideoToVideo),
        topicId: adhocTopic.id,
      });
      setShowCustomPlaylist(false);
      setCustomTopic('');
      setCustomHours(0);
      setCustomDeadline('');
    } catch (err: any) {
      setCustomError(err.message || 'Something went wrong.');
    } finally {
      setCustomLoading(false);
    }
  };

  if (showPersonalityQuiz) {
    return (
      <Suspense fallback={<PageLoading />}>
        <PersonalityQuiz
          onComplete={(p) => {
            savePersonalityProfile(p);
            setPersonalityProfile(p);
          }}
          onClose={() => setShowPersonalityQuiz(false)}
        />
      </Suspense>
    );
  }

  if (showLearningQuiz) {
    return (
      <Suspense fallback={<PageLoading />}>
        <BlueprintInterview
          onComplete={handleQuizComplete}
          onClose={() => setShowLearningQuiz(false)}
        />
      </Suspense>
    );
  }

  if (showTasteOnboarding) {
    return (
      <Suspense fallback={<PageLoading />}>
        <TasteOnboarding
          onComplete={handleTasteOnboardingComplete}
          onClose={() => setShowTasteOnboarding(false)}
        />
      </Suspense>
    );
  }

  const displayName = userData?.name?.trim() || t.dashboard.home.learnerFallback;
  const onHome = activePage === 'dashboard';
  const homeRoadmap = getRoadmapData(onHome ? activeGoalId : null); // null = built-in fallback, no storage read
  const currentTopic = getCurrentTopic(homeRoadmap);
  const revisionItems = onHome ? getRevisionDataForGoals(t.revisionTasks, goals) : [];
  const revisionStats = getRevisionStats(revisionItems);

  // ---------- Old Home helpers (restored from f093b36) ----------
  const sidebarItems: { id: DashboardPageId; label: string }[] = [
    { id: 'dashboard', label: t.dashboard.sidebar.home },
    { id: 'roadmap', label: t.dashboard.sidebar.roadmap },
    { id: 'revision', label: t.dashboard.sidebar.revision },
    { id: 'notes', label: t.dashboard.sidebar.notes },
    { id: 'test', label: t.dashboard.sidebar.test },
    { id: 'videos', label: t.dashboard.sidebar.videos },
    { id: 'mentor', label: t.dashboard.sidebar.mentor },
    { id: 'progress', label: t.dashboard.sidebar.progress },
    { id: 'research', label: t.dashboard.sidebar.research },
    { id: 'dictionary', label: t.dashboard.sidebar.dictionary },
    { id: 'current-affairs', label: t.dashboard.sidebar.currentAffairs },
  ];
  const hasLearningProfile = learningProfile !== null;
  const hasRoadmap = goals.length > 0;
  const hasWatchedVideo = getEngagementSessions().length > 0;
  const onboardingSteps = [
    { done: hasLearningProfile, title: t.dashboard.checklist.steps[0].title, subtitle: t.dashboard.checklist.steps[0].subtitle, action: () => setShowLearningQuiz(true), cta: t.dashboard.checklist.steps[0].cta },
    { done: hasRoadmap, title: t.dashboard.checklist.steps[1].title, subtitle: t.dashboard.checklist.steps[1].subtitle, action: () => setActivePage('roadmap'), cta: t.dashboard.checklist.steps[1].cta },
    { done: hasWatchedVideo, title: t.dashboard.checklist.steps[2].title, subtitle: t.dashboard.checklist.steps[2].subtitle, action: () => setActivePage('videos'), cta: t.dashboard.checklist.steps[2].cta },
  ];
  const showOnboardingChecklist = onboardingSteps.some((st) => !st.done);
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 5) return t.dashboard.greeting.night;
    if (hour < 12) return t.dashboard.greeting.morning;
    if (hour < 17) return t.dashboard.greeting.afternoon;
    if (hour < 21) return t.dashboard.greeting.evening;
    return t.dashboard.greeting.night;
  };
  const statsCards = [
    {
      title: t.dashboard.home.statsCards.goal,
      value: currentTopic ? currentTopic.title : t.dashboard.home.statsCards.pickTopic,
      subtitle: currentTopic ? `${currentTopic.estimatedTime} - ${currentTopic.difficulty}` : t.dashboard.home.statsCards.openRoadmap,
      icon: 'target',
      onClick: () => setActivePage('roadmap'),
    },
    {
      title: t.dashboard.home.statsCards.revision,
      value: format(t.dashboard.home.statsCards.dueSuffix, revisionStats.dueToday + revisionStats.overdue),
      subtitle: revisionStats.overdue > 0 ? format(t.dashboard.home.statsCards.overdueSuffix, revisionStats.overdue) : t.dashboard.home.statsCards.caughtUp,
      icon: 'refresh',
      onClick: () => setActivePage('revision'),
    },
    {
      title: t.dashboard.home.statsCards.streak,
      value: `${streak} ${streak === 1 ? t.dashboard.home.statsCards.day : t.dashboard.home.statsCards.days}`,
      subtitle: streak > 0 ? t.dashboard.home.statsCards.keepGoing : t.dashboard.home.statsCards.startToday,
      icon: 'streak',
      onClick: () => setActivePage('progress'),
    },
  ];
  const STAT_ICONS = { target: Target, refresh: RotateCcw, streak: Flame } as const;
  const LOGIN_ONLY: DashboardPageId[] = ['roadmap', 'revision', 'notes', 'test', 'mentor', 'progress', 'research', 'current-affairs'];
  const navState = (id: DashboardPageId) => {
    const authLocked = isGuest && LOGIN_ONLY.includes(id);
    const roadmapLocked = ['revision', 'notes', 'videos', 'progress'].includes(id) && !hasRoadmap && !(isGuest && id === 'videos');
    return { authLocked, roadmapLocked, isLocked: authLocked || roadmapLocked };
  };
  const selectNav = (id: DashboardPageId, label: string) => {
    const { authLocked, roadmapLocked } = navState(id);
    if (authLocked) { openSignIn(label); return; }
    setActivePage(roadmapLocked ? 'roadmap' : id);
  };

  const config = pageConfigs[activePage];
  const isHome = activePage === 'dashboard';
  return (
    <div className={`learning-light-ui min-h-dvh ${theme === "light" ? "bg-[#f4f6ff] text-[#0b132b]" : "bg-[#080d19] text-white"}`}>
      {/* One shared, safe-area-aware top bar for every screen. */}
      {/* Home has its own header (greeting, Sign in, Settings). */}
      {!isHome && <TopControls showBack onBack={goBack} hidden={immersive || barScrollHidden} />}

      <div ref={pageScrollRef} className={`min-h-dvh min-w-0 overflow-auto ${isHome ? "pt-[env(safe-area-inset-top)]" : noteOpen && immersive ? "pt-[env(safe-area-inset-top)]" : "pt-[calc(4.5rem+env(safe-area-inset-top))]"} ${immersive ? "" : "pb-[calc(4rem+env(safe-area-inset-bottom))]"}`}>

        <Suspense fallback={<PageLoading />}>
          <motion.div
            key={activePage}
            initial={prefersReducedMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: prefersReducedMotion ? 0 : 0.16, ease: 'easeOut' }}
            className="page-content-transition min-w-0"
          >
        {activePage === 'dashboard' && (
          <>
            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.4 }}
              className="border-b border-gray-200 dark:border-white/10 px-4 md:px-8 py-2 md:py-6 flex justify-between items-center gap-3"
            >
              <h2 className="text-lg md:text-2xl font-bold truncate">
                {getGreeting()},{' '}
                <span className="bg-gradient-to-r from-purple-500 via-pink-500 to-orange-400 bg-clip-text text-transparent">
                  {displayName}
                </span>
              </h2>
              <div className="flex items-center gap-2 flex-shrink-0">
                <SignInButton className="px-3 md:px-4 py-2 rounded-full bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white text-sm font-semibold hover:opacity-90 transition" />
                <button
                  onClick={() => { setShowSettings(true); setShowFullProfileReport(false); }}
                  aria-label={t.settingsModal.title}
                  className="w-10 h-10 md:w-auto md:h-auto md:px-4 md:py-2 rounded-full flex items-center justify-center gap-2 hover:bg-gray-100 dark:hover:bg-white/10 transition"
                >
                  <SettingsIcon className="w-[21px] h-[21px] md:w-4 md:h-4" strokeWidth={1.75} />
                  <span className="hidden md:inline">{t.settingsModal.title}</span>
                </button>
              </div>
            </motion.div>
          <div className="p-4 md:p-8 flex flex-col gap-4 md:gap-6">
            <button
              type="button"
              onClick={() => setActivePage('revision')}
              className="flex w-full items-center gap-3 rounded-2xl border border-amber-200/70 bg-amber-50/80 px-4 py-3 text-left transition hover:border-amber-300 hover:bg-amber-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 dark:border-amber-300/15 dark:bg-amber-400/[0.06] dark:hover:bg-amber-400/[0.1]"
              aria-label={`Open revision: ${revisionStats.dueToday} due today, ${revisionStats.overdue} overdue`}
            >
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-700 dark:bg-amber-300/10 dark:text-amber-300">
                <RotateCcw className="h-[18px] w-[18px]" strokeWidth={1.9} />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-gray-900 dark:text-white">Revision</span>
                <span className="mt-0.5 block text-xs text-gray-600 dark:text-white/55">
                  {revisionStats.overdue > 0 ? `${revisionStats.overdue} overdue` : 'Stay consistent with your reviews'}
                  {revisionStats.dueToday > 0 ? ` · ${revisionStats.dueToday} due today` : ''}
                </span>
              </span>
              <span className="shrink-0 rounded-full bg-amber-200/70 px-3 py-1.5 text-xs font-semibold text-amber-900 dark:bg-amber-300/10 dark:text-amber-200">
                Review <ChevronRight className="ml-1 inline h-3.5 w-3.5" />
              </span>
            </button>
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
                  onClick={() => setActivePage(currentTopic ? 'videos' : 'roadmap')}
                  className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-2xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(79,70,229,0.25)] transition hover:bg-indigo-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400 focus-visible:ring-offset-2 focus-visible:ring-offset-white active:scale-[0.98] dark:bg-indigo-500 dark:hover:bg-indigo-400 dark:focus-visible:ring-offset-[#17171f] sm:w-auto"
                >
                  {t.dashboard.home.suggestion.watchCta}
                  <ChevronRight className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>
              <div className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                {[
                  { id: 'roadmap' as DashboardPageId, icon: Target, hint: statsCards[0].subtitle },
                  { id: 'mentor' as DashboardPageId, icon: Film, hint: t.dashboard.sidebar.mentor },
                  { id: 'test' as DashboardPageId, icon: ClipboardCheck, hint: t.dashboard.sidebar.test },
                ].map((shortcut) => {
                  const item = sidebarItems.find((entry) => entry.id === shortcut.id);
                  const locked = navState(shortcut.id).isLocked;
                  const ShortcutIcon = shortcut.icon;
                  return (
                    <button
                      key={shortcut.id}
                      type="button"
                      onClick={() => item && selectNav(item.id, item.label)}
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

            <WelcomeBack goals={goals} revisionTasks={t.revisionTasks} onOpen={setActivePage} />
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
              onClick={() => setActivePage('videos')}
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
                  onClick={() => setShowLearningQuiz(true)}
                  className="px-4 py-2 rounded-full border border-gray-300 dark:border-white/20 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition-colors"
                >
                  {learningProfile ? t.dashboard.home.learningStyleCard.retakeCta : t.dashboard.home.learningStyleCard.startCta}
                </button>
                <button
                  onClick={() => setShowTasteOnboarding(true)}
                  className="flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline"
                >
                  <Film className="w-4 h-4" strokeWidth={1.75} />
                  {t.dashboard.home.learningStyleCard.analyzeVideosCta}
                </button>
              </div>
            </section>
          </div>
          </>
        )}

        {activePage === 'roadmap' && (
          <Roadmap
            key={`${roadmapVersion}-${activeGoalId}`}
            userData={userData}
            onLaunchPlaylist={handleLaunchPlaylist}
            onOpenSavedVideo={handleOpenSavedVideo}
            onGenerateForSubject={onGenerateForSubject}
            lastRoadmapError={lastRoadmapError}
            goals={goals}
            activeGoalId={activeGoalId}
            onAddGoal={onAddGoal}
            onEndGoal={onEndGoal}
            onSwitchGoal={onSwitchGoal}
          />
        )}
        {activePage === 'revision' && <Revision goals={goals} />}
        {activePage === 'mentor' && <Mentor />}
        {activePage === 'notes' && <Notes />}
        {activePage === 'test' && <Test />}
        {activePage === 'progress' && <Progress goals={goals} />}
        {activePage === 'research' && <Research />}
        {activePage === 'dictionary' && <Dictionary />}
        {activePage === 'current-affairs' && <CurrentAffairs />}

        {config && (
          <PagePlaceholder
            title={config.title}
            description={config.description}
            icon={config.icon}
            features={config.features}
            status={config.status}
          />
        )}
          </motion.div>
        </Suspense>

        {/* Videos stays mounted (hidden) while a video plays in the floating mini player,
            so watch-tracking continues and coming back restores the exact screen. */}
        {(activePage === 'videos' || videoAlive) && (
          <div className={activePage === 'videos' ? 'relative min-w-0' : 'hidden'} aria-hidden={activePage !== 'videos'}>
            <Suspense fallback={activePage === 'videos' ? <PageLoading /> : null}>
              <VideoIntel
                initialPlaylist={preloadedPlaylist}
                activeGoalId={activeGoalId}
                activeTopicId={viewingTopicId}
                allGoalIds={goals.filter((g) => g.status === 'active').map((g) => g.id)}
              />
            </Suspense>
          </div>
        )}
      </div>

      <BottomNav
        items={sidebarItems.map((i) => ({ id: i.id, label: i.label, locked: navState(i.id).isLocked }))}
        activeId={activePage}
        onSelect={(id) => {
          const item = sidebarItems.find((i) => i.id === id);
          if (item) selectNav(item.id, item.label);
        }}
      />
      <PlayerHost
        onBack={goBack}
        onExpand={() => {
          if (activePage === 'videos') getDockSlot()?.scrollIntoView({ behavior: 'smooth', block: 'center' });
          else setActivePage('videos');
        }}
      />

      {/* === Settings Modal === */}
      <AnimatePresence>
        {showSettings && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-end sm:items-center justify-center p-0 sm:p-4"
            onClick={() => setShowSettings(false)}
          >
            <motion.div
              initial={prefersReducedMotion ? false : { y: 48, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={prefersReducedMotion ? { opacity: 0 } : { y: 48, opacity: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 36 }}
              className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 rounded-t-3xl sm:rounded-3xl max-w-md w-full max-h-[92dvh] sm:max-h-[85dvh] overflow-auto overscroll-contain text-black dark:text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200 dark:border-white/5 flex items-center justify-between">
                <h2 className="text-xl font-bold">{t.settingsModal.title}</h2>
                <button
                  onClick={() => setShowSettings(false)}
                  className="w-8 h-8 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/10 transition"
                >
                  X
                </button>
              </div>

              <div className="p-6 space-y-6">
                <div className="flex items-center justify-between p-4 rounded-2xl border border-gray-200 dark:border-white/10">
                  <span className="text-sm font-medium">{t.settingsModal.theme}</span>
                  <button
                    onClick={toggleTheme}
                    className={`relative w-14 h-8 rounded-full transition-colors ${theme === 'light' ? 'bg-black' : 'bg-gray-300'}`}
                  >
                    <span className={`absolute top-1 w-6 h-6 rounded-full bg-white transition-transform ${theme === 'light' ? 'translate-x-7' : 'translate-x-1'}`} />
                  </button>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2">{t.settingsModal.nameLabel}</label>
                  <input
                    type="text"
                    value={settingsName}
                    onChange={(e) => setSettingsName(e.target.value)}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-2.5 focus:outline-none focus:border-purple-500/50"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2">{t.settingsModal.roleLabel}</label>
                  <div className="flex flex-wrap gap-2">
                    {roleOptions.map((r) => (
                      <button
                        key={r}
                        onClick={() => setSettingsRole(r)}
                        className={`px-3 py-1.5 rounded-full text-xs border transition ${settingsRole === r ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent' : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'}`}
                      >
                        {t.onboarding.roles[r]}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2">{t.settingsModal.topicLabel}</label>
                  <input
                    type="text"
                    value={settingsGoal}
                    onChange={(e) => setSettingsGoal(e.target.value)}
                    placeholder={t.settingsModal.topicPlaceholder}
                    className="w-full px-3 py-2 rounded-lg text-sm border border-gray-200 dark:border-white/10 bg-transparent focus:outline-none focus:border-black dark:focus:border-white"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2">{t.settingsModal.languageLabel}</label>
                  <div className="flex flex-wrap gap-2">
                    {languageOptions.map((l) => (
                      <button
                        key={l}
                        onClick={() => setSettingsLanguage(l)}
                        className={`px-3 py-1.5 rounded-full text-xs border transition ${settingsLanguage === l ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent' : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'}`}
                      >
                        {t.onboarding.languages[l]}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2 mt-4">{t.settingsModal.roadmapSection.label}</label>
                  <p className="text-xs text-gray-400 dark:text-white/40 mb-3">
                    {t.settingsModal.roadmapSection.hint}
                  </p>
                  <button
                    onClick={handleRegenerateRoadmap}
                    disabled={regeneratingRoadmap || !userData}
                    className="w-full py-2.5 rounded-xl border border-gray-300 dark:border-white/10 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition disabled:opacity-40"
                  >
                    {regeneratingRoadmap ? t.settingsModal.roadmapSection.regeneratingCta : t.settingsModal.roadmapSection.regenerateCta}
                  </button>
                  {regenerateResult === 'success' && (
                    <p className="text-xs text-green-600 dark:text-green-400 mt-2">{t.settingsModal.roadmapSection.successMsg}</p>
                  )}
                  {regenerateResult === 'error' && (
                    <p className="text-xs text-red-500 dark:text-red-400 mt-2">{t.settingsModal.roadmapSection.errorMsg}</p>
                  )}
                </div>

                {/* Deep setting — the full learning-profile report lives here,
                    not on the home page. Collapsed by default; only renders
                    when the user explicitly taps to view it. */}
                {learningProfile && (
                  <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                    <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2 mt-4">
                      {t.settingsModal.learningProfileSection.label}
                    </label>
                    <p className="text-xs text-gray-400 dark:text-white/40 mb-3">
                      {t.settingsModal.learningProfileSection.hint}
                    </p>
                    <button
                      onClick={() => setShowFullProfileReport((v) => !v)}
                      className="w-full py-2.5 rounded-xl border border-gray-300 dark:border-white/10 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition"
                    >
                      {showFullProfileReport ? t.settingsModal.learningProfileSection.hideCta : t.settingsModal.learningProfileSection.viewCta}
                    </button>
                    {showFullProfileReport && (
                      <div className="mt-3">
                        <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs text-gray-500 dark:text-white/60 mb-3">
                          <div>{t.settingsModal.learningProfileSection.dims.pace}: {learningProfile.pace}/10</div>
                          <div>{t.settingsModal.learningProfileSection.dims.practical}: {learningProfile.theoryVsPractical}/10</div>
                          <div>{t.settingsModal.learningProfileSection.dims.structure}: {learningProfile.structureNeed}/10</div>
                          <div>{t.settingsModal.learningProfileSection.dims.depth}: {learningProfile.depth}/10</div>
                          <div>{t.settingsModal.learningProfileSection.dims.language}: {learningProfile.languageComplexity}/10</div>
                          <div>{t.settingsModal.learningProfileSection.dims.storytelling}: {learningProfile.storytelling}/10</div>
                          <div>{t.settingsModal.learningProfileSection.dims.repetition}: {learningProfile.repetitionNeed}/10</div>
                          <div>{t.settingsModal.learningProfileSection.dims.reliability}: {learningProfile.reliabilityScore}%</div>
                        </div>
                        {learningProfile.blueprintReport && (
                          <p className="text-xs text-gray-500 dark:text-white/60 leading-relaxed border-t border-gray-200 dark:border-white/10 pt-3">
                            {learningProfile.blueprintReport}
                          </p>
                        )}
                      </div>
                    )}
                  </div>
                )}

                {/* Shared Learning Intelligence — opt-in, coarse video outcomes only. */}
                <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2 mt-4">
                    Shared Learning Intelligence
                  </label>
                  <p className="text-xs text-gray-400 dark:text-white/40 mb-3 leading-relaxed">
                    Help improve learning recommendations for everyone. If enabled, Learning OS shares only broad video outcomes and optional feedback, revision-recall bands by interval, and question-accuracy bands after 10 scored questions. Your name, email, video titles, question text, answers, topic names, notes, chats, and learning profile are not shared. Group insights appear only after 10 different accounts contribute to that signal.
                  </p>
                  <label className={`flex items-center gap-3 p-3 rounded-xl border border-gray-200 dark:border-white/10 ${isGuest ? 'opacity-50' : 'cursor-pointer'}`}>
                    <input
                      type="checkbox"
                      checked={shareLearningSignals}
                      disabled={isGuest}
                      onChange={(event) => {
                        const enabled = event.target.checked;
                        setShareLearningSignals(enabled);
                        setSharedLearningEnabled(enabled);
                      }}
                      className="h-4 w-4 accent-indigo-600"
                    />
                    <span className="text-sm font-medium">Contribute shared learning signals</span>
                  </label>
                  {isGuest && (
                    <p className="text-xs text-gray-400 dark:text-white/40 mt-2">
                      Sign in with a free account to opt in. You can still view community insights.
                    </p>
                  )}
                  <p className="text-[11px] text-gray-400 dark:text-white/30 mt-2">
                    Turning this off stops future contributions; existing group totals remain. Private markers prevent duplicate counting per signal.
                  </p>
                </div>

                {/* Personality Check — separate optional 20-question screen,
                    opened from here only (not part of the Blueprint Interview). */}
                <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2 mt-4">
                    Personality Check
                  </label>
                  <p className="text-xs text-gray-400 dark:text-white/40 mb-3">
                    20 quick questions (about 5 minutes) on how you study and handle pressure. Optional, and it never changes your learning-style profile.
                  </p>
                  <button
                    onClick={() => setShowPersonalityQuiz(true)}
                    className="w-full py-2.5 rounded-xl border border-gray-300 dark:border-white/10 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition"
                  >
                    {personalityProfile ? 'Retake personality check' : 'Take personality check'}
                  </button>
                  {personalityProfile && (
                    <>
                      <button
                        onClick={() => setShowPersonalityResult((v) => !v)}
                        className="w-full mt-2 py-2.5 rounded-xl border border-gray-300 dark:border-white/10 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition"
                      >
                        {showPersonalityResult ? 'Hide result' : 'View result'}
                      </button>
                      {showPersonalityResult && (
                        <div className="mt-3 space-y-3">
                          <PersonalityReportCard
                            profile={personalityProfile}
                            onReport={(report) => {
                              const updated = { ...personalityProfile, report };
                              savePersonalityProfile(updated);
                              setPersonalityProfile(updated);
                            }}
                          />
                          {(() => {
                            const attempts = getTestAttempts();
                            if (attempts.length === 0) {
                              return (
                                <p className="text-xs text-gray-400 dark:text-white/40">
                                  Take a test in the Test section to see your growth edges here.
                                </p>
                              );
                            }
                            const latest = [...attempts].sort((x, y) => (x.completedAt < y.completedAt ? 1 : -1))[0];
                            const edges = computeGrowthEdges(personalityProfile, analyzeAttempt(latest), analyzeHistory(latest, attempts), getBehaviourStats(t.revisionTasks, goals));
                            return <GrowthEdgesCard edges={edges} hasPersonality />;
                          })()}
                          <button
                            onClick={() => {
                              clearPersonalityProfile();
                              setPersonalityProfile(null);
                              setShowPersonalityResult(false);
                            }}
                            className="w-full py-2 rounded-xl text-xs text-gray-400 dark:text-white/40 hover:text-red-500 dark:hover:text-red-400 transition"
                          >
                            Clear my personality result
                          </button>
                        </div>
                      )}
                    </>
                  )}
                </div>

                {/* Account — sign out lives here now, inside Settings,
                    instead of a floating button on every screen. */}
                <div className="pt-2 border-t border-gray-200 dark:border-white/10">
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2 mt-4">
                    {t.settingsModal.accountSection.label}
                  </label>
                  {isGuest ? (
                    <>
                      <p className="text-xs text-gray-400 dark:text-white/40 mb-3">{t.authPrompt.guestAccountNote}</p>
                      <button
                        onClick={() => { setShowSettings(false); openSignIn(); }}
                        className="w-full py-2.5 rounded-xl bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white text-sm font-semibold hover:opacity-90 transition"
                      >
                        {t.authPrompt.lockedCta}
                      </button>
                    </>
                  ) : (
                    <>
                      <p className="text-xs text-gray-400 dark:text-white/40 mb-3">
                        {format(t.settingsModal.accountSection.signedInAs, getCurrentUser()?.displayName || getCurrentUser()?.email || '')}
                      </p>
                      <button
                        onClick={() => signOutOfApp()}
                        className="w-full py-2.5 rounded-xl border border-gray-300 dark:border-white/10 text-sm font-medium hover:bg-gray-100 dark:hover:bg-white/10 transition"
                      >
                        {t.settingsModal.accountSection.signOutCta}
                      </button>
                    </>
                  )}
                </div>
              </div>

              <div className="sticky bottom-0 bg-white dark:bg-[#0a0a0a] px-6 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))]">
                <button
                  onClick={handleSaveSettings}
                  disabled={!settingsName.trim()}
                  className="w-full px-6 py-3 rounded-full bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white font-semibold text-sm disabled:opacity-40 transition"
                >
                  {t.settingsModal.saveCta}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* === Custom Playlist Modal === */}
      <AnimatePresence>
        {showCustomPlaylist && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => !customLoading && setShowCustomPlaylist(false)}
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-white dark:bg-[#0a0a0a] border border-gray-200 dark:border-white/10 rounded-3xl max-w-xl w-full text-black dark:text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="p-6 border-b border-gray-200 dark:border-white/5 flex items-center justify-between">
                <h2 className="text-xl font-bold">{t.customPlaylistModal.title}</h2>
                <button
                  onClick={() => setShowCustomPlaylist(false)}
                  disabled={customLoading}
                  className="w-8 h-8 rounded-full border border-gray-200 dark:border-white/10 flex items-center justify-center hover:bg-gray-100 dark:hover:bg-white/10 transition disabled:opacity-30 flex-shrink-0"
                >
                  X
                </button>
              </div>

              <div className="p-6 space-y-5">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2">{t.customPlaylistModal.topicLabel}</label>
                  <input
                    type="text"
                    value={customTopic}
                    onChange={(e) => {
                      setCustomTopic(e.target.value);
                      setCustomError('');
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && !customLoading && handleCustomPlaylist()}
                    placeholder={t.customPlaylistModal.topicPlaceholder}
                    autoFocus
                    disabled={customLoading}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-purple-500/50 disabled:opacity-50"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2">{t.customPlaylistModal.hoursLabel}</label>
                  <div className="flex gap-2">
                    {hoursOptions.map((h) => (
                      <button
                        key={h}
                        onClick={() => setCustomHours(h)}
                        disabled={customLoading}
                        className={`flex-1 py-2 rounded-lg text-sm border transition ${customHours === h ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent' : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'}`}
                      >
                        {h}h
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-400 dark:text-white/40 mb-2">{t.customPlaylistModal.deadlineLabel}</label>
                  <div className="flex gap-2">
                    {deadlineOptions.map((d) => (
                      <button
                        key={d.id}
                        onClick={() => setCustomDeadline(d.id)}
                        disabled={customLoading}
                        className={`flex-1 py-2 rounded-lg text-sm border transition ${customDeadline === d.id ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent' : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'}`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>

                {customError && (
                  <div className="p-3 rounded-xl bg-red-500/10 border border-red-500/30 text-red-500 dark:text-red-300 text-sm">
                    {customError}
                  </div>
                )}

                <div className="flex flex-wrap gap-2">
                  <span className="text-xs text-gray-400 dark:text-white/40 mr-1 self-center">{t.customPlaylistModal.quickLabel}</span>
                  {(getRoadmapData(activeGoalId)?.children ?? [])
                    .filter((topic) => topic.status !== 'locked')
                    .slice(0, 6)
                    .map((topic) => (
                    <button
                      key={topic.id}
                      onClick={() => {
                        setCustomTopic(topic.title);
                        setCustomError('');
                      }}
                      disabled={customLoading}
                      className="px-3 py-1 border border-gray-200 dark:border-white/10 rounded-full text-xs hover:bg-gray-100 dark:hover:bg-white/10 transition disabled:opacity-50"
                    >
                      {topic.title}
                    </button>
                  ))}
                </div>

                {customLoading && (
                  <div className="p-4 rounded-xl border border-gray-200 dark:border-white/10 text-sm">
                    <div className="flex items-center gap-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-gray-400 dark:bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '0ms' }} />
                        <span className="w-2 h-2 bg-gray-400 dark:bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '150ms' }} />
                        <span className="w-2 h-2 bg-gray-400 dark:bg-white/60 rounded-full animate-bounce" style={{ animationDelay: '300ms' }} />
                      </div>
                      <span>{t.customPlaylistModal.loadingCta}</span>
                    </div>
                  </div>
                )}

                {!learningProfile && !customLoading && (
                  <p className="text-xs text-yellow-600 dark:text-yellow-300">{t.customPlaylistModal.noProfileHint}</p>
                )}
              </div>

              <div className="p-6 pt-0">
                <button
                  onClick={handleCustomPlaylist}
                  disabled={customLoading || !customTopic.trim()}
                  className="w-full px-6 py-3 rounded-full bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white disabled:opacity-40 font-semibold transition"
                >
                  {customLoading ? t.customPlaylistModal.generatingCta : t.customPlaylistModal.generateCta}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </div>
  );
}

export default function Dashboard(props: DashboardProps) {
  return <DashboardInner {...props} />;
}