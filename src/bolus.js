import { toDeliverable } from './units.js';

/** PUMP-1: a single bolus never exceeds the prescribed maximum, and never 25 U. */
export const ABSOLUTE_MAX_BOLUS = 25;

export function limitBolus(requested, prescribedMax) {
  if (!Number.isFinite(requested) || requested < 0) throw new RangeError('Invalid bolus request');
  if (!Number.isFinite(prescribedMax) || prescribedMax <= 0) throw new RangeError('Invalid prescribed maximum');
  return toDeliverable(Math.min(requested, prescribedMax, ABSOLUTE_MAX_BOLUS));
}
