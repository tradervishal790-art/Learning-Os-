// src/sarvamVoice.ts
// Client side of the Sarvam voice features: speak(text) plays natural Indian-language speech,
// transcribe(blob) turns a short spoken clip into text. Both go through /api/mentor-chat
// (?op=tts / ?op=stt) — the Sarvam key never reaches the browser. If the voice server fails,
// speak() falls back to the device's built-in voice so reading never just breaks.

import { authFetch } from './apiFetch';
import { loadVoicePrefs } from './voicePrefs';

type Locale = 'en' | 'hi' | 'hinglish';

const CHUNK_CHARS = 450; // small pieces: audio starts sooner and a retry is cheap

/** Markdown, links and emoji read badly aloud — keep only the words. */
export function cleanForSpeech(raw: string): string {
  return raw
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/`([^`]*)`/g, '$1')
    .replace(/!?\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/https?:\/\/\S+/g, ' ')
    .replace(/[*_#>~|]+/g, ' ')
    .replace(/^\s*[-•]\s+/gm, '')
    .replace(/\p{Extended_Pictographic}/gu, '')
    .replace(/[ \t]+/g, ' ')
    .replace(/\n{2,}/g, '\n')
    .trim();
}

/** Split at sentence ends so each piece is short but never cut mid-sentence. */
export function splitForSpeech(text: string, max = CHUNK_CHARS): string[] {
  const sentences = text.split(/(?<=[.!?।\n])\s+/).filter(Boolean);
  const out: string[] = [];
  let cur = '';
  for (const s of sentences) {
    if (s.length > max) {
      if (cur) { out.push(cur); cur = ''; }
      for (let i = 0; i < s.length; i += max) out.push(s.slice(i, i + max));
      continue;
    }
    if ((cur + ' ' + s).trim().length > max) { out.push(cur); cur = s; } else cur = (cur + ' ' + s).trim();
  }
  if (cur) out.push(cur);
  return out;
}

export function languageFor(text: string, locale: Locale): string {
  if (/[\u0900-\u097F]/.test(text)) return 'hi-IN';
  return locale === 'en' ? 'en-IN' : 'hi-IN'; // Hinglish (Roman Hindi) is read best by the Hindi voice
}

// ---- audio cache (this tab only): replaying a sentence costs nothing -----------------------------
const cache = new Map<string, string>(); // key -> blob: URL
function remember(key: string, url: string): void {
  cache.set(key, url);
  if (cache.size > 60) {
    const oldest = cache.keys().next().value as string;
    URL.revokeObjectURL(cache.get(oldest)!);
    cache.delete(oldest);
  }
}

function base64ToBlobUrl(b64: string, mime: string): string {
  const bin = atob(b64);
  const bytes = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) bytes[i] = bin.charCodeAt(i);
  return URL.createObjectURL(new Blob([bytes], { type: mime }));
}

async function fetchChunkUrl(text: string, lang: string, speaker: string, pace: number): Promise<string> {
  const key = `${speaker}|${pace}|${lang}|${text}`;
  const hit = cache.get(key);
  if (hit) return hit;
  const r = await authFetch('/api/mentor-chat?op=tts', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text, lang, speaker, pace }),
  });
  if (!r.ok) throw new Error(`tts ${r.status}`);
  const data = (await r.json()) as { audio?: string; mime?: string };
  if (!data.audio) throw new Error('tts empty');
  const url = base64ToBlobUrl(data.audio, data.mime || 'audio/wav');
  remember(key, url);
  return url;
}

// ---- playback ------------------------------------------------------------------------------------
let session = 0; // bumping this cancels whatever is playing
let current: HTMLAudioElement | null = null;

export function stopSpeaking(): void {
  session++;
  current?.pause();
  current = null;
  window.speechSynthesis?.cancel();
}

function playUrl(url: string, id: number): Promise<void> {
  return new Promise((resolve, reject) => {
    const a = new Audio(url);
    current = a;
    a.onended = () => resolve();
    a.onerror = () => reject(new Error('playback'));
    if (id !== session) return resolve();
    a.play().catch(reject);
  });
}

function deviceSpeak(text: string, lang: string, id: number): Promise<void> {
  return new Promise((resolve) => {
    const synth = window.speechSynthesis;
    if (!synth || id !== session) return resolve();
    const u = new SpeechSynthesisUtterance(text);
    u.lang = lang;
    u.onend = u.onerror = () => resolve();
    synth.speak(u);
  });
}

/** Reads `text` aloud. Resolves when finished or stopped. `onFallback` fires once if the device voice had to be used. */
export async function speak(raw: string, locale: Locale, onFallback?: () => void): Promise<void> {
  stopSpeaking();
  const id = session;
  const text = cleanForSpeech(raw);
  if (!text) return;
  const lang = languageFor(text, locale);
  const { speaker, pace } = loadVoicePrefs();
  const chunks = splitForSpeech(text);
  let fellBack = false;

  let pending: Promise<string> | null = fetchChunkUrl(chunks[0], lang, speaker, pace);
  for (let i = 0; i < chunks.length; i++) {
    if (id !== session) return;
    let url: string | null = null;
    if (!fellBack) {
      try {
        url = await pending!;
      } catch {
        fellBack = true;
        onFallback?.();
      }
    }
    if (id !== session) return;
    // load the following piece while this one plays
    pending = !fellBack && i + 1 < chunks.length ? fetchChunkUrl(chunks[i + 1], lang, speaker, pace) : null;
    pending?.catch(() => undefined); // a failure is handled when we reach that piece
    if (url) {
      try {
        await playUrl(url, id);
        continue;
      } catch {
        if (id !== session) return;
        fellBack = true;
        pending = null;
        onFallback?.();
      }
    }
    await deviceSpeak(chunks[i], lang, id);
  }
}

// ---- speech to text ------------------------------------------------------------------------------
const toBase64 = (blob: Blob): Promise<string> =>
  new Promise((resolve, reject) => {
    const fr = new FileReader();
    fr.onload = () => resolve(String(fr.result).split(',')[1] ?? '');
    fr.onerror = () => reject(fr.error);
    fr.readAsDataURL(blob);
  });

/** Spoken clip (max 30 s) -> text. Throws with a short message on failure. */
export async function transcribe(blob: Blob, mime: string): Promise<string> {
  const audio = await toBase64(blob);
  const r = await authFetch('/api/mentor-chat?op=stt', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ audio, mime }),
  });
  const data = (await r.json().catch(() => ({}))) as { text?: string; error?: string };
  if (!r.ok) throw new Error(data.error || 'stt failed');
  return data.text ?? '';
}
