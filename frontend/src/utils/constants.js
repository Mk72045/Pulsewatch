// Keep these in sync with backend/src/config/constants.js.
export const MONITOR_INTERVALS = [1, 5, 10, 30];
export const MAX_MONITORS = import.meta.env.VITE_MAX_MONITORS;
export const REFRESH_SECONDS = 30;

// Failed checks in a row before an incident opens and alerts are sent.
export const FAILED_CHECKS_TO_ALERT = 2;

// The windows the response chart can show. "key" is what the history API
// accepts, "hours" is the length of the window.
export const CHART_RANGES = [
  { key: "6h", label: "6 hours", hours: 6 },
  { key: "24h", label: "24 hours", hours: 24 },
  { key: "7d", label: "7 days", hours: 24 * 7 },
];
