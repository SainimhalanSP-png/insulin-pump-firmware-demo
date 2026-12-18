import test from 'node:test';
import assert from 'node:assert/strict';
import { isStale } from '../src/glucose.js';

const MIN = 60000;

test('PUMP-4: readings older than 15 minutes are stale', () => {
  assert.equal(isStale({ at: 0 }, 15 * MIN), false);
  assert.equal(isStale({ at: 0 }, 16 * MIN), true);
});
