/// <reference types="vite/client" />
import { lazy, Suspense, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileText, PenLine, Lightbulb, Calculator, TriangleAlert, Globe, Rocket, Target, Sparkles, Loader2, CirclePlay, Download } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';
import { useTranslation, useLanguage } from './i18n/LanguageContext';
import type { TranslationShape } from './i18n/translations';
import { authFetch } from './apiFetch';
import { getPersonalityProfile } from './personalityProfileStore';
import { buildPersonalityBrief } from './personalityBrief';
import { extractYouTubeId } from './youtubeId';
import RevisionAddButton from './RevisionAddButton';
import { downloadAiNotesPdf } from './aiNotesPdf';
import { NOTES_SCHEMA, planCachedNotes, sectionToPlainLines, type CardSection } from './deepNotesModel';

// The interactive cards (tap-to-reveal myths and answers, step-by-step examples) are drawn with OpenUI; loaded
// only when one of those sections is opened.
const DeepNotesCards = lazy(() => import('./DeepNotesCards'));

// Which tab shows which kind of card.
const CARD_SECTION_BY_ID: Record<string, CardSection> = {
  workedExamples: 'workedExamples',
  misconceptions: 'misconceptions',
  realworld: 'realWorldApps',
  advanced: 'advancedConcepts',
  practice: 'practice',
  insights: 'keyInsights',
};

// Lightweight markdown renderer for myNotes (## headings, - bullets,
// **bold**, blank-line paragraph breaks) — no react-markdown dependency
// needed for this small a subset. Renders **bold** inline within any line.
function renderInlineBold(text: string, keyPrefix: string) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return parts.map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={`${keyPrefix}-${i}`}>{part.slice(2, -2)}</strong>
    ) : (
      <span key={`${keyPrefix}-${i}`}>{part}</span>
    )
  );
}

function renderMyNotesMarkdown(raw: string) {
  // Defense-in-depth: if the model ever emits the literal two characters
  // "\" + "n" as visible text instead of an actual newline (the exact bug
  // seen in production), normalize it here rather than trusting the prompt
  // instruction alone. Doesn't touch real newline characters — only the
  // literal backslash-n sequence.
  const normalized = raw.replace(/\\n/g, '\n');
  const lines = normalized.split('\n');
  return lines.map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={i} style={{ height: '0.6em' }} />;
    // Defense-in-depth: the prompt tells the model never to use markdown
    // headers, but if one slips through anyway, render it as a bold
    // heading instead of showing raw "###" characters to the user.
    const headingMatch = trimmed.match(/^#{1,6}\s+(.*)$/);
    if (headingMatch) {
      return (
        <div key={i} style={{ fontWeight: 700, fontSize: '1.15em', marginTop: '0.5em' }}>
          {renderInlineBold(headingMatch[1], `h${i}`)}
        </div>
      );
    }
    if (trimmed.startsWith('- ') || trimmed.startsWith('* ')) {
      return (
        <div key={i} style={{ marginLeft: '1.2em' }}>
          • {renderInlineBold(trimmed.slice(2), `b${i}`)}
        </div>
      );
    }
    const numberedMatch = trimmed.match(/^(\d+)\.\s+(.*)$/);
    if (numberedMatch) {
      return (
        <div key={i} style={{ marginLeft: '1.2em' }}>
          {numberedMatch[1]}. {renderInlineBold(numberedMatch[2], `n${i}`)}
        </div>
      );
    }
    if (/^(Q:|Note:)/.test(trimmed)) {
      return (
        <div key={i} style={{ fontStyle: 'italic', opacity: 0.85 }}>
          {renderInlineBold(trimmed, `n${i}`)}
        </div>
      );
    }
    return <div key={i}>{renderInlineBold(trimmed, `p${i}`)}</div>;
  });
}

// Standalone "Notes" tab session (Dashboard renders <Notes /> with no
// videoTitle) — persisted to localStorage so it survives switching tabs
// AND closing/reopening the site, not just staying on the page.
// v2: schema/tabs changed (myNotes replaced prerequisites, Learning Path
// tab removed) — bumped so a stale pre-fix session (old notes shape and/or
// an activeSection id that no longer exists) doesn't get restored and
// crash the app again. Old `learning_os_notes_state` is simply orphaned.
const NOTES_STATE_STORAGE_KEY = 'learning_os_notes_state_v2';

