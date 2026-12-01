import { useState, useRef, useEffect } from 'react';
import { Spinner } from './Spinner';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Play, CheckCircle, ThumbsUp, ThumbsDown, SkipForward, MessageCircle, Link2, Maximize2, X as CloseIcon } from 'lucide-react';
import type { Video, VideoWatchData, WatchHistoryEntry, EngagementSession, FeedbackValue, Topic, TopicBridge } from './types';
import { withComputedSignal } from './engagementScoring';
import { upsertEngagementSession } from './engagementStore';
import RecallCheck from './RecallCheck';
import RevisionAddButton from './RevisionAddButton';
import { getLearningProfile } from './learningProfileStore';
import { maybeUpdateProfileFromEngagement } from './implicitProfileUpdate';
import { getRoadmapData, saveRoadmapData, findTopicById } from './roadmapData';
import { useNavigate } from 'react-router-dom';
import { MENTOR_PREFILL_KEY } from './mentorPrefill';
import Notes from './Notes';
import Research from './Research';
import HintBubble from './HintBubble';
import { getCachedConnectorFacts } from './conceptVideoPool';
import { useOnborda } from './OnbordaContext';
import { hasSeenTour, markTourSeen } from './tourStore';
import { useTranslation } from './i18n/LanguageContext';
import { format } from './i18n/format';
import { authFetch } from './apiFetch';
import { pullSharedSearch, pushSharedSearch } from './sharedVideoCache';

declare global {
  interface Window {
    YT: any;
    onYouTubeIframeAPIReady: () => void;
  }
}

const WATCH_HISTORY_STORAGE_KEY = 'video_watch_history';
const SEEK_FORWARD_THRESHOLD_SECONDS = 3;
// Persists searchQuery + results + selectedVideo across tab switches AND
// across full site visits — localStorage (not sessionStorage), because
// users expect their last search/video to still be there after closing
// the browser and coming back later, not just within the same tab session.
// Fixes: VideoIntel is conditionally mounted/unmounted by Dashboard's
// activePage switch (and sessionStorage was wiped on tab/browser close),
// so the same search had to be redone every time the user left and
// returned to the "video" tab, or left the site entirely.
const SEARCH_STATE_STORAGE_KEY = 'video_intel_search_state';

/** Per-goal + per-topic key — without the topic part, switching topics
 *  within the SAME goal (e.g. Step 2 -> Step 3) shared one storage slot,
 *  so Step 3's saved video silently overwrote/looked like Step 2's saved
 *  video (and vice versa). `topicId` undefined = the general/typed-search
 *  slot used outside the roadmap flow (Videos page opened directly). */
function getSearchStateKey(goalId: string | undefined, topicId: string | undefined): string {
  return `${SEARCH_STATE_STORAGE_KEY}:${goalId ?? 'primary'}:${topicId ?? 'general'}`;
}

/** Whether this specific topic (within this goal) has a previously
 *  watched/selected video saved — used by Roadmap.tsx to decide whether to
 *  show a "Saved video" button for THAT topic. Read-only, safe to call
 *  outside VideoIntel. */
export function hasSavedVideoForTopic(goalId: string | undefined, topicId: string): boolean {
  try {
    const saved = localStorage.getItem(getSearchStateKey(goalId, topicId));
    if (!saved) return false;
    const parsed = JSON.parse(saved) as PersistedSearchState;
    return !!parsed.selectedVideoId;
  } catch {
    return false;
  }
}

/** The actual videoId a learner watched/selected for this topic, if any —
 *  used by Roadmap.tsx to verify a bridge against the PREVIOUS topic's
 *  real watched video (via conceptVideoPool.ts's getCachedConnectorFacts,
 *  keyed by this same videoId) instead of just its title. */
export function getSavedVideoIdForTopic(goalId: string | undefined, topicId: string): string | null {
  try {
    const saved = localStorage.getItem(getSearchStateKey(goalId, topicId));
    if (!saved) return null;
    const parsed = JSON.parse(saved) as PersistedSearchState;
    return parsed.selectedVideoId ?? null;
  } catch {
    return null;
  }
}

interface PersistedSearchState {
  searchQuery: string;
  videos: Video[];
  selectedVideoId: string | null;
  nextPageToken: string | null;
}

// Below this watch percentage, we don't treat the session as meaningful
// engagement with a topic at all — no status change happens.
const LOCKED_TO_LEARNING_THRESHOLD = 70;
// Above this, a topic already in progress is considered strongly engaged
// enough to mark as completed.
const LEARNING_TO_COMPLETED_THRESHOLD = 85;

/**
 * Simple, rule-based (no AI call) match between a watched video's title
 * and a roadmap topic's `topicKeywords`, updating locked/learning topics
 * in the saved roadmap based on watch percentage.
 *
 * Checks EVERY given goal's roadmap (not just the goal tab that happens to
 * be selected right now) and applies the update to whichever one actually
 * has a matching topic. This matters because a learner can watch a video
 * for Goal B's topic while Goal A's tab is still the one they last had
 * open on the Roadmap page — without this, that watch would silently be
 * checked only against Goal A, find no keyword match, and do nothing,
 * leaving Goal B's step permanently stuck "in progress".
 */
function updateRoadmapFromWatch(goalIds: (string | undefined)[], videoTitle: string, watchPercentage: number) {
  if (watchPercentage < LOCKED_TO_LEARNING_THRESHOLD) return;

  for (const goalId of goalIds) {
    try {
      const roadmap = getRoadmapData(goalId);
      if (!roadmap?.children?.length) continue;

      const normalizedTitle = videoTitle.toLowerCase();
      const hasKeywordMatch = roadmap.children.some((topic) =>
        (topic.topicKeywords ?? []).some((kw) => normalizedTitle.includes(kw.toLowerCase()))
      );
      if (!hasKeywordMatch) continue; // this goal's topics don't mention this video — try the next goal

      let changed = false;
      let justCompletedIndex = -1;

      const updatedChildren = roadmap.children.map((topic, index) => {
        if (topic.status !== 'locked' && topic.status !== 'learning') return topic;

        const keywords = topic.topicKeywords ?? [];
        if (keywords.length === 0) return topic;

        const isMatch = keywords.some((kw) => normalizedTitle.includes(kw.toLowerCase()));
        if (!isMatch) return topic;

        if (topic.status === 'locked') {
          changed = true;
          return { ...topic, status: 'learning' as const, learningStartedAt: new Date().toISOString() };
        }

        if (topic.status === 'learning' && watchPercentage >= LEARNING_TO_COMPLETED_THRESHOLD) {
          changed = true;
          justCompletedIndex = index;
          return { ...topic, status: 'completed' as const };
        }

        return topic;
      });

      // Sequential unlock: as soon as a topic is completed, open up the next
      // still-locked topic so the user isn't stuck unable to open it to find
      // a video for it (locked topics can't be opened from the roadmap UI).
      if (justCompletedIndex !== -1) {
        for (let i = justCompletedIndex + 1; i < updatedChildren.length; i++) {
          if (updatedChildren[i].status === 'locked') {
            updatedChildren[i] = {
              ...updatedChildren[i],
              status: 'learning' as const,
              learningStartedAt: new Date().toISOString(),
            };
            changed = true;
            break;
          }
        }
      }

      if (changed) {
        const updatedRoadmap: Topic = { ...roadmap, children: updatedChildren };
        saveRoadmapData(goalId, updatedRoadmap);
      }
      return; // matched (and handled) against this goal — don't also apply to others
    } catch {
      // Corrupted roadmap data in storage for this goal — try the next one.
    }
  }
}

