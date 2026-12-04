import { Link } from "react-router-dom";
import { timeAgo } from "../utils/formatTime.js";
import { monitorState } from "../utils/monitorState.js";
import NavIcon from "./navbar/NavIcon.jsx";
import StatusBadge from "./StatusBadge.jsx";
import UptimeCell from "./UptimeCell.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// The shape of every button, then the colours for a normal and a danger one.
const buttonBase = `inline-flex items-center gap-1.5 rounded-lg border bg-white px-3 py-1.5 text-sm font-medium transition-colors disabled:opacity-60 ${focus}`;
const neutral = "border-slate-300 text-slate-700 hover:bg-slate-50";
const danger = "border-red-200 text-red-700 hover:bg-red-50";

// The colour stripe on the left edge of the card.
const stripe = {
  up: "bg-emerald-400",
  down: "bg-red-400",
  pending: "bg-amber-400",
  paused: "bg-slate-300",
};

// A soft tint and border behind the card, by state. Paused and up stay plain.
const tint = {
  up: "border-slate-200 bg-white",
  down: "border-red-200 bg-linear-to-br from-red-50 to-white",
  pending: "border-amber-200 bg-linear-to-br from-amber-50 to-white",
  paused: "border-slate-200 bg-white",
};

// The line that says what the latest check found.
function describeCheck(monitor) {
  if (!monitor.isActive) {
    return { text: "Paused. Not being checked.", isProblem: false };
  }

  if (monitor.status === "pending" && !monitor.lastCheckedAt) {
    return { text: "Waiting for the first check...", isProblem: false };
  }

  const checked = `checked ${timeAgo(monitor.lastCheckedAt)}`;

  // The last check failed, but not often enough yet to call the monitor down.
  if (monitor.lastError && monitor.status !== "down") {
    return {
      text: `${monitor.lastError}, ${checked}. Checking again to confirm.`,
      isProblem: true,
    };
  }

  if (monitor.status === "up") {
    return {
      text: `Responded in ${monitor.lastResponseTimeMs} ms, ${checked}`,
      isProblem: false,
    };
  }

  return { text: `${monitor.lastError}, ${checked}`, isProblem: true };
}

// One monitor in the list. It only shows data. The page decides what
// Pause and Delete do. Edit and Details are links.
export default function MonitorCard({
  monitor,
  summary,
  busy,
  onToggle,
  onDelete,
}) {
  const unit = monitor.intervalMinutes === 1 ? "minute" : "minutes";
  const check = describeCheck(monitor);
  const state = monitorState(monitor);

  return (
    <li
      className={`relative flex flex-col overflow-hidden rounded-2xl border p-5 shadow-sm transition-shadow hover:shadow-md motion-reduce:transition-none ${tint[state]}`}
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-0 left-0 w-1 ${stripe[state]}`}
      />

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-semibold text-slate-900">
            <Link
              to={`/monitors/${monitor._id}`}
              className={`rounded hover:text-emerald-700 hover:underline ${focus}`}
            >
              {monitor.name}
            </Link>
          </h2>
          <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
            <NavIcon name="globe" className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate">{monitor.url}</span>
          </p>
        </div>
        <StatusBadge monitor={monitor} />
      </div>

      <p
        className={`mt-4 flex items-start gap-2 rounded-xl px-3 py-2 text-sm ${
          check.isProblem
            ? "bg-red-50 text-red-700"
            : "bg-slate-50 text-slate-600"
        }`}
      >
        <NavIcon
          name={check.isProblem ? "incidents" : "clock"}
          className="mt-0.5 h-4 w-4 shrink-0"
        />
        <span className="min-w-0 wrap-break-words">{check.text}</span>
      </p>

      <div className="mt-4 pb-4">
        <UptimeCell summary={summary} />
      </div>

      <div className="mt-auto flex flex-wrap items-center justify-between gap-3 border-t border-slate-100 pt-4">
        <p className="text-xs text-slate-500">
          Checks every {monitor.intervalMinutes} {unit}
        </p>

        <div className="flex flex-wrap gap-2">
          <Link
            to={`/monitors/${monitor._id}`}
            className={`${buttonBase} ${neutral}`}
          >
            <NavIcon name="chart" className="h-4 w-4 text-slate-400" />
            Details
          </Link>
          <Link
            to={`/monitors/${monitor._id}/edit`}
            className={`${buttonBase} ${neutral}`}
          >
            <NavIcon name="edit" className="h-4 w-4 text-slate-400" />
            Edit
          </Link>
          <button
            type="button"
            onClick={onToggle}
            disabled={busy}
            className={`${buttonBase} ${neutral}`}
          >
            <NavIcon
              name={monitor.isActive ? "pause" : "play"}
              className="h-4 w-4 text-slate-400"
            />
            {monitor.isActive ? "Pause" : "Resume"}
          </button>
          <button
            type="button"
            onClick={onDelete}
            disabled={busy}
            className={`${buttonBase} ${danger}`}
          >
            <NavIcon name="trash" className="h-4 w-4" />
            Delete
          </button>
        </div>
      </div>
    </li>
  );
}