// Per-topic cache for topic-based "Deep Dive" generations, same idea as
// the existing per-video `deepnotes_v3_${videoId}` cache below — keyed by
// topic text so re-visiting the same topic (or the same video's title,
// when embedded inside VideoIntel) loads instantly instead of re-generating.
//
// v2: schema went from 15 fields to 10 (merged concept/mentalModel/analogy
// into coreConcept, and exercises/criticalThinking/deepQuestions into
// practice) — bumped so old v1-shaped cached notes don't get loaded into
// the new UI and render broken/missing sections. Old `deepnotes_topic_*` /
// `deepnotes_v3_${videoId}` entries are simply orphaned, not migrated.
// v3: dropped `prerequisites`, added `myNotes` (transcript-grounded
// handwritten-style notes) — bumped again so old v2-shaped cached notes
// (missing myNotes) don't get loaded into the new UI and crash on render.
// Old `deepnotes_v2_*` entries are simply orphaned, not migrated.
function topicCacheKey(topic: string): string {
  return `deepnotes_v3_topic_${topic.trim().toLowerCase()}`;
}

interface DeepNotesData {
  topic: string;
  // 2 = workedExamples / misconceptions / practice are objects (see deepNotesModel.ts). Notes cached earlier have
  // no `schema` and hold plain strings there; they still show, and are rebuilt the next time the student generates.
  schema?: number;
  // Language the notes were written in. A cached copy in a different language is treated
  // as a miss (see isFreshForLocale) so switching language regenerates instead of
  // showing stale-language notes forever. Missing = written before this field = Hinglish.
  locale?: string;
  notesSource?: 'transcript' | 'metadata' | 'topic-only';
  summary: string;
  // Human-style handwritten-feel notes generated straight from the video
  // transcript (see api/generate-notes.ts) — the actual "notes on what
  // this video said", not an AI-style summary.
  myNotes: string;
  coreConcept: string;
  workedExamples: unknown[];
  misconceptions: unknown[];
  realWorldApps: string[];
  advancedConcepts: string[];
  practice: unknown[];
  // Still generated server-side and cached here — no longer shown as its
  // own tab, Revision.tsx now pulls the matching day's line straight from
  // this cache (see revisionData.ts's getTaskForTopic).
  learningPath: string[];
  keyInsights: string[];
}

// Deep Notes generation now happens server-side (api/generate-notes.ts) —
// the full prompt, schema, AND the Gemini key used to live here in the
// browser with `import.meta.env.VITE_GEMINI_API_KEY` in the fetch URL,
// exposed in the shipped bundle. Client now just sends topic +
// videoContext (+ videoId, when known, so the server can ground notes in
// the real transcript instead of generic title-based generation) and
// gets the parsed notes object back.
async function generateDeepNotes(topic: string, videoContext: string | undefined, videoId: string | undefined, locale: string): Promise<DeepNotesData> {
  const response = await authFetch('/api/generate-notes', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ topic, videoContext, videoId, locale, personality: buildPersonalityBrief(getPersonalityProfile()) }),
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    console.error('Generate notes API error:', response.status, data);
    throw new Error(data?.error || `We couldn't create your notes. Please try again.`);
  }

  return data as DeepNotesData;
}

function extractVideoId(url: string): string | null {
  return extractYouTubeId(url);
}

async function fetchVideoMeta(videoId: string): Promise<{ title: string; description: string }> {
  const res = await authFetch(`/api/youtube?id=${encodeURIComponent(videoId)}`);
  if (!res.ok) throw new Error('YouTube meta fetch failed');
  const data = await res.json();
  if (!data?.title) throw new Error('Video not found');
  return { title: data.title, description: data.description || '' };
}

