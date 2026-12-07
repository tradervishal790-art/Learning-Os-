// src/MicButton.tsx
// Press to speak, press again to stop (or it stops by itself at 30 s, Sarvam's limit for one clip).
// The recording is turned into text by Sarvam (Hindi, English or both mixed) and handed to onText.
import { Loader2, Mic, Square } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useTranslation } from './i18n/LanguageContext';
import { transcribe } from './sarvamVoice';
import { useAudioRecorder } from './useAudioRecorder';

const MAX_CLIP_SEC = 29;

export default function MicButton({ onText, disabled }: { onText(text: string): void; disabled?: boolean }) {
  const t = useTranslation().voice;
  const rec = useAudioRecorder();
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState<string | null>(null);
  const stopping = useRef(false);
  const recording = rec.state === 'recording';

  const finish = async () => {
    if (stopping.current) return;
    stopping.current = true;
    try {
      const result = await rec.stop();
      if (!result || result.durationSec < 0.5) return;
      setBusy(true);
      const text = await transcribe(result.blob, result.mime);
      if (text) onText(text);
      else setNote(t.micEmpty);
    } catch {
      setNote(t.micError);
    } finally {
      setBusy(false);
      stopping.current = false;
    }
  };

  useEffect(() => {
    if (recording && rec.elapsedSec >= MAX_CLIP_SEC) void finish();
  });
  useEffect(() => {
    if (rec.state === 'denied') setNote(t.micDenied);
    else if (rec.state === 'unsupported') setNote(t.micUnsupported);
  }, [rec.state, t.micDenied, t.micUnsupported]);
  useEffect(() => {
    if (!note) return;
    const id = window.setTimeout(() => setNote(null), 4000);
    return () => window.clearTimeout(id);
  }, [note]);
  useEffect(() => () => rec.discard(), []); // eslint-disable-line react-hooks/exhaustive-deps

  const label = recording ? t.micStop : t.mic;
  return (
    <div className="relative flex-shrink-0">
      <button
        type="button"
        onMouseDown={(e) => e.preventDefault()}
        onClick={() => (recording ? void finish() : void (setNote(null), rec.start()))}
        disabled={disabled || busy}
        aria-label={label}
        title={label}
        className={`w-11 h-11 flex items-center justify-center rounded-full border transition disabled:opacity-40 ${
          recording
            ? 'bg-red-600 border-red-600 text-white animate-pulse'
            : 'bg-gray-50 dark:bg-white/5 border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'
        }`}
      >
        {busy ? <Loader2 className="w-5 h-5 animate-spin" strokeWidth={1.75} /> : recording ? <Square className="w-4 h-4" fill="currentColor" /> : <Mic className="w-5 h-5" strokeWidth={1.75} />}
      </button>
      {note && (
        <div role="status" className="absolute bottom-full right-0 mb-2 w-56 rounded-xl bg-black text-white dark:bg-white dark:text-black text-xs p-2 shadow-lg">
          {note}
        </div>
      )}
    </div>
  );
}
