// Client-side English–Hindi dictionary: fetches the pre-built static JSON
// once (public/data/dictionary.json, ~19MB — served gzip/brotli-compressed
// over the wire by Vercel automatically, no client decompression needed),
// keeps it in memory for the session, and exposes lookup + prefix-suggest
// helpers. See /mnt/user-data/outputs/README.md (project chat) for the
// merge sources and schema this file was built from.

export interface DictionarySense {
  pos: string;
  definition: string;
  example: string;
  hindi: string[];
}

export interface SanskritMatch {
  devanagari: string;
  slp1: string;
  /** Part of speech for dictionary-sourced matches; a short gloss for legacy ones. */
  meaning: string;
  /** a = Apte English-Sanskrit (reliable), m = Monier-Williams English-Sanskrit
   *  (older, less precise), h = matched via the Hindi meaning (approximate). */
  src: 'a' | 'm' | 'h';
}

export interface DictionaryEntry {
  word: string;
  partsOfSpeech: string[];
  senses: DictionarySense[];
  ipa?: string;
  audioUrl?: string;
  level?: string;
  frequencyRank?: number;
  forms?: string[];
  /** English->Sanskrit equivalents, built by scripts/merge_sanskrit.py. Check
   *  each match's `src` for how much to trust it. */
  sanskritMatches?: SanskritMatch[];
}

interface RawEntry {
  '': string;
  p: string[];
  d?: string[];
  e?: string[];
  sp: string[];
  h: string[][];
  f?: string[];
  i?: string;
  a?: string;
  l?: string;
  fr?: number;
  sk?: { deva: string; slp1: string; meaning: string; src?: 'a' | 'm' | 'h' }[];
}

// Bump DICTIONARY_VERSION whenever public/data/dictionary.json is rebuilt.
// The version is part of the URL, so (a) the browser/CDN can cache the file
// as "immutable" and (b) our own persistent cache below is invalidated
// automatically — old versions are deleted the next time a new one is stored.
const DICTIONARY_VERSION = '2'; // v2: Sanskrit equivalents rebuilt from Apte + Monier-Williams English-Sanskrit
const DICTIONARY_URL = `/data/dictionary.json?v=${DICTIONARY_VERSION}`;
const DATA_CACHE = 'learning-os-data-v1';

let dictionaryData: Record<string, RawEntry> | null = null;
let sortedWords: string[] | null = null;
let loadingPromise: Promise<Record<string, RawEntry>> | null = null;
// In-flight background download (warmDictionaryCache). A real lookup waits for
// it instead of starting a second 20MB download of the same file.
let warmingPromise: Promise<void> | null = null;

/** Saves the response in the persistent Cache API (survives restarts, works
 *  offline) and drops entries from older dictionary versions. */
async function storeDictionary(cache: Cache, res: Response): Promise<void> {
  const current = new URL(DICTIONARY_URL, location.origin).href;
  await cache.put(DICTIONARY_URL, res);
  const keys = await cache.keys();
  await Promise.all(keys.filter((k) => k.url !== current).map((k) => cache.delete(k)));
}

/** Cache-first: the ~20MB file is downloaded once per device, then served
 *  from local storage on every later visit. Any cache failure (private
 *  mode, quota, unsupported browser) silently falls back to plain network. */
async function fetchDictionaryResponse(): Promise<Response> {
  let cache: Cache | null = null;
  if (warmingPromise) await warmingPromise.catch(() => {});
  if (typeof caches !== 'undefined') {
    try {
      cache = await caches.open(DATA_CACHE);
      const hit = await cache.match(DICTIONARY_URL);
      if (hit) return hit;
    } catch {
      cache = null;
    }
  }
  const res = await fetch(DICTIONARY_URL);
  if (res.ok && cache) void storeDictionary(cache, res.clone()).catch(() => {});
  return res;
}