/**
 * Read-only lookup: given a watched video's title, find which roadmap
 * Topic.id it matches (via the same topicKeywords used by
 * updateRoadmapFromWatch), regardless of that topic's current status.
 * Checks every given goal and returns the first match. Used to stamp
 * EngagementSession.conceptId so PlaylistBuilder can do concept-based
 * reranking. Returns undefined if no roadmap or no match — never throws,
 * never mutates storage.
 */
function findMatchingTopicId(goalIds: (string | undefined)[], videoTitle: string): string | undefined {
  const normalizedTitle = videoTitle.toLowerCase();
  for (const goalId of goalIds) {
    try {
      const roadmap = getRoadmapData(goalId);
      if (!roadmap?.children?.length) continue;

      for (const topic of roadmap.children) {
        const keywords = topic.topicKeywords ?? [];
        if (keywords.length === 0) continue;
        if (keywords.some((kw) => normalizedTitle.includes(kw.toLowerCase()))) {
          return topic.id;
        }
      }
    } catch {
      // Corrupted roadmap data for this goal — try the next one.
    }
  }
  return undefined;
}

function createEmptySession(video: Video, goalIds: (string | undefined)[]): EngagementSession {
  return {
    id: `${video.id}-${Date.now()}`,
    videoId: video.id,
    userId: 'guest',
    teacherId: video.channelId,
    conceptId: findMatchingTopicId(goalIds, video.title),
    totalDuration: 0,
    watchedSeconds: 0,
    watchPercentage: 0,
    pauseCount: 0,
    seekForwardCount: 0,
    replayCount: 0,
    completed: false,
    timeToFirstPause: null,
    feedback: null,
    signal: 'neutral',
    sessionTimestamp: new Date().toISOString(),
  };
}

interface VideoIntelProps {
  /** Ranked primary + fallback videos handed off from Roadmap's \"Watch videos\"
   *  button (via PlaylistBuilder). When present, auto-loads primary into the player and
   *  populates the left-panel list with primary + fallbacks.
   *  `bridge`, when present, describes how this topic connects to the one the
   *  learner just finished — shown as a banner above the player so the new
   *  video doesn't feel like an unrelated, disconnected clip. */
  initialPlaylist?: { primary: Video; fallbacks: Video[]; bridge?: TopicBridge; previousVideoId?: string | null } | null;
  /** Which goal's roadmap watch-progress (topic status, concept matching)
   *  should be attributed to — the currently open goal tab on Roadmap.
   *  Tried first, but see `allGoalIds` below for why it's not the only one. */
  activeGoalId?: string | null;
  /** Which topic's saved-video slot is currently being viewed — the topic
   *  the learner clicked "Watch videos"/"Saved video" on for. Together with
   *  activeGoalId this keys the saved search/video state (see
   *  getSearchStateKey) so each topic keeps its OWN saved video instead of
   *  all topics in a goal sharing one slot. Undefined/null = general
   *  search slot (Videos page opened directly, not via a specific topic). */
  activeTopicId?: string | null;
  /** Every currently-active goal's id (both slots, if 2 are running). Watch
   *  completion is checked against ALL of these, not just activeGoalId, so
   *  progress is attributed correctly even if the learner watches a video
   *  for Goal B while Goal A's tab is still the one selected on Roadmap. */
  allGoalIds?: string[];
  /** True while the learner is on another page: the player card floats
   *  bottom-right (miniplayer) and the rest of the page stays hidden. The
   *  player's DOM node is never moved, so playback and tracking continue. */
  mini?: boolean;
  /** Miniplayer's expand button — Dashboard takes the learner back to Videos. */
  onMiniExpand?: () => void;
}