export default function Notes({ videoTitle, videoDescription, videoId }: { videoTitle?: string; videoDescription?: string; videoId?: string }) {
  const t = useTranslation();
  const { locale } = useLanguage();
  const [topic, setTopic] = useState(videoTitle || '');
  const [notes, setNotes] = useState<DeepNotesData | null>(null);
  const [pdfState, setPdfState] = useState<'idle' | 'busy' | 'fail'>('idle');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [activeSection, setActiveSection] = useState('summary');
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [currentVideoId, setCurrentVideoId] = useState<string | null>(null);

  // Restore on mount. Two modes:
  // - Embedded with a videoTitle (called from VideoIntel's "Deep Notes"):
  //   only load that specific topic's cache, so we never show a different
  //   video's notes here.
  // - Standalone (Dashboard's "Notes" tab, no videoTitle): restore the
  //   last full session — topic, notes, active section, video link — so
  //   it's still there after switching tabs or closing the site.
  useEffect(() => {
    try {
      if (videoTitle) {
        const cached = localStorage.getItem(topicCacheKey(videoTitle));
        if (cached) setNotes(JSON.parse(cached));
        return;
      }
      const saved = localStorage.getItem(NOTES_STATE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as {
          topic: string;
          notes: DeepNotesData | null;
          activeSection: string;
          youtubeUrl: string;
          currentVideoId: string | null;
        };
        if (parsed.topic) setTopic(parsed.topic);
        if (parsed.notes) setNotes(parsed.notes);
        if (parsed.activeSection) setActiveSection(parsed.activeSection);
        if (parsed.youtubeUrl) setYoutubeUrl(parsed.youtubeUrl);
        if (parsed.currentVideoId) setCurrentVideoId(parsed.currentVideoId);
      }
    } catch {
      // Corrupted storage — ignore and start fresh.
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Keep the standalone session synced to localStorage so it survives
  // tab switches and closing the site. Skipped in embedded (videoTitle)
  // mode, which caches per-topic instead — see handleGenerate/handleGenerateFromVideo.
  useEffect(() => {
    if (videoTitle) return;
    if (!topic && !notes) return;
    try {
      localStorage.setItem(
        NOTES_STATE_STORAGE_KEY,
        JSON.stringify({ topic, notes, activeSection, youtubeUrl, currentVideoId })
      );
    } catch {
      // Storage full/unavailable — non-critical, just won't persist.
    }
  }, [videoTitle, topic, notes, activeSection, youtubeUrl, currentVideoId]);

  const handleGenerate = async () => {
    if (!topic.trim()) return;
    setLoading(true);
    setError('');
    let legacy: DeepNotesData | null = null;

    try {
      const cacheKey = topicCacheKey(topic);
      const cached = localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached) as DeepNotesData;
        const plan = planCachedNotes(parsed, locale);
        if (plan.useCached) {
          setNotes(parsed);
          setLoading(false);
          return;
        }
        // Notes from before the interactive cards: build them again once, and keep these if that fails.
        legacy = plan.fallback;
      }

      const context = videoDescription ? `Title: ${videoTitle}\nDescription: ${videoDescription}` : '';
      const deepNotes = await generateDeepNotes(topic, context, videoId, locale);
      deepNotes.locale = locale;
      deepNotes.schema = NOTES_SCHEMA;
      if (videoId) setCurrentVideoId(videoId);
      localStorage.setItem(cacheKey, JSON.stringify(deepNotes));
      setNotes(deepNotes);
    } catch (err) {
      if (legacy) setNotes(legacy);
      else setError(err instanceof Error ? err.message : t.notes.genericGenerateError);
    } finally {
      setLoading(false);
    }
  };

  const handleGenerateFromVideo = async () => {
    const videoId = extractVideoId(youtubeUrl.trim());
    if (!videoId) {
      setError(t.notes.invalidUrlError);
      return;
    }

    setLoading(true);
    setError('');
    setCurrentVideoId(videoId);
    let legacy: DeepNotesData | null = null;

    try {
      const cached = localStorage.getItem(`deepnotes_v3_${videoId}`);
      if (cached) {
        const parsed = JSON.parse(cached) as DeepNotesData;
        const plan = planCachedNotes(parsed, locale);
        if (plan.useCached) {
          setNotes(parsed);
          setLoading(false);
          return;
        }
        legacy = plan.fallback; // same as above: rebuild once, keep these if that fails
      }

      const meta = await fetchVideoMeta(videoId);
      const context = `Title: ${meta.title}\nDescription: ${meta.description.slice(0, 500)}`;
      const deepNotes = await generateDeepNotes(meta.title, context, videoId, locale);
      deepNotes.locale = locale;
      deepNotes.schema = NOTES_SCHEMA;

      localStorage.setItem(`deepnotes_v3_${videoId}`, JSON.stringify(deepNotes));
      setNotes(deepNotes);
    } catch (err) {
      if (legacy) setNotes(legacy);
      else setError(err instanceof Error ? err.message : t.notes.genericVideoGenerateError);
    } finally {
      setLoading(false);
    }
  };

  const sections: { id: string; label: string; key: keyof TranslationShape['notes']['sections'] | string }[] = [
    { id: 'summary', label: t.notes.sections.summary, key: 'summary' },
    { id: 'mynotes', label: t.notes.sections.myNotes, key: 'myNotes' },
    { id: 'coreConcept', label: t.notes.sections.coreConcept, key: 'coreConcept' },
    { id: 'workedExamples', label: t.notes.sections.workedExamples, key: 'workedExamples' },
    { id: 'misconceptions', label: t.notes.sections.misconceptions, key: 'misconceptions' },
    { id: 'realworld', label: t.notes.sections.realWorldApp, key: 'realWorldApps' },
    { id: 'advanced', label: t.notes.sections.advanced, key: 'advancedConcepts' },
    { id: 'practice', label: t.notes.sections.practice, key: 'practice' },
    { id: 'insights', label: t.notes.sections.insights, key: 'keyInsights' },
  ];

  const SECTION_ICONS: Record<string, LucideIcon> = {
    summary: FileText,
    mynotes: PenLine,
    coreConcept: Lightbulb,
    workedExamples: Calculator,
    misconceptions: TriangleAlert,
    realworld: Globe,
    advanced: Rocket,
    practice: Target,
    insights: Sparkles,
  };

  const downloadPdf = async () => {
    if (!notes || pdfState === 'busy') return;
    setPdfState('busy');
    try {
      await downloadAiNotesPdf(
        notes.topic,
        sections.map((sec) => {
          const card = CARD_SECTION_BY_ID[sec.id];
          const data = (notes as any)[sec.key];
          return { label: sec.label, content: card ? sectionToPlainLines(card, data, t.notes.cards) : data };
        })
      );
      setPdfState('idle');
    } catch {
      setPdfState('fail');
    }
  };

  const renderContent = () => {
    if (!notes) return null;
    const section = sections.find((s) => s.id === activeSection) ?? sections[0];
    const data = (notes as any)[section.key];

    if (data === undefined || data === null) {
      return (
        <p className="text-gray-400 dark:text-white/40 text-sm">
          {t.notes.sectionUnavailable}
        </p>
      );
    }

    if (typeof data === 'string') {
      if (activeSection === 'mynotes') {
        return (
          <div
            className="text-gray-800 dark:text-white/90"
            style={{ fontSize: '1rem', lineHeight: '1.9rem' }}
          >
            {renderMyNotesMarkdown(data)}
          </div>
        );
      }
      return <p className="text-gray-700 dark:text-white/80 leading-relaxed whitespace-pre-wrap">{data}</p>;
    }
    if (!Array.isArray(data)) return null;
    const cardSection = CARD_SECTION_BY_ID[section.id];
    if (cardSection) {
      // Plain list: shown if the cards cannot be drawn, so the notes are never lost.
      const lines = sectionToPlainLines(cardSection, data, t.notes.cards);
      const plain =
        lines.length === 0 ? (
          <p className="text-gray-400 dark:text-white/40 text-sm">{t.notes.sectionUnavailable}</p>
        ) : (
          <ul className="space-y-3">
            {lines.map((line, i) => (
              <li key={i} className="text-gray-700 dark:text-white/80 leading-relaxed whitespace-pre-line">
                • {line}
              </li>
            ))}
          </ul>
        );
      return (
        <Suspense fallback={<p className="text-gray-400 dark:text-white/40 text-sm">{t.notes.loadingCards}</p>}>
          <DeepNotesCards section={cardSection} data={data} labels={t.notes.cards} fallback={plain} />
        </Suspense>
      );
    }
    return (
      <ul className="space-y-3">
        {data.map((item: string, i: number) => (
          <li key={i} className="text-gray-700 dark:text-white/80 leading-relaxed">
            • {item}
          </li>
        ))}
      </ul>
    );
  };

  return (
    <div className="min-h-dvh text-black dark:text-white p-4 md:p-8">
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="mb-5 md:mb-8">
        <h1 className="text-2xl md:text-4xl font-bold mb-1 md:mb-2">{t.notes.header.title}</h1>
      </motion.div>

      <div className="max-w-4xl mx-auto mb-6">
        <div className="flex gap-2">
          <input
            type="text"
            value={topic}
            onChange={(e) => setTopic(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerate()}
            placeholder={t.notes.topicPlaceholder}
            className="flex-1 min-w-0 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 placeholder-gray-400 dark:placeholder-white/40 focus:outline-none focus:border-black dark:focus:border-white"
          />
          <button
            onClick={handleGenerate}
            disabled={loading || !topic.trim()}
            aria-label={t.notes.deepDiveCta}
            title={t.notes.deepDiveCta}
            className="flex-shrink-0 w-12 md:w-auto h-12 md:h-auto md:px-6 md:py-3 flex items-center justify-center gap-2 bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white disabled:opacity-40 rounded-xl font-semibold transition"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Sparkles className="w-5 h-5 md:hidden" strokeWidth={1.75} />}
            <span className="hidden md:inline">{loading ? '...' : t.notes.deepDiveCta}</span>
          </button>
        </div>

        <div className="flex gap-2 mt-3">
          <input
            type="text"
            value={youtubeUrl}
            onChange={(e) => setYoutubeUrl(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleGenerateFromVideo()}
            placeholder={t.notes.linkPlaceholder}
            className="flex-1 min-w-0 bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 placeholder-gray-400 dark:placeholder-white/40 focus:outline-none focus:border-black dark:focus:border-white"
          />
          <button
            onClick={handleGenerateFromVideo}
            disabled={loading || !youtubeUrl.trim()}
            aria-label={t.notes.fromVideoCta}
            title={t.notes.fromVideoCta}
            className="flex-shrink-0 w-12 md:w-auto h-12 md:h-auto md:px-6 md:py-3 flex items-center justify-center gap-2 border border-gray-300 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/20 disabled:opacity-40 rounded-xl font-semibold transition"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <CirclePlay className="w-5 h-5 md:hidden" strokeWidth={1.75} />}
            <span className="hidden md:inline">{loading ? '...' : t.notes.fromVideoCta}</span>
          </button>
        </div>

        {error && <p className="text-yellow-600 dark:text-yellow-400 text-sm mt-2">{error}</p>}
      </div>

      {notes && (
        <div className="max-w-5xl mx-auto">
          <div className="flex gap-2 mb-4 md:mb-6 overflow-x-auto -mx-4 px-4 md:mx-0 md:px-0 pb-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
            {sections.map((s) => {
              const SectionIcon = SECTION_ICONS[s.id] ?? FileText;
              return (
                <button
                  key={s.id}
                  onClick={() => setActiveSection(s.id)}
                  aria-label={s.label}
                  title={s.label}
                  aria-pressed={activeSection === s.id}
                  className={`flex-shrink-0 h-11 min-w-11 px-3 md:px-4 inline-flex items-center justify-center gap-2 rounded-full text-sm font-medium transition ${
                    activeSection === s.id
                      ? 'bg-indigo-600 text-white dark:bg-indigo-500 dark:text-white'
                      : 'card text-gray-500 dark:text-white/60 hover:bg-gray-100 dark:hover:bg-white/10'
                  }`}
                >
                  <SectionIcon className="w-5 h-5" strokeWidth={1.75} />
                  <span className="hidden md:inline">{s.label}</span>
                </button>
              );
            })}
          </div>

          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="card rounded-2xl p-4 md:p-8 break-words"
          >
            {currentVideoId && (
              <a
                href={`https://youtube.com/watch?v=${currentVideoId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs underline mb-3 inline-block text-gray-500 dark:text-white/60 hover:text-black dark:hover:text-white"
              >
                {t.notes.sourceVideoLink}
              </a>
            )}
            {notes.notesSource === 'transcript' && (
              <p className="text-xs text-gray-400 dark:text-white/40 mb-3">{t.notes.transcriptSourceNote}</p>
            )}
            {notes.notesSource === 'metadata' && (
              <p className="text-xs text-gray-400 dark:text-white/40 mb-3">{t.notes.metadataSourceNote}</p>
            )}
            {/* Phone: the title gets its own row and the buttons sit below it (two buttons beside a long title
                did not fit on a 360px screen). Wider screens: title left, buttons right, as before. */}
            <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
              <h2 className="min-w-0 text-xl md:text-2xl font-bold">
                {sections.find((s) => s.id === activeSection)?.label} — {notes.topic}
              </h2>
              <div className="flex flex-shrink-0 flex-wrap items-center gap-2">
                <button
                  onClick={() => void downloadPdf()}
                  disabled={pdfState === 'busy'}
                  title={pdfState === 'fail' ? t.notebook.dl.fail : `${t.notebook.dl.menu} PDF`}
                  aria-label={`${t.notebook.dl.menu} PDF`}
                  className={`flex-shrink-0 h-10 px-3 rounded-xl border text-sm font-medium inline-flex items-center gap-1.5 disabled:opacity-50 ${
                    pdfState === 'fail' ? 'border-red-400 text-red-600 dark:text-red-300' : 'border-gray-200 dark:border-white/10 hover:bg-gray-50 dark:hover:bg-white/10'
                  }`}
                >
                  {pdfState === 'busy' ? <Loader2 size={14} className="animate-spin" /> : <Download size={14} />}
                  PDF
                </button>
                <RevisionAddButton
                  kind="ai"
                  className="flex-shrink-0"
                  refId={localStorage.getItem(topicCacheKey(notes.topic)) || !currentVideoId ? topicCacheKey(notes.topic) : `deepnotes_v3_${currentVideoId}`}
                  title={notes.topic}
                />
              </div>
            </div>
            {renderContent()}
          </motion.div>
        </div>
      )}

      {!notes && !loading && (
        <div className="max-w-2xl mx-auto text-center py-16 text-gray-400 dark:text-white/60">
        </div>
      )}
    </div>
  );
}