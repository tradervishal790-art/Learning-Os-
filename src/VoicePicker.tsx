// src/VoicePicker.tsx
// Small popover to choose the voice that reads to the student (and how fast), with a preview.
import { Volume2, X } from 'lucide-react';
import { useState } from 'react';
import { useLanguage, useTranslation } from './i18n/LanguageContext';
import { speak, stopSpeaking } from './sarvamVoice';
import { loadVoicePrefs, PACES, saveVoicePrefs, SPEAKERS, type VoicePrefs } from './voicePrefs';

export default function VoicePicker() {
  const t = useTranslation().voice;
  const { locale } = useLanguage();
  const [open, setOpen] = useState(false);
  const [prefs, setPrefs] = useState<VoicePrefs>(loadVoicePrefs);

  const update = (next: VoicePrefs) => {
    setPrefs(next);
    saveVoicePrefs(next);
    void speak(t.previewText, locale); // hear the new choice straight away
  };
  const close = () => {
    stopSpeaking();
    setOpen(false);
  };
  const paceLabel = (p: number) => (p < 1 ? t.slow : p > 1 ? t.fast : t.normal);

  return (
    <>
      <button
        onClick={() => setOpen(true)}
        aria-label={t.voiceTitle}
        title={t.voiceTitle}
        className="w-10 h-10 flex items-center justify-center card rounded-full hover:bg-gray-100 dark:hover:bg-white/10 transition"
      >
        <Volume2 className="w-5 h-5" strokeWidth={1.75} />
      </button>
      {open && (
        <div className="fixed inset-0 z-[45] bg-black/40 flex items-end md:items-center md:justify-center" onClick={close}>
          <div
            role="dialog"
            aria-label={t.voiceTitle}
            onClick={(e) => e.stopPropagation()}
            className="w-full md:w-96 rounded-t-2xl md:rounded-2xl bg-white dark:bg-neutral-900 border border-gray-200 dark:border-white/10 p-4 pb-[calc(1rem+env(safe-area-inset-bottom))]"
          >
            <div className="flex items-center justify-between mb-3">
              <h2 className="font-semibold">{t.voiceTitle}</h2>
              <button onClick={close} aria-label={t.close} title={t.close} className="w-9 h-9 flex items-center justify-center rounded-full hover:bg-gray-100 dark:hover:bg-white/10">
                <X className="w-5 h-5" strokeWidth={1.75} />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {SPEAKERS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => update({ ...prefs, speaker: s.id })}
                  aria-pressed={prefs.speaker === s.id}
                  className={`min-h-[44px] px-3 rounded-xl border text-sm text-left transition ${
                    prefs.speaker === s.id
                      ? 'bg-indigo-600 border-indigo-600 text-white'
                      : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'
                  }`}
                >
                  <div className="font-medium">{s.name}</div>
                  <div className="text-xs opacity-70">{s.gender === 'male' ? t.male : t.female}</div>
                </button>
              ))}
            </div>
            <div className="mt-4 text-xs opacity-70">{t.speed}</div>
            <div className="mt-1 flex gap-2">
              {PACES.map((p) => (
                <button
                  key={p}
                  onClick={() => update({ ...prefs, pace: p })}
                  aria-pressed={prefs.pace === p}
                  className={`flex-1 min-h-[44px] rounded-xl border text-sm transition ${
                    prefs.pace === p ? 'bg-indigo-600 border-indigo-600 text-white' : 'border-gray-200 dark:border-white/10 hover:bg-gray-100 dark:hover:bg-white/10'
                  }`}
                >
                  {paceLabel(p)}
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </>
  );
}
