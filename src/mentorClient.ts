import { format } from './i18n/format';
import { isRenderableUi, stripFences, uiReplyToText, type UiKind } from './mentorUiReply';

// The Mentor's request to /api/mentor-chat and the handling of what comes back. Kept apart from Mentor.tsx
// (and free of Firebase) so it can be tested with a fake `send`.

export interface MentorTurn {
  role: 'user' | 'mentor';
  content: string;
  /** The reply is OpenUI code (interactive components), not plain text. */
  ui?: boolean;
}

export interface MentorErrorTexts {
  generic: string; // "{0}" = HTTP status
  noResponse: string;
  truncatedSuffix: string;
  network: string;
}

/** Sends the JSON body to /api/mentor-chat (Mentor.tsx adds the login token and the student context). */
export type SendMentorRequest = (body: Record<string, unknown>) => Promise<Response>;

// The Gemini key is never in the browser: the system prompt and the model call live in api/mentor-chat.ts,
// this only sends the conversation and gets text back. `mentorErrors` is passed in because this is a plain
// helper, not a component.
export async function generateMentorResponse(
  send: SendMentorRequest,
  userMessage: string,
  context: string,
  history: MentorTurn[],
  mentorErrors: MentorErrorTexts,
  locale: string,
  uiKind: UiKind | null
): Promise<{ text: string; ui: boolean }> {
  try {
    const response = await send({
      userMessage,
      context,
      // An earlier interactive reply is stored as OpenUI code; the model gets its plain text instead.
      history: history.slice(-6).map((m) => ({ role: m.role, content: m.role === 'mentor' && m.ui ? uiReplyToText(m.content) : m.content })),
      locale,
      ui: uiKind !== null,
      uiKind: uiKind ?? undefined,
    });

    const data = await response.json().catch(() => ({}));

    if (!response.ok) {
      console.error('Mentor chat API error:', response.status, data);
      return { text: data?.error || format(mentorErrors.generic, response.status), ui: false };
    }

    if (!data?.text) {
      return { text: mentorErrors.noResponse, ui: false };
    }

    if (uiKind !== null) {
      // Show components only if the reply is a complete, valid layout. Otherwise ask again for a normal
      // text answer, so the student never gets raw code, half a layout or a blank bubble.
      const code = stripFences(data.text);
      if (isRenderableUi(code)) return { text: code, ui: true };
      return generateMentorResponse(send, userMessage, context, history, mentorErrors, locale, null);
    }

    // Let the user know explicitly if a response still got cut off,
    // instead of silently showing an incomplete sentence.
    if (data.finishReason === 'MAX_TOKENS') {
      return { text: data.text + mentorErrors.truncatedSuffix, ui: false };
    }

    return { text: data.text, ui: false };
  } catch (error) {
    console.error('Mentor chat fetch failed:', error);
    return { text: mentorErrors.network, ui: false };
  }
}
