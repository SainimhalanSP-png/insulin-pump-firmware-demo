import test from 'node:test';
import assert from 'node:assert/strict';
import { canCompleteBolus } from '../src/battery.js';

test('PUMP-8: bolus is blocked when the battery cannot complete it', () => {
  assert.equal(canCompleteBolus(10, 5), true);
  assert.equal(canCompleteBolus(10, 4), false);
});
