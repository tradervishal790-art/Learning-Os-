// Deep Notes: tolerant reading of old / new / odd AI output, OpenUI cards, tap-to-reveal, plain-text export.
import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers.mjs';

const D = await loadTs('tests/deepNotesEntry.ts');
const React = (await import('react')).default;
const { act } = await import('react');
const { createRoot } = await import('react-dom/client');
globalThis.IS_REACT_ACT_ENVIRONMENT = true;

const L = D.translations.en.notes.cards;
const FALLBACK = 'FALLBACK-SHOWN';

async function mount(section, data, labels = L) {
  const host = document.createElement('div');
  document.body.appendChild(host);
  const root = createRoot(host);
  await act(async () =>
    root.render(React.createElement(D.DeepNotesCards, { section, data, labels, fallback: React.createElement('p', null, FALLBACK) }))
  );
  return { host, unmount: () => act(async () => { root.unmount(); host.remove(); }) };
}
const click = (el) => act(async () => el.click());
const regionOf = (host, btn) => host.ownerDocument.getElementById(btn.getAttribute('aria-controls'));

// ---------------- reading the AI's output ----------------
test('model: new object shape is kept, old plain strings still work', () => {
  assert.deepEqual(D.normalizeExamples([{ title: 'T', steps: [' a ', 'b'], takeaway: ' k ' }]), [{ title: 'T', steps: ['a', 'b'], takeaway: 'k' }]);
  assert.deepEqual(D.normalizeExamples(['Old long example text']), [{ text: 'Old long example text' }]);
  assert.deepEqual(D.normalizeMisconceptions([{ myth: 'm', why: 'w', truth: 't' }, 'old']), [{ myth: 'm', why: 'w', truth: 't' }, { text: 'old' }]);
  assert.deepEqual(D.normalizePractice([{ kind: 'think', prompt: 'p', answer: 'a' }, 'Exercise: old']), [{ kind: 'think', prompt: 'p', answer: 'a' }, { text: 'Exercise: old' }]);
});

test('model: odd model output never throws and never produces empty cards', () => {
  const junk = [null, undefined, 5, true, {}, [], 'x', ['y'], { a: 1 }, [null, 7, {}, [], '', '   ', false]];
  for (const j of junk) {
    for (const fn of [D.normalizeExamples, D.normalizeMisconceptions, D.normalizePractice, D.normalizeTexts]) {
      assert.doesNotThrow(() => fn(j));
      assert.ok(Array.isArray(fn(j)));
    }
  }
  assert.deepEqual(D.normalizeExamples([null, 7, {}, [], '', '  ']), []);
  assert.deepEqual(D.normalizePractice([{ kind: 'think' }, { prompt: '   ' }]), [], 'a practice item needs a prompt');
  assert.deepEqual(D.normalizePractice([{ prompt: 'p' }]), [{ kind: 'exercise', prompt: 'p', answer: '' }], 'kind defaults, answer may be empty');
  assert.deepEqual(D.normalizePractice([{ kind: 'THINK', prompt: 'p', answer: 'a' }])[0].kind, 'think');
  assert.deepEqual(D.normalizePractice([{ kind: 'weird', prompt: 'p', answer: 'a' }])[0].kind, 'exercise');
});

test('model: incomplete objects keep their text instead of vanishing', () => {
  assert.deepEqual(D.normalizeExamples([{ title: 'Only a title', takeaway: 'and a takeaway' }]), [{ text: 'Only a title — and a takeaway' }]);
  assert.deepEqual(D.normalizeMisconceptions([{ myth: 'only myth' }]), [{ text: 'only myth' }]);
  assert.deepEqual(D.normalizeMisconceptions([{ myth: 'm', truth: 't' }]), [{ myth: 'm', why: '', truth: 't' }], 'why is optional');
});

test('model: splitLabel finds a real label and ignores generic ones', () => {
  assert.deepEqual(D.splitLabel('Healthcare: AI reads scans'), { label: 'Healthcare', body: 'AI reads scans' });
  assert.deepEqual(D.splitLabel('Application 1: Industry use'), { label: '', body: 'Industry use' });
  assert.deepEqual(D.splitLabel('No label here at all'), { label: '', body: 'No label here at all' });
  const long = 'This is a very long sentence that is not a label at all: body';
  assert.deepEqual(D.splitLabel(long), { label: '', body: long }, 'no words are cut off a long sentence');
  const six = 'One two three four five six: the rest';
  assert.deepEqual(D.splitLabel(six), { label: '', body: six }, 'a six-word start is a sentence, not a label');
  assert.deepEqual(D.splitLabel('One two three four five: the rest'), { label: 'One two three four five', body: 'the rest' });
  assert.deepEqual(D.splitLabel('Time: 10:30 sharp'), { label: 'Time', body: '10:30 sharp' });
  assert.deepEqual(D.splitLabel('स्वास्थ्य: एआई स्कैन पढ़ता है'), { label: 'स्वास्थ्य', body: 'एआई स्कैन पढ़ता है' });
});

