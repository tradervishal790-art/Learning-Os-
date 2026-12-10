// Mentor interactive (OpenUI) answers: the library, the validity check, history text, and the quick-prompt map.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers.mjs';

const M = await loadTs('tests/mentorUiEntry.ts');
const React = (await import('react')).default;
const { act } = await import('react');
const { createRoot } = await import('react-dom/client');
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

async function mount(code, labels) {
  const host = document.createElement('div');
  document.body.appendChild(host);
  const root = createRoot(host);
  const tree = React.createElement(M.Renderer, { response: code, library: M.mentorUiLibrary, isStreaming: false });
  await act(async () => root.render(labels ? React.createElement(M.MentorUiLabelsContext.Provider, { value: labels }, tree) : tree));
  return { host, unmount: () => act(async () => { root.unmount(); host.remove(); }) };
}
const click = (el) => act(async () => el.click());
const byText = (host, sel, text) => Array.from(host.querySelectorAll(sel)).find((e) => e.textContent.includes(text));

test('prompt: the generated server prompt is up to date with the library (run `npm run gen:mentor-ui`)', () => {
  assert.equal(M.mentorUiLibrary.prompt(M.MENTOR_UI_PROMPT_OPTIONS), M.MENTOR_UI_PROMPT);
});

test('prompt: teaches every component, and no example has a raw line break inside a string', () => {
  for (const name of ['Quiz', 'Question', 'Steps', 'Step', 'Mistake', 'Section', 'Analogy', 'Table', 'Callout']) {
    assert.match(M.MENTOR_UI_PROMPT, new RegExp(`${name}\\(`), name);
  }
  for (const ex of M.MENTOR_UI_PROMPT_OPTIONS.examples) {
    for (const line of ex.split('\n')) {
      assert.match(line, /^[a-z0-9]+ = /, `a statement must fit on one line: ${line.slice(0, 50)}`);
    }
  }
});

test('examples: every example in the prompt is a valid, renderable program', async () => {
  for (const ex of M.MENTOR_UI_PROMPT_OPTIONS.examples) {
    assert.equal(M.isRenderableUi(ex), true, ex.slice(0, 60));
    const { host, unmount } = await mount(ex);
    assert.ok(host.textContent.trim().length > 10, 'renders text');
    await unmount();
  }
});

test('isRenderableUi: rejects empty, plain text, cut-off, unknown component and missing props', () => {
  assert.equal(M.isRenderableUi(''), false);
  assert.equal(M.isRenderableUi('Just a normal sentence.'), false);
  assert.equal(M.isRenderableUi('root = Stack([a])\na = Text("hi"'), false); // cut off
  assert.equal(M.isRenderableUi('root = Stack([a])\na = Banner("hi")'), false); // unknown component
  assert.equal(M.isRenderableUi('root = Stack([a])\na = Mistake("only one argument")'), false); // missing props
  assert.equal(M.isRenderableUi('root = Stack([a])\na = Text("fine")'), true);
});

test('stripFences removes a markdown fence around the code', () => {
  assert.equal(M.stripFences('```openui\nroot = Stack([a])\na = Text("x")\n```'), 'root = Stack([a])\na = Text("x")');
  assert.equal(M.isRenderableUi(M.stripFences('```\nroot = Stack([a])\na = Text("x")\n```')), true);
});

test('uiReplyToText: plain text for the history (no code, no component settings)', () => {
  const t = M.uiReplyToText('root = Stack([a, c])\na = Text("Hello \\"there\\"\\nsecond line")\nc = Callout("tip", "Drink water")');
  assert.equal(t, 'Hello "there"\nsecond line\nDrink water');
  assert.doesNotMatch(t, /Stack|Callout|root/);
  assert.ok(M.uiReplyToText('a = Text("' + 'x'.repeat(5000) + '")').length <= 1501);
  assert.equal(M.uiReplyToText('no strings here'), '');
});

test('quick prompts: each button maps to the right layout (positions match the translations)', () => {
  assert.equal(M.QUICK_PROMPT_UI_KIND.length, 6);
  const expectLabel = ['Explain simply', 'Deep dive', 'Real analogy', 'Quiz me', 'Project idea', 'Find mistake'];
  expectLabel.forEach((label, i) => assert.equal(M.translations.en.mentor.suggestedPrompts[i].label, label));
  assert.deepEqual([...M.QUICK_PROMPT_UI_KIND], [null, 'deepdive', 'analogy', 'quiz', 'steps', 'mistakes']);
  for (const k of M.QUICK_PROMPT_UI_KIND) if (k) assert.ok(M.MENTOR_UI_KINDS.includes(k), k);
  // client and server know exactly the same kinds
  assert.deepEqual([...M.UI_KINDS].sort(), [...M.MENTOR_UI_KINDS].sort());
  for (const k of M.MENTOR_UI_KINDS) assert.ok(M.uiKindHint(k).length > 20);
  assert.equal(M.parseUiKind('steps'), 'steps');
  assert.equal(M.parseUiKind('hack'), null);
  assert.equal(M.parseUiKind(undefined), null);
  assert.equal(M.parseUiKind({}), null);
});

