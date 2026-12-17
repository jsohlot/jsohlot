import assert from 'node:assert/strict';
import { test } from 'node:test';

import { sampleWeek, summarizeSleep } from './summary.mjs';

test('a complete week averages all seven recorded nights', () => {
  assert.deepEqual(summarizeSleep(sampleWeek()), {
    recordedNights: 7,
    totalNights: 7,
    meanMinutes: 3167 / 7,
  });
});

test('a missing wearable reading is excluded and its check-in remains', () => {
  const days = sampleWeek(true);
  assert.deepEqual(days.find(({ day }) => day === 'Thu'), {
    day: 'Thu',
    sleepMinutes: null,
    checkIn: 'Woke up twice',
  });
  assert.deepEqual(summarizeSleep(days), {
    recordedNights: 6,
    totalNights: 7,
    meanMinutes: 2777 / 6,
  });
});

test('a week with only check-ins has no wearable average', () => {
  const days = sampleWeek().map((day) => ({ ...day, sleepMinutes: null }));
  assert.deepEqual(summarizeSleep(days), {
    recordedNights: 0,
    totalNights: 7,
    meanMinutes: null,
  });
});