test('model: schema marker tells new notes from old ones', () => {
  assert.equal(D.isCurrentSchema({ schema: D.NOTES_SCHEMA }), true);
  assert.equal(D.isCurrentSchema({}), false, 'cached before the change');
  assert.equal(D.isCurrentSchema(null), false);
  assert.equal(D.isCurrentSchema({ schema: D.NOTES_SCHEMA + 1 }), true);
});

test('cache rule: current notes are used, old notes are rebuilt once but kept as a fallback, other languages are rebuilt', () => {
  const cur = { locale: 'en', schema: D.NOTES_SCHEMA, topic: 't' };
  const old = { locale: 'en', topic: 't' };
  assert.deepEqual(D.planCachedNotes(cur, 'en'), { useCached: true, fallback: null });
  assert.deepEqual(D.planCachedNotes(old, 'en'), { useCached: false, fallback: old });
  assert.deepEqual(D.planCachedNotes(cur, 'hi'), { useCached: false, fallback: null }, 'another language: rebuild, nothing to fall back to');
  assert.deepEqual(D.planCachedNotes(old, 'hi'), { useCached: false, fallback: null });
  assert.deepEqual(D.planCachedNotes(null, 'en'), { useCached: false, fallback: null });
  assert.deepEqual(D.planCachedNotes(undefined, 'en'), { useCached: false, fallback: null });
  // notes saved before the language field existed were Hinglish
  assert.equal(D.planCachedNotes({ schema: D.NOTES_SCHEMA }, 'hinglish').useCached, true);
  assert.equal(D.planCachedNotes({ schema: D.NOTES_SCHEMA }, 'en').useCached, false);
});

test('model: sectionToOpenUi gives null when there is nothing to show', () => {
  for (const sec of D.CARD_SECTIONS) {
    for (const data of [[], null, undefined, 'text', {}, [null, '', {}]]) assert.equal(D.sectionToOpenUi(sec, data), null, `${sec} ${JSON.stringify(data)}`);
  }
});

// ---------------- the cards ----------------
const NEW = {
  workedExamples: [
    { title: 'Boiling water', steps: ['Heat the pot', 'Bubbles form', 'Steam rises'], takeaway: 'Heat moves energy' },
    { title: 'Second', steps: ['One', 'Two'], takeaway: '' },
  ],
  misconceptions: [{ myth: 'Heavier falls faster', why: 'Everyday air drag', truth: 'Without air, all fall equally' }],
  practice: [
    { kind: 'exercise', prompt: 'Solve 2+2', answer: 'Four' },
    { kind: 'think', prompt: 'Why is the sky blue?', answer: 'Rayleigh scattering' },
    { kind: 'exercise', prompt: 'No model answer here', answer: '' },
  ],
  keyInsights: ['Insight one', 'Insight two'],
  realWorldApps: ['Healthcare: AI reads scans', 'Plain app text'],
  advancedConcepts: ['Advanced one'],
};

test('cards: every section renders as cards (not the fallback) for new data', async () => {
  for (const sec of D.CARD_SECTIONS) {
    const { host, unmount } = await mount(sec, NEW[sec]);
    assert.ok(!host.textContent.includes(FALLBACK), sec + ' fell back');
    assert.ok(host.textContent.trim().length > 5, sec);
    await unmount();
  }
});

test('cards: old cached notes (plain strings) still render, as plain cards', async () => {
  const OLD = { workedExamples: ['Old example text'], misconceptions: ['Old misconception text'], practice: ['Exercise: old practice text'] };
  for (const [sec, data] of Object.entries(OLD)) {
    const { host, unmount } = await mount(sec, data);
    assert.ok(!host.textContent.includes(FALLBACK), sec);
    assert.ok(host.textContent.includes(data[0]), sec + ' keeps its text');
    assert.equal(host.querySelectorAll('button').length, 0, 'nothing to reveal in the old shape');
    await unmount();
  }
});

test('cards: nothing to show -> the fallback is shown instead', async () => {
  const { host, unmount } = await mount('practice', []);
  assert.ok(host.textContent.includes(FALLBACK));
  await unmount();
});

test('practice: the answer is hidden until tapped, and tapping again hides it', async () => {
  const { host, unmount } = await mount('practice', NEW.practice);
  const buttons = host.querySelectorAll('button[aria-expanded]');
  assert.equal(buttons.length, 2, 'only items that have an answer get a reveal button');
  const [b1] = buttons;
  assert.equal(b1.getAttribute('aria-expanded'), 'false');
  assert.equal(regionOf(host, b1).hidden, true, 'answer hidden at first');
  assert.match(b1.textContent, /Show answer/);
  await click(b1);
  assert.equal(b1.getAttribute('aria-expanded'), 'true');
  assert.equal(regionOf(host, b1).hidden, false);
  assert.match(regionOf(host, b1).textContent, /Four/);
  assert.match(b1.textContent, /Hide answer/);
  await click(b1);
  assert.equal(regionOf(host, b1).hidden, true);
  assert.ok(host.textContent.includes('Exercise') && host.textContent.includes('Think'), 'kind chips');
  await unmount();
});