test('labels: the interactive answers have translated words in every language', () => {
  for (const loc of ['en', 'hi', 'hinglish']) {
    const ui = M.translations[loc].mentor.ui;
    for (const k of ['wrong', 'right', 'why', 'score', 'stepsDone']) assert.ok(ui[k] && ui[k].length > 0, `${loc}.${k}`);
    assert.match(ui.score, /\{0\}.*\{1\}/);
    assert.match(ui.stepsDone, /\{0\}.*\{1\}/);
  }
});

test('Steps: ticking updates the progress, and un-ticking undoes it', async () => {
  const { host, unmount } = await mount('root = Stack([s])\ns = Steps([a, b, c])\na = Step("One", "d1")\nb = Step("Two", "d2")\nc = Step("Three", "d3")');
  assert.match(host.textContent, /0 of 3 done/);
  const boxes = host.querySelectorAll('[role="checkbox"]');
  assert.equal(boxes.length, 3);
  assert.equal(boxes[0].getAttribute('aria-checked'), 'false');
  await click(boxes[0]);
  await click(boxes[2]);
  assert.match(host.textContent, /2 of 3 done/);
  assert.equal(boxes[0].getAttribute('aria-checked'), 'true');
  await click(boxes[0]);
  assert.match(host.textContent, /1 of 3 done/);
  assert.ok(host.querySelector('ol'), 'an ordered list');
  await unmount();
});

test('Quiz: score appears only after the last answer; right and wrong are not colour-only', async () => {
  const code = 'root = Stack([q])\nq = Quiz([a, b])\na = Question("Q1?", ["x", "y"], 0, "because 1")\nb = Question("Q2?", ["x", "y"], 1, "because 2")';
  const { host, unmount } = await mount(code);
  assert.doesNotMatch(host.textContent, /Score/);
  await click(byText(host, 'button', 'x')); // Q1 right
  assert.match(host.textContent, /because 1/);
  assert.doesNotMatch(host.textContent, /Score/, 'not before the last answer');
  const q2 = Array.from(host.querySelectorAll('button')).filter((b) => !b.disabled);
  await click(q2[0]); // Q2 wrong (picked "x", right is "y")
  assert.match(host.querySelector('[role="status"]').textContent, /Score: 1 \/ 2/);
  assert.ok(host.textContent.includes('Right') && host.textContent.includes('Wrong'), 'screen-reader words for the marks');
  await unmount();
});

test('Section: opens and closes, first one can start open', async () => {
  const { host, unmount } = await mount('root = Stack([a, b])\na = Section("First", "Body one", true)\nb = Section("Second", "Body two")');
  const [h1, h2] = host.querySelectorAll('button[aria-expanded]');
  assert.equal(h1.getAttribute('aria-expanded'), 'true');
  assert.equal(h2.getAttribute('aria-expanded'), 'false');
  const bodyOf = (h) => document.getElementById(h.getAttribute('aria-controls'));
  assert.equal(bodyOf(h1).hidden, false);
  assert.equal(bodyOf(h2).hidden, true);
  await click(h2);
  assert.equal(bodyOf(h2).hidden, false);
  await click(h1);
  assert.equal(bodyOf(h1).hidden, true);
  await unmount();
});

test('Mistake + Analogy render, and Mistake uses the translated words from the provider', async () => {
  const hi = { wrong: 'गलत', right: 'सही', why: 'क्यों', score: 'स्कोर: {0} / {1}', stepsDone: '{0} / {1} पूरे' };
  const { host, unmount } = await mount(
    'root = Stack([m, a])\nm = Mistake("W-text", "R-text", "Y-text")\na = Analogy("RAM", "Desk", "Because it is close.")',
    hi
  );
  const t = host.textContent;
  for (const w of ['गलत', 'सही', 'क्यों', 'W-text', 'R-text', 'Y-text', 'RAM', 'Desk', 'Because it is close.']) assert.ok(t.includes(w), w);
  await unmount();
});

