import test from 'node:test';
import assert from 'node:assert/strict';
import { toDeliverable } from '../src/units.js';

test('doses are rounded to 0.05 U steps', () => {
  assert.equal(toDeliverable(1.02), 1);
  assert.equal(toDeliverable(1.03), 1.05);
});
