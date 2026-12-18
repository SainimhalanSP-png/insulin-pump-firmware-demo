import test from 'node:test';
import assert from 'node:assert/strict';
import { insulinOnBoard, correctionDose } from '../src/iob.js';

const MIN = 60000;

test('PUMP-3: dose calculation uses current insulin on board', () => {
  const now = 1000 * MIN;
  const boluses = [{ units: 4, at: now - 120 * MIN }, { units: 5, at: now - 300 * MIN }];
  assert.equal(insulinOnBoard(boluses, now), 2);
  assert.equal(correctionDose(3, 2), 1);
  assert.equal(correctionDose(1, 2), 0);
});
