export const SIGNAL_LOSS_ALERT_MINUTES = 20;

/** PUMP-5: alert no later than 20 minutes after the last sensor signal. */
export const signalLossAlert = (lastSignalAt, now) => (now - lastSignalAt) / 60000 >= SIGNAL_LOSS_ALERT_MINUTES;
