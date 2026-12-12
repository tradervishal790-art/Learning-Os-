import { createContext } from 'react';
import type { NotesCardLabels } from './deepNotesModel';

// The words the Deep Notes cards show themselves. Notes.tsx provides the translated ones; English is the fallback.
export const defaultNotesCardLabels: NotesCardLabels = {
  myth: 'Myth',
  truth: 'Reality',
  why: 'Why people think so',
  exercise: 'Exercise',
  think: 'Think',
  answer: 'Answer',
  showAnswer: 'Show answer',
  hideAnswer: 'Hide answer',
  takeaway: 'Remember',
};

export const NotesCardLabelsContext = createContext<NotesCardLabels>(defaultNotesCardLabels);
