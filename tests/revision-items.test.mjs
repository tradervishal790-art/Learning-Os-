import test from 'node:test';
import assert from 'node:assert/strict';
import { loadTs } from './helpers.mjs';

const store = await loadTs('src/revisionItemsStore.ts');

const item = (addedOn, id = 'video:abc') => ({ id, kind: 'video', refId: 'abc', title: 'T', addedOn });

test('schedule is exactly 1, 3, 5, 7, 15 (no 30 / 60)', () => {
  assert.deepEqual([...store.REVISION_DAYS], [1, 3, 5, 7, 15]);
});

test('an item is due only on day 1, 3, 5, 7 and 15 after it was added', () => {
  const added = '2026-11-01';
  const due = [];
  for (let d = 0; d <= 40; d++) {
    const day = new Date(Date.UTC(2026, 10, 1 + d)).toISOString().slice(0, 10);
    if (store.getItemsDueOn(day, [item(added)]).length) due.push(d);
  }
  assert.deepEqual(due, [1, 3, 5, 7, 15]);
});

test('the day it is added is day 0, so it is not due that day', () => {
  assert.equal(store.getItemsDueOn('2026-11-01', [item('2026-11-01')]).length, 0);
});

test('calendar-day maths survives month and year ends', () => {
  assert.equal(store.calendarDaysBetween('2026-12-30', '2027-01-02'), 3);
  assert.equal(store.calendarDaysBetween('2026-02-27', '2026-03-01'), 2);
});

test('due items carry the day number', () => {
  const [d] = store.getItemsDueOn('2026-11-06', [item('2026-11-01')]);
  assert.equal(d.day, 5);
});