function loadDictionary(): Promise<Record<string, RawEntry>> {
  if (dictionaryData) return Promise.resolve(dictionaryData);
  if (loadingPromise) return loadingPromise;

  loadingPromise = fetchDictionaryResponse()
    .then((res) => {
      if (!res.ok) throw new Error(`Failed to load dictionary (${res.status})`);
      return res.json() as Promise<Record<string, RawEntry>>;
    })
    .then((data) => {
      dictionaryData = data;
      sortedWords = Object.keys(data).sort();
      return data;
    })
    .catch((err) => {
      loadingPromise = null; // allow retry on next call
      throw err;
    });

  return loadingPromise;
}

/** Downloads the dictionary into the persistent cache WITHOUT parsing it
 *  (no 20MB JSON in memory), so the first real lookup is instant. */
export function warmDictionaryCache(): Promise<void> {
  if (dictionaryData || loadingPromise || typeof caches === 'undefined') return Promise.resolve();
  if (warmingPromise) return warmingPromise;
  warmingPromise = (async () => {
    const cache = await caches.open(DATA_CACHE);
    if (await cache.match(DICTIONARY_URL)) return;
    const res = await fetch(DICTIONARY_URL);
    if (res.ok) await storeDictionary(cache, res);
  })().finally(() => {
    warmingPromise = null;
  });
  return warmingPromise;
}

/** Respect Data Saver and very slow links; everything else may prefetch. */
function canPrefetchDictionary(): boolean {
  const c = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
  if (c?.saveData) return false;
  if (c?.effectiveType === 'slow-2g' || c?.effectiveType === '2g') return false;
  return true;
}

/** Called when the learner lands on Home: downloads the dictionary (cached on
 *  the device) and then parses it into memory, so opening Dictionary shows
 *  the search box immediately. Phones that report under 4GB of RAM only
 *  download — parsing ~20MB of JSON there is left for the first real use. */
export async function preloadDictionary(): Promise<void> {
  if (!canPrefetchDictionary()) return;
  await warmDictionaryCache();
  const mem = (navigator as Navigator & { deviceMemory?: number }).deviceMemory;
  if (mem !== undefined && mem < 4) return;
  await loadDictionary();
}

export function isDictionaryLoaded(): boolean {
  return dictionaryData !== null;
}

export async function ensureDictionaryLoaded(): Promise<void> {
  await loadDictionary();
}

function toEntry(raw: RawEntry): DictionaryEntry {
  const senses: DictionarySense[] = raw.sp.map((pos, i) => ({
    pos,
    definition: raw.d?.[i] || '',
    example: raw.e?.[i] || '',
    hindi: raw.h?.[i] || [],
  }));
  return {
    word: raw[''],
    partsOfSpeech: raw.p,
    senses,
    ipa: raw.i,
    audioUrl: raw.a,
    level: raw.l,
    frequencyRank: raw.fr,
    forms: raw.f,
    sanskritMatches: raw.sk?.map((m) => ({ devanagari: m.deva, slp1: m.slp1, meaning: m.meaning, src: m.src ?? 'h' })),
  };
}

export async function lookupWord(word: string): Promise<DictionaryEntry | null> {
  const data = await loadDictionary();
  const key = word.trim().toLowerCase();
  const raw = data[key];
  return raw ? toEntry(raw) : null;
}

/** Prefix autocomplete over the ~75k headwords using binary search on a
 *  sorted key array — fast enough for keystroke-by-keystroke suggestions
 *  without any external search library. */
export async function suggestWords(prefix: string, limit = 8): Promise<string[]> {
  await loadDictionary();
  if (!sortedWords) return [];
  const p = prefix.trim().toLowerCase();
  if (!p) return [];

  let lo = 0;
  let hi = sortedWords.length;
  while (lo < hi) {
    const mid = (lo + hi) >>> 1;
    if (sortedWords[mid] < p) lo = mid + 1;
    else hi = mid;
  }

  const results: string[] = [];
  for (let i = lo; i < sortedWords.length && results.length < limit; i++) {
    if (sortedWords[i].startsWith(p)) results.push(sortedWords[i]);
    else break;
  }
  return results;
}
