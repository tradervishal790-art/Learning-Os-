import { createParser } from '@openuidev/react-lang';
import { mentorUiLibrary } from './mentorUiLibrary';

// Helpers for interactive (OpenUI) Mentor replies, kept out of Mentor.tsx so they can be tested on their own.

/** Which quick-prompt button asked for an interactive reply. The server turns it into a layout instruction. */
export const UI_KINDS = ['quiz', 'steps', 'mistakes', 'deepdive', 'analogy'] as const;
export type UiKind = (typeof UI_KINDS)[number];

/**
 * Per quick prompt, in the same order as t.mentor.suggestedPrompts (Explain simply, Deep dive, Real analogy,
 * Quiz me, Project idea, Find mistake): which interactive layout it asks for. null = a normal text answer.
 */
export const QUICK_PROMPT_UI_KIND: readonly (UiKind | null)[] = [null, 'deepdive', 'analogy', 'quiz', 'steps', 'mistakes'];

/** Parser for interactive replies — created once, parsers memoize by identity. */
const uiParser = createParser(mentorUiLibrary.toJSONSchema(), mentorUiLibrary.root);

/** Models sometimes wrap code in ``` fences despite the prompt; strip them. */
export const stripFences = (t: string) => t.replace(/^\s*```[a-z-]*\s*\n?/i, '').replace(/\n?```\s*$/, '').trim();

/**
 * True only if the reply is a complete OpenUI program that really renders: it has a root, it was not cut off,
 * and no component was dropped for missing or wrong props. Anything else falls back to a plain answer, so the
 * student never sees half a layout or raw code.
 */
export function isRenderableUi(code: string): boolean {
  try {
    const r = uiParser.parse(code);
    return Boolean(r.root) && !r.meta.incomplete && r.meta.errors.every((e) => e.severity === 'warning');
  } catch {
    return false;
  }
}

// Words that are component settings, not text the student read.
const SETTINGS = new Set(['tip', 'warning', 'note']);

/**
 * Plain text of an interactive reply, for the conversation history sent back to the model.
 * Raw OpenUI code in the history made later answers copy the format and wasted tokens.
 */
export function uiReplyToText(code: string, maxChars = 1500): string {
  const out: string[] = [];
  for (const m of code.matchAll(/"((?:[^"\\]|\\.)*)"/g)) {
    let text = m[1];
    try {
      text = JSON.parse(`"${m[1]}"`) as string;
    } catch {
      // keep the raw text
    }
    text = text.trim();
    if (text && !SETTINGS.has(text)) out.push(text);
  }
  const joined = out.join('\n');
  return joined.length > maxChars ? joined.slice(0, maxChars).trimEnd() + '…' : joined;
}
