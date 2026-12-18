/** PUMP-8: a bolus only starts when the battery can finish it, with a 10% reserve. */
export function canCompleteBolus(units, batteryMilliampHours, costPerUnit = 0.4) {
  return batteryMilliampHours >= units * costPerUnit * 1.1;
}
