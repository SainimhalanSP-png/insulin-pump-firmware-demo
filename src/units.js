/** Round to the pump's smallest deliverable step, 0.05 U. */
export const toDeliverable = (units) => Math.round(units * 20) / 20;