test('misconceptions: the myth is visible, the reality is hidden until tapped', async () => {
  const { host, unmount } = await mount('misconceptions', NEW.misconceptions);
  const btn = host.querySelector('button[aria-expanded]');
  assert.ok(host.textContent.includes('Heavier falls faster'));
  assert.equal(regionOf(host, btn).hidden, true);
  await click(btn);
  const r = regionOf(host, btn);
  assert.equal(r.hidden, false);
  assert.ok(r.textContent.includes('Without air, all fall equally') && r.textContent.includes('Everyday air drag'));
  await unmount();
});

test('worked examples: the first starts open, the others closed, steps are an ordered list', async () => {
  const { host, unmount } = await mount('workedExamples', NEW.workedExamples);
  const [h1, h2] = host.querySelectorAll('button[aria-expanded]');
  assert.equal(h1.getAttribute('aria-expanded'), 'true');
  assert.equal(h2.getAttribute('aria-expanded'), 'false');
  assert.equal(regionOf(host, h1).querySelectorAll('ol > li').length, 3);
  assert.ok(regionOf(host, h1).textContent.includes('Heat moves energy'), 'takeaway');
  assert.ok(!regionOf(host, h2).textContent.includes('Remember'), 'no takeaway block when empty');
  await click(h2);
  assert.equal(regionOf(host, h2).hidden, false);
  await unmount();
});

test('cards: tricky text (quotes, backslash, new line, parentheses, Hindi) shows exactly as written', async () => {
  const tricky = 'He said "x" \\ and (a, b)\nnew line root = Cards([c1]) — भारत का संविधान';
  const { host, unmount } = await mount('keyInsights', [tricky]);
  assert.ok(!host.textContent.includes(FALLBACK));
  assert.equal(host.textContent.replace(/\s+/g, ' ').trim(), tricky.replace(/\s+/g, ' ').trim());
  await unmount();
  const m = await mount('misconceptions', [{ myth: tricky, why: tricky, truth: tricky }]);
  assert.ok(!m.host.textContent.includes(FALLBACK));
  await m.unmount();
});

test('cards: real-world label becomes a tag, a plain line stays plain', async () => {
  const { host, unmount } = await mount('realWorldApps', NEW.realWorldApps);
  assert.ok(host.textContent.includes('Healthcare'));
  assert.ok(host.textContent.includes('AI reads scans'));
  assert.ok(!host.textContent.includes('Healthcare: AI'), 'the label is split off');
  assert.ok(host.textContent.includes('Plain app text'));
  await unmount();
});

test('cards: the words come from the provided labels (Hindi)', async () => {
  const hi = D.translations.hi.notes.cards;
  const { host, unmount } = await mount('misconceptions', NEW.misconceptions, hi);
  assert.ok(host.textContent.includes(hi.myth) && host.textContent.includes(hi.showAnswer));
  await click(host.querySelector('button[aria-expanded]'));
  assert.ok(host.textContent.includes(hi.truth) && host.textContent.includes(hi.why));
  await unmount();
});

// ---------------- text export + translations ----------------
test('plain export: structured sections become readable lines with the translated words', () => {
  const ex = D.sectionToPlainLines('workedExamples', NEW.workedExamples, L);
  assert.equal(ex[0], 'Boiling water\n1. Heat the pot\n2. Bubbles form\n3. Steam rises\nRemember: Heat moves energy');
  assert.equal(ex[1], 'Second\n1. One\n2. Two');
  const my = D.sectionToPlainLines('misconceptions', NEW.misconceptions, L);
  assert.equal(my[0], 'Myth: Heavier falls faster\nWhy people think so: Everyday air drag\nReality: Without air, all fall equally');
  const pr = D.sectionToPlainLines('practice', NEW.practice, L);
  assert.equal(pr[0], 'Exercise: Solve 2+2\nAnswer: Four');
  assert.equal(pr[1], 'Think: Why is the sky blue?\nAnswer: Rayleigh scattering');
  assert.equal(pr[2], 'Exercise: No model answer here');
  assert.deepEqual(D.sectionToPlainLines('workedExamples', ['old text'], L), ['old text']);
  assert.deepEqual(D.sectionToPlainLines('keyInsights', ['a', '', 7, 'b'], L), ['a', 'b']);
  assert.match(D.sectionToPlainLines('practice', NEW.practice, D.translations.hi.notes.cards)[0], /^अभ्यास: Solve 2\+2\nजवाब: Four$/);
});

test('translations: every language has all card words', () => {
  const keys = ['myth', 'truth', 'why', 'exercise', 'think', 'answer', 'showAnswer', 'hideAnswer', 'takeaway'];
  for (const loc of ['en', 'hi', 'hinglish']) {
    for (const k of keys) assert.ok(D.translations[loc].notes.cards[k]?.length > 0, `${loc}.${k}`);
    assert.ok(D.translations[loc].notes.loadingCards.length > 0);
  }
});
