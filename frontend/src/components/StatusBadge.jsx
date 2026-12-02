import { monitorState } from "../utils/monitorState.js";

// Full class names on purpose, so Tailwind finds them.
const styles = {
  up: { badge: "bg-emerald-100 text-emerald-800", dot: "bg-emerald-500" },
  down: { badge: "bg-red-100 text-red-800", dot: "bg-red-500" },
  pending: {
    badge: "bg-amber-100 text-amber-800",
    dot: "animate-pulse bg-amber-500 motion-reduce:animate-none",
  },
  paused: { badge: "bg-slate-200 text-slate-700", dot: "bg-slate-400" },
};

const labels = {
  up: "Up",
  down: "Down",
  pending: "Checking",
  paused: "Paused",
};

export default function StatusBadge({ monitor }) {
  const state = monitorState(monitor);

  return (
    <span
      className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${styles[state].badge}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${styles[state].dot}`} />
      {labels[state]}
    </span>
  );
}
