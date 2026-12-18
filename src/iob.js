/** PUMP-3: insulin still active from earlier boluses, using a linear decay over the action time. */
export function insulinOnBoard(boluses, now, actionMinutes = 240) {
  return boluses.reduce((total, b) => {
    const age = (now - b.at) / 60000;
    if (age < 0 || age >= actionMinutes) return total;
    return total + b.units * (1 - age / actionMinutes);
  }, 0);
}

/** A correction dose is reduced by the insulin on board, and is never negative. */
export const correctionDose = (needed, onBoard) => Math.max(0, needed - onBoard);
