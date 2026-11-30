import type { RevisionItem, RevisionStatus, RevisionDifficulty, Topic, Difficulty, Goal } from './types';
import { getRoadmapData } from './roadmapData';
import { getReviewedDays } from './revisionstore';
import { getItemsDueOn, type RevisionItemKind } from './revisionItemsStore';
import type { TranslationShape } from './i18n/translations';

// Standard spaced-repetition checkpoints, referenced across the app copy
// (App.tsx demo modal) as "Day 1, 3, 5, 7, 15".
const SCHEDULE_DAYS = [1, 3, 5, 7, 15];

function daysBetween(fromISO: string, to: Date = new Date()): number {
  const from = new Date(fromISO).getTime();
  if (Number.isNaN(from)) return 0;
  return Math.floor((to.getTime() - from) / (1000 * 60 * 60 * 24));
}

function formatDueDate(daysUntilDue: number): string {
  if (daysUntilDue === 0) return 'Today';
  if (daysUntilDue === 1) return 'Tomorrow';
  if (daysUntilDue === -1) return 'Yesterday';
  if (daysUntilDue > 1) return `In ${daysUntilDue} days`;
  return `${Math.abs(daysUntilDue)} days ago`;
}

// Rough Ebbinghaus-style estimate — retention starts high right after the
// topic was last touched and decays the longer a due checkpoint is left
// unreviewed, relative to how long that checkpoint's interval is.
function estimateRetention(daysPastDue: number, intervalDays: number): number {
  const ratio = intervalDays > 0 ? daysPastDue / intervalDays : 0;
  const retention = 95 - Math.round(ratio * 40);
  return Math.max(30, Math.min(98, retention));
}

// Generic fallback task per spaced-repetition checkpoint — used when the
// topic has no cached Deep Notes yet (so nothing video-grounded exists to
// pull from). Kept in sync with generate-notes.ts's learningPath spirit.
// Sourced from t.revisionTasks (translations.ts) — passed in by the caller
// since this is a plain module and can't call useTranslation() itself.
function fallbackDayTasks(revisionTasks: TranslationShape['revisionTasks']): Record<number, string> {
  return {
    1: revisionTasks.day1,
    3: revisionTasks.day3,
    5: revisionTasks.day5,
    7: revisionTasks.day7,
    15: revisionTasks.day15,
  };
}

/**
 * Resolves what to actually DO for this topic's due checkpoint. Prefers the
 * matching "Day N: ..." line from that topic's cached Deep Notes (Notes.tsx
 * — grounded in the real video transcript when one was used), falling back
 * to a generic day-based task when no notes have been generated for this
 * topic yet.
 */
function getTaskForTopic(topicTitle: string, day: number, revisionTasks: TranslationShape['revisionTasks']): string {
  try {
    const cacheKey = `deepnotes_v3_topic_${topicTitle.trim().toLowerCase()}`;
    const cached = localStorage.getItem(cacheKey);
    if (cached) {
      const notes = JSON.parse(cached) as { learningPath?: string[] };
      const match = notes.learningPath?.find((line) => line.trim().toLowerCase().startsWith(`day ${day}:`));
      if (match) {
        const colonIndex = match.indexOf(':');
        return colonIndex >= 0 ? match.slice(colonIndex + 1).trim() : match.trim();
      }
    }
  } catch {
    // Corrupted/unavailable cache — fall through to generic task.
  }
  return fallbackDayTasks(revisionTasks)[day] ?? revisionTasks.fallback;
}

function categoryForDifficulty(difficulty: Difficulty): string {
  // NOTE: no translation keys exist for these category labels
  // ("Foundations"/"Core Concepts"/"Advanced") or for formatDueDate's
  // relative-date phrases below — flagging rather than guessing new
  // Hindi/Hinglish text, per the "don't touch translations.ts content
  // unless it's an actual bug" rule. Left as English pending a decision
  // on where these keys should live in translations.ts.
  if (difficulty === 'Beginner') return 'Foundations';
  if (difficulty === 'Intermediate') return 'Core Concepts';
  return 'Advanced';
}

function toRevisionDifficulty(difficulty: Difficulty): RevisionDifficulty {
  if (difficulty === 'Beginner') return 'Easy';
  if (difficulty === 'Intermediate') return 'Medium';
  return 'Hard';
}

/**
 * Builds live spaced-repetition items straight from the roadmap — one item
 * per next-due schedule checkpoint, only for topics the learner has
 * actually started (status learning/completed/mastered AND has a
 * learningStartedAt timestamp). Nothing here is seeded/mock: an empty
 * roadmap or a roadmap nobody has started yet correctly returns [].
 */
