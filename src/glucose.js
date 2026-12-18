export const STALE_AFTER_MINUTES = 15;
export const SUSPEND_BELOW_MG_DL = 70;

/** PUMP-4: readings older than 15 minutes are flagged stale. */
export const isStale = (reading, now) => (now - reading.at) / 60000 > STALE_AFTER_MINUTES;

/** PUMP-10: suspend delivery when a current reading is below 70 mg/dL. */
export const shouldSuspend = (reading, now) => !isStale(reading, now) && reading.mgDl < SUSPEND_BELOW_MG_DL;
