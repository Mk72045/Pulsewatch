import { monitorState } from "../../utils/monitorState.js";
import NavIcon from "../navbar/NavIcon.jsx";

// The mean of the 24 hour uptime of every monitor that has checks.
function averageUptime(monitors, summaryById) {
  const values = monitors
    .map((monitor) => summaryById[monitor._id]?.uptimePercent)
    .filter((value) => typeof value === "number");

  if (values.length === 0) {
    return null;
  }

  const sum = values.reduce((total, value) => total + value, 0);

  return {
    percent: Math.round((sum / values.length) * 100) / 100,
    count: values.length,
  };
}

// One tinted tile: icon and label on top, the content below.
// Full class names are passed in, so Tailwind finds them.
function Tile({ box, chip, icon, label, children }) {
  return (
    <li
      className={`min-w-0 rounded-2xl border p-3.5 shadow-sm sm:p-4 ${box}`}
    >
      <div className="flex items-center gap-2.5">
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${chip}`}
        >
          <NavIcon name={icon} className="h-5 w-5" />
        </span>
        <p className="min-w-0 text-xs leading-tight font-medium text-slate-600">
          {label}
        </p>
      </div>
      {children}
    </li>
  );
}

const valueClass = "mt-2 text-2xl font-bold sm:text-3xl";
const hintClass = "mt-0.5 text-xs text-slate-500";

export default function DashboardStats({ monitors, summaryById, max }) {
  const total = monitors.length;
  const states = monitors.map(monitorState);
  const up = states.filter((state) => state === "up").length;
  const down = states.filter((state) => state === "down").length;
  const average = averageUptime(monitors, summaryById);

  const percent = Math.min(100, Math.round((total / max) * 100));

  // The bar warns before the limit is reached.
  let barColor = "bg-emerald-500";

  if (percent >= 100) {
    barColor = "bg-red-500";
  } else if (percent >= 80) {
    barColor = "bg-amber-500";
  }

  // Same colour rule as the uptime on each card.
  let averageTone = "text-slate-900";

  if (average) {
    if (average.percent >= 99.5) {
      averageTone = "text-emerald-700";
    } else if (average.percent >= 95) {
      averageTone = "text-amber-700";
    } else {
      averageTone = "text-red-700";
    }
  }

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <Tile
        box="border-violet-200 bg-violet-50"
        chip="bg-violet-100 text-violet-600"
        icon="server"
        label="Monitors used"
      >
        <p className={`${valueClass} text-violet-900`}>
          {total}{" "}
          <span className="text-sm font-medium text-slate-400">/ {max}</span>
        </p>
        <div
          role="progressbar"
          aria-label="Monitors used"
          aria-valuenow={total}
          aria-valuemin={0}
          aria-valuemax={max}
          className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-violet-100"
        >
          {/* The width is a number we calculate, so it needs an inline style. */}
          <div
            className={`h-full rounded-full transition-all duration-500 motion-reduce:transition-none ${barColor}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </Tile>

      <Tile
        box="border-emerald-200 bg-emerald-50"
        chip="bg-emerald-100 text-emerald-600"
        icon="check"
        label="Up now"
      >
        <p className={`${valueClass} text-emerald-800`}>{up}</p>
        <p className={hintClass}>Responding normally</p>
      </Tile>

      <Tile
        box={
          down > 0
            ? "border-red-300 bg-red-100"
            : "border-red-100 bg-red-50/70"
        }
        chip="bg-red-100 text-red-600"
        icon="incidents"
        label="Down now"
      >
        <p
          className={`${valueClass} ${down > 0 ? "text-red-700" : "text-slate-900"}`}
        >
          {down}
        </p>
        <p className={hintClass}>
          {down > 0 ? "Needs your attention" : "Nothing is down"}
        </p>
      </Tile>

      <Tile
        box="border-sky-200 bg-sky-50"
        chip="bg-sky-100 text-sky-600"
        icon="chart"
        label="Average uptime (24h)"
      >
        <p className={`${valueClass} ${averageTone}`}>
          {average ? `${average.percent}%` : "n/a"}
        </p>
        <p className={hintClass}>
          {average
            ? `Across ${average.count} ${average.count === 1 ? "monitor" : "monitors"}`
            : "No checks in 24h"}
        </p>
      </Tile>
    </ul>
  );
}