export function getRevisionData(revisionTasks: TranslationShape['revisionTasks'], roadmap: Topic = getRoadmapData()): RevisionItem[] {
  const topics = roadmap.children ?? [];
  const items: RevisionItem[] = [];
  const now = new Date();

  for (const topic of topics) {
    if (topic.status === 'locked' || !topic.learningStartedAt) continue;

    const elapsedDays = daysBetween(topic.learningStartedAt, now);
    const reviewedDays = getReviewedDays(topic.id);
    const allCheckpointsDone = SCHEDULE_DAYS.every((d) => reviewedDays.includes(d));

    if (topic.status === 'mastered' || allCheckpointsDone) {
      items.push({
        id: `${topic.id}-mastered`,
        topicId: topic.id,
        topic: topic.title,
        category: categoryForDifficulty(topic.difficulty),
        day: SCHEDULE_DAYS[SCHEDULE_DAYS.length - 1],
        dueDate: 'Completed',
        status: 'mastered',
        difficulty: toRevisionDifficulty(topic.difficulty),
        retention: 100,
        // NOTE: also flagged above — no translation key exists for this
        // "mastered" task line either.
        task: 'Mastered — sab checkpoints ho gaye ✓',
      });
      continue;
    }

    const nextDay = SCHEDULE_DAYS.find((d) => !reviewedDays.includes(d));
    if (nextDay === undefined) continue;

    const daysUntilDue = nextDay - elapsedDays;
    let status: RevisionStatus;
    if (daysUntilDue > 0) status = 'upcoming';
    else if (daysUntilDue === 0) status = 'due-today';
    else status = 'overdue';

    const retention = estimateRetention(Math.max(0, -daysUntilDue), nextDay);

    items.push({
      id: `${topic.id}-day${nextDay}`,
      topicId: topic.id,
      topic: topic.title,
      category: categoryForDifficulty(topic.difficulty),
      day: nextDay,
      dueDate: formatDueDate(daysUntilDue),
      status,
      difficulty: toRevisionDifficulty(topic.difficulty),
      retention,
      task: getTaskForTopic(topic.title, nextDay, revisionTasks),
    });
  }

  const statusOrder: Record<RevisionStatus, number> = { overdue: 0, 'due-today': 1, upcoming: 2, mastered: 3 };
  return items.sort((a, b) => statusOrder[a.status] - statusOrder[b.status] || a.day - b.day);
}

/**
 * Same as getRevisionData, but merges checkpoints from EVERY active goal's
 * roadmap at once (each active goal has its own roadmap — see
 * roadmapData.ts). Items get a `goalTitle` tag when there's more than 1
 * active goal, so the UI can show which goal a checkpoint belongs to;
 * single-goal users see no change. Used by Dashboard's stats card and the
 * Revision page, so revision always covers both simultaneous goals instead
 * of just whichever one the Roadmap tab happens to be open on.
 */
export function getRevisionDataForGoals(
  revisionTasks: TranslationShape['revisionTasks'],
  goals: Goal[]
): (RevisionItem & { goalTitle?: string; goalId?: string })[] {
  const activeGoals = goals.filter((g) => g.status === 'active');
  if (activeGoals.length === 0) return getRevisionData(revisionTasks);

  const merged = activeGoals.flatMap((g) => {
    const items = getRevisionData(revisionTasks, getRoadmapData(g.id));
    // goalId is always stamped (needed so "Mark Done" can write back to the
    // right goal's roadmap); goalTitle is only added for display when the
    // learner has more than one active goal at once.
    return items.map((it) => ({ ...it, goalId: g.id, ...(activeGoals.length > 1 ? { goalTitle: g.title } : {}) }));
  });

  const statusOrder: Record<RevisionStatus, number> = { overdue: 0, 'due-today': 1, upcoming: 2, mastered: 3 };
  return merged.sort((a, b) => statusOrder[a.status] - statusOrder[b.status] || a.day - b.day);
}


export interface TodaysRevision {
  id: string;
  /** 'topic' = a roadmap topic; the rest are things the learner added by hand. */
  kind: 'topic' | RevisionItemKind;
  /** Title shown in the box (topic title / video title / note title). */
  topic: string;
  day: number;
  /** topic only: what to do on this checkpoint. */
  task?: string;
  /** video id / note id / deep-notes cache key (hand-added items). */
  refId?: string;
  channel?: string;
  goalTitle?: string;
}

/**
 * Pure date-based daily revision content — no "mark done" and no tracking.
 * A roadmap topic shows up on the days its learning clock hits a checkpoint
 * (SCHEDULE_DAYS = 1, 3, 5, 7, 15); videos / notes the learner added by hand
 * follow the same days counted from the day they were added.
 */
export function getTodaysRevision(
  revisionTasks: TranslationShape['revisionTasks'],
  goals: Goal[]
): TodaysRevision[] {
  const activeGoals = goals.filter((g) => g.status === 'active');
  const sources = activeGoals.length > 0
    ? activeGoals.map((g) => ({ roadmap: getRoadmapData(g.id), goalTitle: activeGoals.length > 1 ? g.title : undefined }))
    : [{ roadmap: getRoadmapData(), goalTitle: undefined as string | undefined }];
  const now = new Date();
  const out: TodaysRevision[] = [];
  for (const { roadmap, goalTitle } of sources) {
    for (const topic of roadmap.children ?? []) {
      if (topic.status === 'locked' || !topic.learningStartedAt) continue;
      const elapsed = daysBetween(topic.learningStartedAt, now);
      if (!SCHEDULE_DAYS.includes(elapsed)) continue;
      out.push({ id: `${topic.id}-day${elapsed}`, kind: 'topic', topic: topic.title, day: elapsed, task: getTaskForTopic(topic.title, elapsed, revisionTasks), goalTitle });
    }
  }
  for (const it of getItemsDueOn()) {
    out.push({ id: `${it.id}-day${it.day}`, kind: it.kind, topic: it.title, day: it.day, refId: it.refId, channel: it.channel });
  }
  return out;
}

/** Aggregate stats for the Revision dashboard — counts + average retention. */
export function getRevisionStats(items: RevisionItem[]) {
  const total = items.length;
  const dueToday = items.filter((i) => i.status === 'due-today').length;
  const overdue = items.filter((i) => i.status === 'overdue').length;
  const upcoming = items.filter((i) => i.status === 'upcoming').length;
  const mastered = items.filter((i) => i.status === 'mastered').length;
  const avgRetention =
    total === 0 ? 0 : Math.round(items.reduce((sum, i) => sum + i.retention, 0) / total);

  return { total, dueToday, overdue, upcoming, mastered, avgRetention };
}