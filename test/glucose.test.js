import test from 'node:test';
import assert from 'node:assert/strict';
import { isStale, shouldSuspend } from '../src/glucose.js';

const MIN = 60000;

test('PUMP-4: readings older than 15 minutes are stale', () => {
  assert.equal(isStale({ at: 0 }, 15 * MIN), false);
  assert.equal(isStale({ at: 0 }, 16 * MIN), true);
});

test('PUMP-10: delivery is suspended below 70 mg/dL on a current reading', () => {
  assert.equal(shouldSuspend({ at: 0, mgDl: 69 }, MIN), true);
  assert.equal(shouldSuspend({ at: 0, mgDl: 70 }, MIN), false);
  assert.equal(shouldSuspend({ at: 0, mgDl: 60 }, 20 * MIN), false);
});
