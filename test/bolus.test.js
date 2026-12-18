import test from 'node:test';
import assert from 'node:assert/strict';
import { limitBolus } from '../src/bolus.js';

test('PUMP-1: bolus is capped at the prescribed maximum and at 25 U', () => {
  assert.equal(limitBolus(6, 10), 6);
  assert.equal(limitBolus(12, 10), 10);
  assert.equal(limitBolus(40, 60), 25);
  assert.throws(() => limitBolus(NaN, 10), RangeError);
  assert.throws(() => limitBolus(5, 0), RangeError);
});