// ---------------- the Mentor's request and what it does with the answer ----------------
const C = await loadTs('src/mentorClient.ts');
const ERR = { generic: 'Generic {0}', noResponse: 'No response', truncatedSuffix: ' [cut]', network: 'Network error' };
const reply = (status, body) => new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });
const GOOD = 'root = Stack([a])\na = Text("Hello")';
/** A fake send that answers from a script and records every body it was given. */
function fakeSend(...answers) {
  const bodies = [];
  const send = async (body) => {
    bodies.push(body);
    const next = answers.shift();
    if (next instanceof Error) throw next;
    return next;
  };
  return { send, bodies };
}
const ask = (send, uiKind, history = []) => C.generateMentorResponse(send, 'q', 'topic', history, ERR, 'en', uiKind);

test('client: a valid interactive layout is shown as components, and the request says which layout', async () => {
  const { send, bodies } = fakeSend(reply(200, { text: '```\n' + GOOD + '\n```' }));
  const r = await ask(send, 'steps');
  assert.deepEqual(r, { text: GOOD, ui: true }); // fences stripped
  assert.equal(bodies.length, 1);
  assert.equal(bodies[0].uiKind, 'steps');
  assert.equal(bodies[0].ui, true);
});

test('client: an invalid layout is NOT shown as code - the student gets a normal text answer instead', async () => {
  for (const bad of ['root = Stack([a])\na = Text("cut off', 'Sure! Here is a plain answer.', 'root = Stack([a])\na = Mistake("one arg")']) {
    const { send, bodies } = fakeSend(reply(200, { text: bad }), reply(200, { text: 'Plain answer.', finishReason: 'STOP' }));
    const r = await ask(send, 'mistakes');
    assert.deepEqual(r, { text: 'Plain answer.', ui: false }, bad);
    assert.equal(bodies.length, 2);
    assert.equal(bodies[0].uiKind, 'mistakes');
    assert.equal(bodies[1].uiKind, undefined, 'the retry asks for plain text');
    assert.equal(bodies[1].ui, false);
  }
});

test('client: if the plain retry also fails the student sees the normal error, and it never loops', async () => {
  const { send, bodies } = fakeSend(reply(200, { text: 'not a layout' }), reply(500, { error: 'Server said no' }));
  assert.deepEqual(await ask(send, 'quiz'), { text: 'Server said no', ui: false });
  assert.equal(bodies.length, 2);
  const again = fakeSend(reply(200, { text: 'not a layout' }), new Error('offline'));
  assert.deepEqual(await ask(again.send, 'quiz'), { text: 'Network error', ui: false });
  assert.equal(again.bodies.length, 2);
});

test('client: errors, empty answers and cut-off plain answers keep their messages', async () => {
  assert.deepEqual(await ask(fakeSend(reply(429, {})).send, null), { text: 'Generic 429', ui: false });
  assert.deepEqual(await ask(fakeSend(reply(200, {})).send, null), { text: 'No response', ui: false });
  assert.deepEqual(await ask(fakeSend(reply(200, { text: 'Half an ans', finishReason: 'MAX_TOKENS' })).send, null), { text: 'Half an ans [cut]', ui: false });
  assert.deepEqual(await ask(fakeSend(new Error('x')).send, null), { text: 'Network error', ui: false });
});

test('client: a plain question sends no interactive flag', async () => {
  const { send, bodies } = fakeSend(reply(200, { text: 'Plain' }));
  assert.deepEqual(await ask(send, null), { text: 'Plain', ui: false });
  assert.equal(bodies[0].ui, false);
  assert.equal(bodies[0].uiKind, undefined);
});

test('client: earlier interactive replies go to the model as plain text, not as code; only the last 6 turns', async () => {
  const history = [
    { role: 'user', content: 'quiz me' },
    { role: 'mentor', ui: true, content: 'root = Stack([q])\nq = Quiz([a])\na = Question("What is 2+2?", ["3", "4"], 1, "Because 2+2=4.")' },
    { role: 'user', content: 'thanks' },
    { role: 'mentor', content: 'You are welcome' },
  ];
  const { send, bodies } = fakeSend(reply(200, { text: 'ok' }));
  await ask(send, null, history);
  const sent = bodies[0].history;
  assert.equal(sent.length, 4);
  assert.match(sent[1].content, /What is 2\+2\?/);
  assert.doesNotMatch(sent[1].content, /Stack|Quiz\(|Question\(|root =/);
  assert.equal(sent[3].content, 'You are welcome', 'plain replies are untouched');
  const many = Array.from({ length: 10 }, (_, i) => ({ role: i % 2 ? 'mentor' : 'user', content: 'm' + i }));
  const f2 = fakeSend(reply(200, { text: 'ok' }));
  await ask(f2.send, null, many);
  assert.equal(f2.bodies[0].history.length, 6);
});
