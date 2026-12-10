import { useMemo, type ReactNode } from 'react';
import { Renderer, createParser } from '@openuidev/react-lang';
import { cardsToOpenUi, flashcardUiLibrary, type FlashcardLabels } from './flashcardUiLibrary';

// The notes AI flashcards, drawn with OpenUI (same approach as the Mentor): front only, tap to flip.
// Loaded lazily by NoteAiPanel so the OpenUI runtime is not part of the editor's first download.

const parser = createParser(flashcardUiLibrary.toJSONSchema(), flashcardUiLibrary.root);

export default function FlashcardDeck({
  cards, labels, fallback,
}: {
  cards: { front: string; back: string }[];
  labels: FlashcardLabels;
  /** Shown if the generated OpenUI cannot be parsed (never expected, but the cards must not vanish). */
  fallback: ReactNode;
}) {
  const { front, back, show, hide } = labels;
  const code = useMemo(() => cardsToOpenUi(cards, { front, back, show, hide }), [cards, front, back, show, hide]);
  const ok = useMemo(() => {
    try {
      return Boolean(parser.parse(code).root);
    } catch {
      return false;
    }
  }, [code]);
  if (!ok) return <>{fallback}</>;
  return <Renderer response={code} library={flashcardUiLibrary} isStreaming={false} />;
}
