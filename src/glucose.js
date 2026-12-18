export const STALE_AFTER_MINUTES = 15;
export const SUSPEND_BELOW_MG_DL = 70;

/** PUMP-4: readings older than 15 minutes are flagged stale. */
export const isStale = (reading, now) => (now - reading.at) / 60000 > STALE_AFTER_MINUTES;
