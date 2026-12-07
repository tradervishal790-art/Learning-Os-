// src/voicePrefs.ts
// The student's voice choice (which Sarvam speaker reads to them, and how fast). Device-local,
// same simple pattern as the other small stores (localStorage, safe when storage is blocked).

export const SPEAKERS = [
  { id: 'shubh', name: 'Shubh', gender: 'male' },
  { id: 'abhilash', name: 'Abhilash', gender: 'male' },
  { id: 'karun', name: 'Karun', gender: 'male' },
  { id: 'hitesh', name: 'Hitesh', gender: 'male' },
  { id: 'anushka', name: 'Anushka', gender: 'female' },
  { id: 'manisha', name: 'Manisha', gender: 'female' },
  { id: 'vidya', name: 'Vidya', gender: 'female' },
  { id: 'arya', name: 'Arya', gender: 'female' },
] as const;

export type SpeakerId = (typeof SPEAKERS)[number]['id'];
export const PACES = [0.85, 1, 1.2] as const;

export interface VoicePrefs {
  speaker: SpeakerId;
  pace: number;
}

const KEY = 'learning_os_voice_prefs_v1';
const DEFAULTS: VoicePrefs = { speaker: 'shubh', pace: 1 };

export function loadVoicePrefs(): VoicePrefs {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY) ?? 'null') as Partial<VoicePrefs> | null;
    const speaker = SPEAKERS.find((s) => s.id === raw?.speaker)?.id ?? DEFAULTS.speaker;
    const pace = PACES.includes(raw?.pace as (typeof PACES)[number]) ? (raw!.pace as number) : DEFAULTS.pace;
    return { speaker, pace };
  } catch {
    return { ...DEFAULTS };
  }
}

export function saveVoicePrefs(p: VoicePrefs): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(p));
  } catch {
    /* storage blocked — the choice just lasts until reload */
  }
}