export default function VideoIntel({ initialPlaylist, activeGoalId, activeTopicId, allGoalIds, mini, onMiniExpand }: VideoIntelProps = {}) {
  const t = useTranslation();
  const { startOnborda } = useOnborda();
  // Every active goal, active-tab first (checked first so ties resolve in
  // the learner's favor) — deduped in case activeGoalId is also in the list.
  const goalIdsToCheck = Array.from(
    new Set([activeGoalId ?? undefined, ...(allGoalIds ?? [])])
  );
  // YouTube search now goes through /api/youtube — the key
  // used to be `import.meta.env.VITE_YOUTUBE_API_KEY` appended directly
  // to the googleapis.com URL from the browser, which bakes it into the
  // client bundle. It now lives server-side only.
  const [searchQuery, setSearchQuery] = useState('');
  const [videos, setVideos] = useState<Video[]>([]);
  const [loading, setLoading] = useState(false);
  const [loadingMore, setLoadingMore] = useState(false);
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [watchHistory, setWatchHistory] = useState<WatchHistoryEntry[]>([]);
  const [errorMessage, setErrorMessage] = useState('');
  const [showDeepNotes, setShowDeepNotes] = useState(false);
  const navigate = useNavigate();
  const [recallFor, setRecallFor] = useState<string | null>(null); // videoId waiting for its recall check
  // Research panel opens alongside the still-playing video (unlike Deep
  // Notes, which replaces the page) — this is the "research in parallel
  // while watching" flow, so it never touches the video player at all.
  const [showResearch, setShowResearch] = useState(false);
  const [feedbackGiven, setFeedbackGiven] = useState<FeedbackValue>(null);
  // How this handoff's topic connects to the one the learner just finished
  // (see TopicBridge). Set once when a Roadmap "Watch videos" handoff loads,
  // dismissible, and NOT re-shown for fallback/"Next" videos within the same
  // topic — it's a topic-to-topic bridge, not a per-video one.
  const [activeBridge, setActiveBridge] = useState<TopicBridge | null>(null);
  const [watchStats, setWatchStats] = useState({
    watchedDuration: 0,
    totalDuration: 0,
    watchPercentage: 0,
    pauseCount: 0,
    rewindCount: 0,
    playbackSpeed: 1,
  });

  // YouTube's pagination token from the last search for the CURRENT query —
  // lets us fetch the next fresh batch of results instead of re-fetching
  // the same top results (see fetchMoreVideos()). Reset to null whenever a
  // new manual search runs (searchVideos()).
  const nextPageTokenRef = useRef<string | null>(null);

  const playerRef = useRef<any>(null);
  // Miniplayer: X pauses and hides it; coming back to Videos (or picking
  // another video) shows it again.
  const [miniClosed, setMiniClosed] = useState(false);
  useEffect(() => {
    if (!mini) setMiniClosed(false);
  }, [mini]);
  useEffect(() => {
    setMiniClosed(false);
  }, [selectedVideo?.id]);
  const floating = !!mini && !!selectedVideo && !showDeepNotes && !miniClosed;
  // YouTube keeps the callbacks it was created with, so the ENDED handler reads
  // the latest values through refs (kept fresh by the effect below).
  const floatingRef = useRef(false);
  const handleNextVideoRef = useRef<() => Promise<void>>(async () => {});
  const closeMini = () => {
    try {
      playerRef.current?.pauseVideo?.();
    } catch {
      // player not ready — hiding is enough
    }
    setMiniClosed(true);
  };

  // Miniplayer UI: YouTube's own overlays (title, channel, share, "More
  // videos", control bar) are cropped away, so the only controls left are our
  // own centre play button and the bottom seek bar. State is polled from the
  // player (no dependency on YouTube's event closures).
  const [miniUi, setMiniUi] = useState<{ state: number; ratio: number }>({ state: -1, ratio: 0 });
  const miniBarRef = useRef<HTMLDivElement>(null);
  const miniDraggingRef = useRef(false);
  useEffect(() => {
    if (!floating) return;
    const tick = () => {
      const p = playerRef.current;
      if (!p || typeof p.getPlayerState !== 'function') return;
      try {
        const state = p.getPlayerState();
        const dur = p.getDuration?.() ?? 0;
        const cur = p.getCurrentTime?.() ?? 0;
        const ratio = dur > 0 ? Math.min(1, Math.max(0, cur / dur)) : 0;
        setMiniUi((u) =>
          u.state === state && (miniDraggingRef.current || Math.abs(u.ratio - ratio) < 0.002)
            ? u
            : { state, ratio: miniDraggingRef.current ? u.ratio : ratio }
        );
      } catch {
        // player not ready yet
      }
    };
    tick();
    const id = setInterval(tick, 400);
    return () => clearInterval(id);
  }, [floating]);
  const miniPlaying = miniUi.state === 1 || miniUi.state === 3;
  const toggleMiniPlay = () => {
    const p = playerRef.current;
    if (!p) return;
    try {
      if (miniPlaying) {
        p.pauseVideo?.();
      } else {
        if (miniUi.state === 0) p.seekTo?.(0, true);
        p.playVideo?.();
      }
    } catch {
      // player not ready
    }
  };
  const miniRatioFromEvent = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = miniBarRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0) return 0;
    return Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
  };
  const onMiniBarDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    miniDraggingRef.current = true;
    const ratio = miniRatioFromEvent(e);
    setMiniUi((u) => ({ ...u, ratio }));
  };
  const onMiniBarMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!miniDraggingRef.current) return;
    const ratio = miniRatioFromEvent(e);
    setMiniUi((u) => ({ ...u, ratio }));
  };
  const onMiniBarUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!miniDraggingRef.current) return;
    miniDraggingRef.current = false;
    const ratio = miniRatioFromEvent(e);
    const p = playerRef.current;
    try {
      const dur = p?.getDuration?.() ?? 0;
      if (dur > 0) p.seekTo(ratio * dur, true);
    } catch {
      // player not ready
    }
  };
  const watchDataRef = useRef<VideoWatchData>({
    videoId: '',
    title: '',
    watchedDuration: 0,
    totalDuration: 0,
    watchPercentage: 0,
    pauseCount: 0,
    rewindCount: 0,
    playbackSpeed: 1,
  });

  const sessionRef = useRef<EngagementSession | null>(null);
  const playStartTimeRef = useRef<number | null>(null);
  const hasEndedRef = useRef(false);
  const hasSavedProgressRef = useRef<string | null>(null);
  const lastTimeRef = useRef(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (!window.YT || !window.YT.Player) {
      const script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      document.body.appendChild(script);
    }

    try {
      const saved = localStorage.getItem(WATCH_HISTORY_STORAGE_KEY);
      if (saved) setWatchHistory(JSON.parse(saved));
    } catch {
      // Corrupted storage — ignore and start fresh.
    }

    // Restore last search (query + results + selected video) so switching
    // tabs and coming back doesn't force a re-search. A roadmap-handoff
    // playlist (initialPlaylist) always takes priority — that effect below
    // runs after this one and will overwrite this restore when present.
    try {
      const savedSearch = localStorage.getItem(getSearchStateKey(activeGoalId ?? undefined, activeTopicId ?? undefined));
      if (savedSearch) {
        const parsed = JSON.parse(savedSearch) as PersistedSearchState;
        if (parsed.searchQuery) setSearchQuery(parsed.searchQuery);
        if (Array.isArray(parsed.videos) && parsed.videos.length > 0) {
          setVideos(parsed.videos);
          const restoredSelected = parsed.videos.find((v) => v.id === parsed.selectedVideoId) ?? null;
          if (restoredSelected) setSelectedVideo(restoredSelected);
        }
        nextPageTokenRef.current = parsed.nextPageToken ?? null;
      }
    } catch {
      // Corrupted/old-shape storage — ignore and start fresh.
    }

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, []);

  // Re-load (or clear) search state whenever the active goal OR active topic
  // changes — without this, switching topics (even within the same goal,
  // e.g. Step 2 -> Step 3) kept showing whichever topic's search/video was
  // last active, since this component doesn't remount on topic switch.
  const isFirstGoalRenderRef = useRef(true);
  useEffect(() => {
    if (isFirstGoalRenderRef.current) {
      // Already handled by the mount effect above — skip to avoid a
      // redundant double-load on first render.
      isFirstGoalRenderRef.current = false;
      return;
    }
    finalizeAndSaveSession();
    try {
      const savedSearch = localStorage.getItem(getSearchStateKey(activeGoalId ?? undefined, activeTopicId ?? undefined));
      if (savedSearch) {
        const parsed = JSON.parse(savedSearch) as PersistedSearchState;
        setSearchQuery(parsed.searchQuery ?? '');
        setVideos(Array.isArray(parsed.videos) ? parsed.videos : []);
        const restoredSelected = parsed.videos?.find((v) => v.id === parsed.selectedVideoId) ?? null;
        setSelectedVideo(restoredSelected);
        nextPageTokenRef.current = parsed.nextPageToken ?? null;
      } else {
        setSearchQuery('');
        setVideos([]);
        setSelectedVideo(null);
        nextPageTokenRef.current = null;
      }
    } catch {
      setSearchQuery('');
      setVideos([]);
      setSelectedVideo(null);
      nextPageTokenRef.current = null;
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeGoalId, activeTopicId]);

  // Keep localStorage in sync with the current search so it survives both
  // unmount (tab switch) and closing/reopening the site. Skipped while
  // nothing has been searched yet, so we don't overwrite a real saved
  // search with an empty initial state.
  useEffect(() => {
    if (!searchQuery && videos.length === 0) return;
    try {
      const toSave: PersistedSearchState = {
        searchQuery,
        videos,
        selectedVideoId: selectedVideo?.id ?? null,
        nextPageToken: nextPageTokenRef.current,
      };
      localStorage.setItem(getSearchStateKey(activeGoalId ?? undefined, activeTopicId ?? undefined), JSON.stringify(toSave));
    } catch {
      // Storage full/unavailable — non-critical, just skip persisting.
    }
  }, [searchQuery, videos, selectedVideo, activeGoalId, activeTopicId]);

  useEffect(() => {
    return () => {
      finalizeAndSaveSession();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVideo]);

  // Verifies (or re-verifies) the bridge banner against whichever video is
  // ACTUALLY selected — primary or a fallback — instead of always assuming
  // primary. Facts for both videos are already cached for free (see
  // conceptVideoPool.ts's getCachedConnectorFacts, piggybacked onto each
  // video's original analyze-video.ts call), so this is one small
  // fact-vs-fact call, never a transcript re-send. If either side's facts
  // aren't cached, falls back to the original pre-written (unverified)
  // bridge claim — same as before this feature existed.
  const verifyBridgeForVideo = async (video: Video) => {
    const baseBridge = initialPlaylist?.bridge;
    const previousVideoId = initialPlaylist?.previousVideoId;
    setActiveBridge(baseBridge ?? null);
    if (!baseBridge || !previousVideoId) return;

    const previousFacts = getCachedConnectorFacts(previousVideoId);
    const nextFacts = getCachedConnectorFacts(video.id);
    if (!previousFacts || !nextFacts) return; // keep the unverified baseBridge

    try {
      const res = await authFetch('/api/verify-bridge', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          previous: { topicTitle: baseBridge.fromTopicTitle, facts: previousFacts },
          next: { topicTitle: baseBridge.toTopicTitle, facts: nextFacts },
          fallbackConnectText: baseBridge.connectText,
        }),
      });
      if (!res.ok) return;
      const verification = (await res.json()) as { connected: boolean; verifiedConnectText: string | null };
      if (verification.connected && verification.verifiedConnectText) {
        setActiveBridge({ ...baseBridge, connectText: verification.verifiedConnectText, verified: true });
      } else {
        setActiveBridge({ ...baseBridge, verified: false });
      }
    } catch {
      // network/API failure — keep the unverified baseBridge, never block the learner
    }
  };

  // Preload a ranked playlist handed off from Roadmap ("Watch videos").
  // Keyed on the primary video's id so a fresh handoff (even for the same topic
  // revisited later) re-triggers, but re-renders of the parent don't loop this.
  useEffect(() => {
    if (!initialPlaylist?.primary) return;
    finalizeAndSaveSession();
    setVideos([initialPlaylist.primary, ...initialPlaylist.fallbacks]);
    setSelectedVideo(initialPlaylist.primary);
    void verifyBridgeForVideo(initialPlaylist.primary);

    // First time a learner ever gets a 3-video (primary + fallbacks) picker,
    // explain that all 3 teach the SAME concept in different styles — pick
    // one, not all three — before it reads as a bug ("why 3 of the same
    // thing?"). See personalityEngine.ts for why there are always 3.
    if (initialPlaylist.fallbacks.length > 0 && !hasSeenTour('video-picker-intro')) {
      const timer = setTimeout(() => {
        startOnborda('video-picker-intro');
        markTourSeen('video-picker-intro');
      }, 500);
      return () => clearTimeout(timer);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [initialPlaylist?.primary.id]);

  const finalizeAndSaveSession = () => {
    if (!sessionRef.current) return;
    const completeSession = withComputedSignal(sessionRef.current);
    upsertEngagementSession(completeSession);

    // Rolling-window implicit profile update — silent, no UI notification
    // by design (see /areas/learning-os.md). No-ops until enough consistent
    // positive signals exist in the recent window.
    const profile = getLearningProfile();
    if (profile) maybeUpdateProfileFromEngagement(profile);
  };

  useEffect(() => {
    if (!selectedVideo) return;

    intervalRef.current = setInterval(() => {
      if (playerRef.current?.getPlayerState?.() === window.YT?.PlayerState?.PLAYING) {
        const currentTime = playerRef.current.getCurrentTime();
        const duration = playerRef.current.getDuration();
        const speed = watchDataRef.current.playbackSpeed;

        const delta = currentTime - lastTimeRef.current;
        const expectedDelta = speed;

        if (delta < -1) {
          watchDataRef.current.rewindCount += 1;
        } else if (delta > expectedDelta + SEEK_FORWARD_THRESHOLD_SECONDS) {
          if (sessionRef.current) sessionRef.current.seekForwardCount += 1;
        }

        lastTimeRef.current = currentTime;
        watchDataRef.current.watchedDuration = currentTime;
        watchDataRef.current.totalDuration = duration;
        watchDataRef.current.watchPercentage = duration ? (currentTime / duration) * 100 : 0;

        if (sessionRef.current) {
          sessionRef.current.watchedSeconds = currentTime;
          sessionRef.current.totalDuration = duration;
          sessionRef.current.watchPercentage = watchDataRef.current.watchPercentage;
          upsertEngagementSession(withComputedSignal(sessionRef.current));
        }

        setWatchStats({
          watchedDuration: currentTime,
          totalDuration: duration,
          watchPercentage: watchDataRef.current.watchPercentage,
          pauseCount: watchDataRef.current.pauseCount,
          rewindCount: watchDataRef.current.rewindCount,
          playbackSpeed: watchDataRef.current.playbackSpeed,
        });

        // Don't wait for the YouTube 'ended' event to persist progress —
        // it doesn't always fire (tab switch, autoplay blocked, closing the
        // player early, etc). As soon as the completion threshold is
        // crossed, save immediately so roadmap unlock isn't silently lost.
        // Guarded per-video so this only fires once even though the
        // interval keeps ticking above the threshold.
        if (
          watchDataRef.current.watchPercentage >= LEARNING_TO_COMPLETED_THRESHOLD &&
          hasSavedProgressRef.current !== selectedVideo.id
        ) {
          hasSavedProgressRef.current = selectedVideo.id;
          saveWatchData(watchDataRef.current);
        }
      }
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [selectedVideo]);

  const onPlayerReady = (event: any) => {
    if (!selectedVideo) return;
    watchDataRef.current = {
      videoId: selectedVideo.id,
      title: selectedVideo.title,
      watchedDuration: 0,
      totalDuration: event.target.getDuration(),
      watchPercentage: 0,
      pauseCount: 0,
      rewindCount: 0,
      playbackSpeed: 1,
    };
    lastTimeRef.current = 0;
    hasEndedRef.current = false;
    hasSavedProgressRef.current = null;
    playStartTimeRef.current = null;
    sessionRef.current = createEmptySession(selectedVideo, goalIdsToCheck);
    setFeedbackGiven(null);
    upsertEngagementSession(withComputedSignal(sessionRef.current));
  };

  const onPlayerStateChange = (event: any) => {
    const session = sessionRef.current;

    if (event.data === window.YT.PlayerState.PLAYING) {
      if (playStartTimeRef.current === null) {
        playStartTimeRef.current = performance.now();
      }
      if (hasEndedRef.current && session) {
        session.replayCount += 1;
        hasEndedRef.current = false;
        upsertEngagementSession(withComputedSignal(session));
      }
    }

    if (event.data === window.YT.PlayerState.PAUSED) {
      watchDataRef.current.pauseCount += 1;
      if (session) {
        session.pauseCount += 1;
        if (session.timeToFirstPause === null && playStartTimeRef.current !== null) {
          session.timeToFirstPause = Math.round((performance.now() - playStartTimeRef.current) / 1000);
        }
        upsertEngagementSession(withComputedSignal(session));
      }
    }

    if (event.data === window.YT.PlayerState.ENDED) {
      watchDataRef.current.watchPercentage = 100;
      watchDataRef.current.completedAt = new Date();
      hasEndedRef.current = true;
      if (session) {
        session.watchPercentage = 100;
        session.completed = true;
        upsertEngagementSession(withComputedSignal(session));
      }
      saveWatchData(watchDataRef.current);
      // Auto-advance to the next video — same logic as the manual "Next"
      // button (moves within the current batch, or fetches a fresh batch
      // once it's exhausted). If nothing's left, handleNextVideo just
      // surfaces the "no more videos" error and stays on this one.
      // Recall check first (skippable) on the full page — it calls handleNextVideo when done.
      // In the miniplayer the page (and its recall box) is hidden, so nobody could
      // answer it and the next video would never start: advance straight away.
      if (floatingRef.current) {
        void handleNextVideoRef.current();
      } else {
        setRecallFor(selectedVideo?.id ?? null);
      }
    }
  };

  const onPlaybackRateChange = (event: any) => {
    watchDataRef.current.playbackSpeed = event.target.getPlaybackRate();
  };

  const handleFeedback = (value: 'like' | 'dislike') => {
    setFeedbackGiven(value);
    if (sessionRef.current) {
      sessionRef.current.feedback = value;
      upsertEngagementSession(withComputedSignal(sessionRef.current));
    }
  };

  const handleNextVideo = async () => {
    if (!selectedVideo || videos.length === 0) return;
    finalizeAndSaveSession();
    // The bridge connects the PREVIOUS topic to THIS topic's primary video —
    // once the learner moves to a fallback/fresh video within this same
    // topic, it no longer applies.
    setActiveBridge(null);

    const currentIndex = videos.findIndex((v) => v.id === selectedVideo.id);

    // Still videos left in the current batch — just move to the next one.
    if (currentIndex !== -1 && currentIndex < videos.length - 1) {
      setSelectedVideo(videos[currentIndex + 1]);
      return;
    }

    // End of current batch reached — instead of wrapping back to video #1
    // (old behaviour), fetch a FRESH batch for the same query, skipping
    // anything already shown (see fetchMoreVideos()).
    setLoadingMore(true);
    setErrorMessage('');
    try {
      const freshVideos = await fetchMoreVideos();
      if (freshVideos && freshVideos.length > 0) {
        setSelectedVideo(freshVideos[0]);
      } else {
        setErrorMessage(format(t.videos.errors.noMoreVideos, searchQuery));
      }
    } finally {
      setLoadingMore(false);
    }
  };
  useEffect(() => {
    floatingRef.current = floating;
    handleNextVideoRef.current = handleNextVideo;
  });

 const saveWatchData = (data: VideoWatchData) => {
    const score = Math.round(Math.max(0, Math.min(100, data.watchPercentage)));

    const entry: WatchHistoryEntry = {
      videoId: data.videoId,
      title: data.title,
      watchPercentage: Math.round(data.watchPercentage),
      aiScore: score,
    };

    setWatchHistory((prev) => {
      const updated = [entry, ...prev.filter((w) => w.videoId !== entry.videoId)].slice(0, 20);
      localStorage.setItem(WATCH_HISTORY_STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });

    updateRoadmapFromWatch(goalIdsToCheck, data.title, data.watchPercentage);
  };
  

  const searchVideos = async () => {
    if (!searchQuery.trim()) {
      setErrorMessage(t.videos.errors.searchSomethingFirst);
      return;
    }

    setLoading(true);
    setErrorMessage('');
    nextPageTokenRef.current = null; // fresh query — start pagination over

    try {
      // Shared cache first — same search by any earlier user = 0 YouTube quota.
      const searchKey = `search_${searchQuery.trim().toLowerCase().replace(/\s+/g, ' ').slice(0, 150)}`;
      const shared = await pullSharedSearch<Video>(searchKey);
      if (shared) {
        nextPageTokenRef.current = shared.nextPageToken;
        setVideos(shared.items);
        return;
      }

      const res = await authFetch(
        `/api/youtube?maxResults=12&q=${encodeURIComponent(searchQuery)}`
      );
      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error || 'YouTube API error');
      }
      if (!data.items?.length) {
        setErrorMessage(t.videos.errors.noVideosFound);
        setVideos([]);
        return;
      }

      nextPageTokenRef.current = data.nextPageToken ?? null;

      const mapped: Video[] = data.items.map(
        (item: any): Video => ({
          id: item.id.videoId,
          title: item.snippet.title,
          thumbnail: item.snippet.thumbnails?.medium?.url ?? item.snippet.thumbnails?.default?.url,
          channel: item.snippet.channelTitle,
          channelId: item.snippet.channelId,
          views: '—',
          duration: '—',
        })
      );
      setVideos(mapped);
      pushSharedSearch(searchKey, mapped, nextPageTokenRef.current);
    } catch (err: any) {
      setErrorMessage(err.message || t.videos.errors.searchFailed);
      setVideos([]);
    } finally {
      setLoading(false);
    }
  };

  /**
   * Fetches the NEXT page of results for the same searchQuery (using
   * YouTube's pageToken) and appends only videos not already in the
   * current playlist. Called by handleNextVideo() when the current batch
   * runs out, instead of looping back to video #1.
   *
   * Returns the newly-added (deduplicated) videos, or an empty array if
   * nothing new was found (no more pages, or everything came back as a
   * repeat) — caller shows a "no more new videos" message in that case.
   */
  const fetchMoreVideos = async (): Promise<Video[]> => {
    if (!searchQuery.trim()) return [];
    // No more pages for this query — nothing fresh left to fetch.
    if (!nextPageTokenRef.current) return [];

    try {
      const res = await authFetch(
        `/api/youtube?maxResults=12&q=${encodeURIComponent(searchQuery)}&pageToken=${encodeURIComponent(nextPageTokenRef.current)}`
      );
      const data = await res.json();
      if (!res.ok || !data.items?.length) {
        nextPageTokenRef.current = null;
        return [];
      }

      nextPageTokenRef.current = data.nextPageToken ?? null;

      const alreadyShown = new Set(videos.map((v) => v.id));
      const fresh: Video[] = data.items
        .map(
          (item: any): Video => ({
            id: item.id.videoId,
            title: item.snippet.title,
            thumbnail: item.snippet.thumbnails?.medium?.url ?? item.snippet.thumbnails?.default?.url,
            channel: item.snippet.channelTitle,
            channelId: item.snippet.channelId,
            views: '—',
            duration: '—',
          })
        )
        .filter((v: Video) => !alreadyShown.has(v.id));

      if (fresh.length === 0) return [];

      setVideos((prev) => [...prev, ...fresh]);
      return fresh;
    } catch {
      return [];
    }
  };

  const formatTime = (s: number) => {
    if (!s || Number.isNaN(s)) return '0:00';
    const m = Math.floor(s / 60);
    const sec = Math.floor(s % 60);
    return `${m}:${sec.toString().padStart(2, '0')}`;
  };

  // Pulled from the learner's own roadmap topics instead of a fixed generic
  // list — so suggestions are always relevant to what they're actually
  // learning, whatever subject that is. Must scope to the currently active
  // goal — without a goalId this silently fell back to the 'primary' key
  // (whatever roadmap was made first, ever), showing stale/unrelated
  // suggestions once a learner had more than one goal.
  const suggestions = (getRoadmapData(activeGoalId ?? undefined)?.children ?? [])
    .filter((topic) => topic.status !== 'locked')
    .slice(0, 4)
    .map((topic) => topic.title);
  const hasNextVideo = !!selectedVideo;

  return (
    <div className="min-h-dvh text-black dark:text-white">
      {showDeepNotes && selectedVideo ? (
        <div className="p-4 md:p-8">
          <button
            onClick={() => setShowDeepNotes(false)}
            className="mb-6 px-4 py-2 border border-gray-300 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10 rounded-lg font-semibold transition"
          >
            {t.videos.backToVideo}
          </button>
          <Notes videoTitle={selectedVideo.title} videoId={selectedVideo.id} />
        </div>
      ) : (
        <div className="p-4 md:p-8">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-5 md:mb-8">
            <h1 className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">{t.videos.header.title}</h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* LEFT: SEARCH */}
            <div className="lg:col-span-1">
              <div className="flex gap-2 mb-4">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-3 w-5 h-5 text-gray-400 dark:text-white/40" />
                  <input
                    type="text"
                    placeholder={t.videos.searchPlaceholder}
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setErrorMessage('');
                    }}
                    onKeyDown={(e) => e.key === 'Enter' && searchVideos()}
                    className="w-full card border-0 rounded-xl pl-10 pr-4 py-2.5 focus:outline-none focus:ring-2 focus:ring-indigo-400"
                  />
                </div>
                <button
                  onClick={searchVideos}
                  disabled={loading}
                  className="px-5 py-2.5 bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white disabled:opacity-40 rounded-lg font-semibold transition"
                >
                  {loading ? <Spinner size={18} tone="current" /> : t.videos.searchCta}
                </button>
              </div>

              <AnimatePresence>
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="mb-4 border border-gray-300 dark:border-white/20 rounded-lg p-3 text-sm"
                  >
                    {errorMessage}
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="flex flex-wrap gap-2 mb-6">
                {suggestions.map((s) => (
                  <button
                    key={s}
                    onClick={() => setSearchQuery(s)}
                    className="px-3 py-1.5 border border-gray-200 dark:border-white/10 rounded-full text-sm hover:bg-gray-100 dark:hover:bg-white/10 transition"
                  >
                    {s}
                  </button>
                ))}
              </div>

              {videos.length > 1 && (
                <HintBubble id="video-picker" text="3 styles, same topic — pick the one that clicks, you don't need all 3." />
              )}
              <div className="space-y-3 max-h-[600px] overflow-y-auto pr-2">
                {videos.length === 0 ? (
                  <div className="text-center py-8 md:py-12 text-gray-400 dark:text-white/60">
                    <Play className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  </div>
                ) : (
                  videos.map((video, i) => {
                    const watched = watchHistory.find((w) => w.videoId === video.id);
                    return (
                      <motion.div
                        key={video.id}
                        id={i === 0 ? 'onborda-video-primary' : i === 1 ? 'onborda-video-fallback' : undefined}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: i * 0.04 }}
                        onClick={() => {
                          finalizeAndSaveSession();
                          setSelectedVideo(video);
                          // Verify against WHICHEVER video the learner actually
                          // picked — primary or fallback — not always primary.
                          void verifyBridgeForVideo(video);
                        }}
                        className={`p-3 rounded-lg cursor-pointer transition border ${
                          selectedVideo?.id === video.id
                            ? 'border-black dark:border-white bg-gray-50 dark:bg-white/10'
                            : 'border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10'
                        }`}
                      >
                        <div className="flex gap-3">
                          <div className="relative flex-shrink-0">
                            <img src={video.thumbnail} alt="" className="w-20 h-12 rounded object-cover" />
                            {watched && (
                              <CheckCircle className="w-4 h-4 text-black dark:text-white absolute -top-1 -right-1 bg-white dark:bg-black rounded-full" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-sm line-clamp-2">{video.title}</h3>
                            <p className="text-xs text-gray-500 dark:text-white/60">{video.channel}</p>
                            {watched && <span className="text-xs text-gray-500 dark:text-white/60">{format(t.videos.score, watched.aiScore)}</span>}
                          </div>
                        </div>
                      </motion.div>
                    );
                  })
                )}
              </div>
            </div>

            {/* RIGHT: PLAYER */}
            <div className="lg:col-span-2">
              {selectedVideo ? (
                <motion.div key={selectedVideo.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-6">
                  {/* verified === false means Gemini actually checked the two videos'
                      real content and found no genuine connection — showing the
                      original unproven claim in that case would be worse than
                      showing nothing, so it's suppressed rather than displayed
                      softened. verified === undefined ("not checked") still shows
                      normally, same as before this feature existed. Shown for
                      whichever video is actually selected — primary or fallback —
                      since verifyBridgeForVideo now re-checks on every pick. */}
                  {activeBridge && activeBridge.verified !== false && (
                    <div className="flex items-start gap-2 p-4 rounded-xl border border-gray-300 dark:border-white/20 card">
                      <Link2 className="w-4 h-4 flex-shrink-0 mt-0.5" strokeWidth={1.75} />
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 text-xs text-gray-400 dark:text-white/40">
                          <span>{activeBridge.fromTopicTitle}</span>
                          <span>→</span>
                          <span className="text-black dark:text-white font-medium">{activeBridge.toTopicTitle}</span>
                          {activeBridge.verified === true && (
                            <span className="ml-1 text-[10px] px-1.5 py-0.5 rounded-full bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white">
                              {t.videos.verifiedBadge}
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-gray-600 dark:text-white/70 leading-relaxed">{activeBridge.connectText}</p>
                      </div>
                      <button
                        onClick={() => setActiveBridge(null)}
                        className="w-10 h-10 -m-2 flex items-center justify-center text-gray-400 dark:text-white/40 hover:text-black dark:hover:text-white transition flex-shrink-0"
                        aria-label={t.videos.dismissAria}
                      >
                        <CloseIcon className="w-4 h-4" strokeWidth={1.75} />
                      </button>
                    </div>
                  )}
                  <div
                    className={
                      floating
                        ? 'visible pointer-events-auto fixed right-3 bottom-[calc(4rem+env(safe-area-inset-bottom))] z-50 w-[min(20rem,calc(100vw-1.5rem))] overflow-hidden rounded-2xl border border-white/10 bg-black shadow-2xl md:right-5 md:bottom-5'
                        : 'bg-black rounded-2xl overflow-hidden border border-gray-200 dark:border-white/10'
                    }
                  >
                    {floating && (
                      <div className="flex items-center gap-1 bg-[#11111a] px-1 text-white">
                        <button
                          type="button"
                          onClick={onMiniExpand}
                          aria-label={t.videos.miniExpandAria}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition hover:bg-white/10 active:bg-white/15"
                        >
                          <Maximize2 className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                        <p className="min-w-0 flex-1 truncate text-xs font-medium">{selectedVideo.title}</p>
                        <button
                          type="button"
                          onClick={closeMini}
                          aria-label={t.videos.dismissAria}
                          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition hover:bg-white/10 active:bg-white/15"
                        >
                          <CloseIcon className="h-4 w-4" strokeWidth={1.75} />
                        </button>
                      </div>
                    )}
                    <div className={floating ? 'relative aspect-video overflow-hidden bg-black' : ''}>
                      {/* Floating: the iframe is taller than the visible window (96px extra top and
                          bottom) so YouTube's title bar, "More videos" strip and control bar sit in
                          the cropped zones and never show. */}
                      <div className={floating ? 'absolute inset-x-0 -top-24 -bottom-24 [&_iframe]:!h-full [&_iframe]:!w-full' : ''}>
                        <YouTubePlayer
                          videoId={selectedVideo.id}
                          playerRef={playerRef}
                          onReady={onPlayerReady}
                          onStateChange={onPlayerStateChange}
                          onPlaybackRateChange={onPlaybackRateChange}
                          fill={floating}
                        />
                      </div>
                      {floating && (
                        <>
                          <button
                            type="button"
                            onClick={toggleMiniPlay}
                            aria-label={miniPlaying ? t.videos.miniPauseAria : t.videos.miniPlayAria}
                            className={`absolute inset-0 z-10 flex items-center justify-center ${
                              miniUi.state === 1 || miniUi.state === 2 || miniUi.state === 3 ? '' : 'bg-black'
                            }`}
                          >
                            {!miniPlaying && (
                              <span className="flex h-12 w-12 items-center justify-center rounded-full bg-black/60 text-white">
                                <Play className="h-5 w-5 translate-x-px" fill="currentColor" strokeWidth={0} />
                              </span>
                            )}
                          </button>
                          <div
                            ref={miniBarRef}
                            role="slider"
                            aria-label={t.videos.miniSeekAria}
                            aria-valuemin={0}
                            aria-valuemax={100}
                            aria-valuenow={Math.round(miniUi.ratio * 100)}
                            onPointerDown={onMiniBarDown}
                            onPointerMove={onMiniBarMove}
                            onPointerUp={onMiniBarUp}
                            onPointerCancel={onMiniBarUp}
                            className="absolute inset-x-0 bottom-0 z-20 h-4 cursor-pointer touch-none"
                          >
                            <div className="absolute inset-x-0 bottom-0 h-1 bg-white/25">
                              <div className="h-full bg-indigo-500" style={{ width: `${miniUi.ratio * 100}%` }} />
                            </div>
                          </div>
                        </>
                      )}
                    </div>
                  </div>

                  {recallFor === selectedVideo.id && (
                    <RecallCheck
                      videoId={selectedVideo.id}
                      onDone={() => {
                        setRecallFor(null);
                        handleNextVideo();
                      }}
                    />
                  )}

                  <div className="card rounded-xl p-6">
                    <div className="mb-4">
                      <h2 className="text-2xl font-bold mb-1">{selectedVideo.title}</h2>
                      <p className="text-gray-500 dark:text-white/60">{selectedVideo.channel}</p>
                    </div>

                    {/* Feedback + Next controls */}
                    <div className="flex items-center gap-3 mb-4">
                      <button
                        onClick={() => handleFeedback('like')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition border ${
                          feedbackGiven === 'like'
                            ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent'
                            : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'
                        }`}
                      >
                        <ThumbsUp className="w-4 h-4" /> {t.videos.helpfulCta}
                      </button>
                      <button
                        onClick={() => handleFeedback('dislike')}
                        className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition border ${
                          feedbackGiven === 'dislike'
                            ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent'
                            : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'
                        }`}
                      >
                        <ThumbsDown className="w-4 h-4" /> {t.videos.notForMeCta}
                      </button>
                      <RevisionAddButton kind="video" refId={selectedVideo.id} title={selectedVideo.title} channel={selectedVideo.channel} />

                      <button
                        onClick={() => {
                          const topicTitle = (activeTopicId && findTopicById(activeTopicId, getRoadmapData(activeGoalId))?.title) || selectedVideo.title;
                          try {
                            sessionStorage.setItem(MENTOR_PREFILL_KEY, `I'm studying "${topicTitle}" and I need help with: `);
                          } catch {
                            // best effort
                          }
                          navigate('/dashboard/mentor');
                        }}
                        className="flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition border border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10"
                      >
                        <MessageCircle className="w-4 h-4" /> Ask Mentor
                      </button>

                      {hasNextVideo && (
                        <button
                          onClick={handleNextVideo}
                          disabled={loadingMore}
                          className="ml-auto flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white hover:opacity-80 transition disabled:opacity-50"
                        >
                          {loadingMore ? t.videos.loadingNextCta : t.videos.nextCta} <SkipForward className="w-4 h-4" />
                        </button>
                      )}
                    </div>

                    <div className="border border-gray-200 dark:border-white/10 rounded-lg p-4 mb-4">
                      <h3 className="font-semibold mb-3">{t.videos.watchProgress.title}</h3>
                      <div className="flex justify-between text-sm mb-2">
                        <span>{t.videos.watchProgress.watched}</span>
                        <span className="text-gray-500 dark:text-white/60">
                          {formatTime(watchStats.watchedDuration)} / {formatTime(watchStats.totalDuration)}
                        </span>
                      </div>
                      <div className="w-full bg-gray-100 dark:bg-white/10 rounded-full h-2 mb-4">
                        <div
                          className="h-full bg-black dark:bg-white rounded-full transition-all"
                          style={{ width: `${watchStats.watchPercentage}%` }}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2 text-sm">
                        <div className="flex justify-between">
                          <span>{t.videos.watchProgress.pauses}</span>
                          <span className="text-gray-500 dark:text-white/60">{watchStats.pauseCount}x</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t.videos.watchProgress.rewinds}</span>
                          <span className="text-gray-500 dark:text-white/60">{watchStats.rewindCount}x</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t.videos.watchProgress.speed}</span>
                          <span className="text-gray-500 dark:text-white/60">{watchStats.playbackSpeed}x</span>
                        </div>
                        <div className="flex justify-between">
                          <span>{t.videos.watchProgress.complete}</span>
                          <span className="text-gray-500 dark:text-white/60">{Math.round(watchStats.watchPercentage)}%</span>
                        </div>
                      </div>
                    </div>

                    <div className="flex gap-2">
                      <button
                        onClick={() => setShowDeepNotes(true)}
                        className="flex-1 px-4 py-2.5 border border-gray-300 dark:border-white/10 rounded-lg font-semibold hover:bg-gray-100 dark:hover:bg-white/10 transition"
                      >
                        {t.videos.deepNotesCta}
                      </button>
                      <button
                        onClick={() => setShowResearch((v) => !v)}
                        className={`flex-1 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg font-semibold transition border ${
                          showResearch
                            ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white border-transparent'
                            : 'border-gray-300 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'
                        }`}
                      >
                        <Search className="w-4 h-4" /> {t.videos.researchCta}
                      </button>
                    </div>
                  </div>

                  {showResearch && (
                    <Research key={selectedVideo.id} embedded onClose={() => setShowResearch(false)} />
                  )}
                </motion.div>
              ) : (
                <div className="hidden lg:flex h-96 card rounded-2xl items-center justify-center">
                  <div className="text-center">
                    <Play className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-white/30" />
                    <p className="text-gray-500 dark:text-white/60">{t.videos.selectVideoPrompt}</p>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function YouTubePlayer({
  videoId,
  playerRef,
  onReady,
  onStateChange,
  onPlaybackRateChange,
  fill,
}: {
  videoId: string;
  playerRef: React.MutableRefObject<any>;
  onReady: (e: any) => void;
  onStateChange: (e: any) => void;
  onPlaybackRateChange: (e: any) => void;
  fill?: boolean;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const elementId = `yt-player-${videoId}`;

  useEffect(() => {
    let cancelled = false;

    const createPlayer = () => {
      if (cancelled || !containerRef.current) return;

      if (playerRef.current?.destroy) {
        playerRef.current.destroy();
      }
      containerRef.current.innerHTML = '';
      const div = document.createElement('div');
      div.id = elementId;
      containerRef.current.appendChild(div);

      playerRef.current = new window.YT.Player(elementId, {
        height: '400',
        width: '100%',
        videoId,
        playerVars: { autoplay: 1, controls: 1, modestbranding: 1, rel: 0 },
        events: { onReady, onStateChange, onPlaybackRateChange },
      });
    };

    if (window.YT && window.YT.Player) {
      createPlayer();
    } else {
      window.onYouTubeIframeAPIReady = createPlayer;
    }

    return () => {
      cancelled = true;
      if (playerRef.current?.destroy) {
        playerRef.current.destroy();
        playerRef.current = null;
      }
    };
  }, [videoId]);

  return <div ref={containerRef} className={fill ? 'h-full w-full' : 'w-full'} />;
}