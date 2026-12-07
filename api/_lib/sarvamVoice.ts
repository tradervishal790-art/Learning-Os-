// api/_lib/sarvamVoice.ts
//
// Sarvam AI voice for the app, served through the existing /api/mentor-chat function
// (?op=tts and ?op=stt) so we stay at 12 Vercel functions.
//   TTS (Bulbul v3): text -> natural Indian-language speech (base64 WAV)
//   STT (Saaras v4): short spoken clip (<= 30 s) -> text
// The key lives only on the server: SARVAM_API_KEY (Vercel env var). The caller has already
// passed requireUser (login + per-account rate limit) before these handlers run.

import type { VercelRequest, VercelResponse } from '@vercel/node';

const SARVAM_BASE = 'https://api.sarvam.ai';
const TTS_MODEL = 'bulbul:v3';
const STT_MODEL = 'saaras:v4';

/** Voices the student can pick (Bulbul v3 speaker ids). Keep in sync with src/voicePrefs.ts. */
export const SPEAKERS = ['shubh', 'anushka', 'manisha', 'vidya', 'arya', 'abhilash', 'karun', 'hitesh'] as const;
const LANGS = new Set(['hi-IN', 'en-IN', 'bn-IN', 'ta-IN', 'te-IN', 'kn-IN', 'ml-IN', 'mr-IN', 'gu-IN', 'pa-IN', 'od-IN']);

const MAX_TTS_CHARS = 2000; // one request; the client sends short chunks (Bulbul v3 allows 2500)
const MAX_STT_BASE64 = 3_000_000; // ~2 MB of audio — far more than 30 s of speech, safely under Vercel's body limit

export async function handleTts(req: VercelRequest, res: VercelResponse) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return res.status(500).json({ error: 'Voice is not set up on the server (SARVAM_API_KEY missing).' });

  const { text, lang, speaker, pace } = (req.body ?? {}) as { text?: string; lang?: string; speaker?: string; pace?: number };
  const clean = typeof text === 'string' ? text.trim() : '';
  if (!clean) return res.status(400).json({ error: 'text required' });
  if (clean.length > MAX_TTS_CHARS) return res.status(413).json({ error: 'Text too long for one voice request.' });

  const language = lang && LANGS.has(lang) ? lang : 'hi-IN';
  const voice = (SPEAKERS as readonly string[]).includes(speaker ?? '') ? (speaker as string) : 'shubh';
  const speed = typeof pace === 'number' && pace >= 0.6 && pace <= 1.6 ? pace : 1;

  try {
    const r = await fetch(`${SARVAM_BASE}/text-to-speech`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'api-subscription-key': key },
      body: JSON.stringify({ text: clean, target_language_code: language, speaker: voice, model: TTS_MODEL, pace: speed }),
    });
    if (!r.ok) {
      console.error('Sarvam TTS failed', r.status, (await r.text()).slice(0, 300));
      return res.status(r.status === 429 ? 429 : 502).json({ error: 'Voice is busy right now. Please try again.' });
    }
    const data = (await r.json()) as { audios?: string[] };
    const audio = (data.audios ?? []).join('');
    if (!audio) return res.status(502).json({ error: 'Voice returned no audio.' });
    return res.status(200).json({ audio, mime: 'audio/wav' });
  } catch (err) {
    console.error('Sarvam TTS error', err);
    return res.status(502).json({ error: 'Voice is not reachable right now.' });
  }
}

export async function handleStt(req: VercelRequest, res: VercelResponse) {
  const key = process.env.SARVAM_API_KEY;
  if (!key) return res.status(500).json({ error: 'Voice is not set up on the server (SARVAM_API_KEY missing).' });

  const { audio, mime } = (req.body ?? {}) as { audio?: string; mime?: string };
  if (!audio || typeof audio !== 'string') return res.status(400).json({ error: 'audio required' });
  if (audio.length > MAX_STT_BASE64) return res.status(413).json({ error: 'Recording is too long.' });

  const type = typeof mime === 'string' && mime.startsWith('audio/') ? mime.split(';')[0] : 'audio/webm';
  const ext = type.includes('mp4') ? 'm4a' : type.includes('ogg') ? 'ogg' : type.includes('wav') ? 'wav' : 'webm';

  try {
    const form = new FormData();
    form.append('file', new Blob([Buffer.from(audio, 'base64')], { type }), `speech.${ext}`);
    form.append('model', STT_MODEL);
    form.append('mode', 'codemix'); // Hindi + English words together, the way students actually speak
    form.append('language_code', 'unknown'); // auto-detect

    const r = await fetch(`${SARVAM_BASE}/speech-to-text`, { method: 'POST', headers: { 'api-subscription-key': key }, body: form });
    if (!r.ok) {
      const body = (await r.text()).slice(0, 300);
      console.error('Sarvam STT failed', r.status, body);
      if (r.status === 400 && /30 seconds/i.test(body)) return res.status(400).json({ error: 'Recording is longer than 30 seconds.' });
      return res.status(r.status === 429 ? 429 : 502).json({ error: 'Could not understand the audio right now. Please try again.' });
    }
    const data = (await r.json()) as { transcript?: string };
    return res.status(200).json({ text: (data.transcript ?? '').trim() });
  } catch (err) {
    console.error('Sarvam STT error', err);
    return res.status(502).json({ error: 'Voice is not reachable right now.' });
  }
}
