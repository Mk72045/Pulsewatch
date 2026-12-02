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

  // Full class names on purpose, so Tailwind finds them.
  const tiles = [
    {
      label: "Up now",
      value: up,
      hint: "Responding normally",
      icon: "check",
      chip: "bg-emerald-100 text-emerald-600",
      card: "border-slate-200 bg-white",
    },
    {
      label: "Down now",
      value: down,
      hint: down > 0 ? "Needs your attention" : "Nothing is down",
      icon: "incidents",
      chip: "bg-red-100 text-red-600",
      card: down > 0 ? "border-red-200 bg-red-50" : "border-slate-200 bg-white",
    },
    {
      label: "Average uptime (24h)",
      value: average ? `${average.percent}%` : "n/a",
      valueClass: averageTone,
      hint: average
        ? `Across ${average.count} ${average.count === 1 ? "monitor" : "monitors"}`
        : "No checks in 24h",
      icon: "chart",
      chip: "bg-sky-100 text-sky-600",
      card: "border-slate-200 bg-white",
    },
  ];

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <li className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-xl bg-violet-100 text-violet-600">
            <NavIcon name="server" className="h-5 w-5" />
          </span>
          <div>
            <p className="text-xs text-slate-500">Monitors used</p>
            <p className="text-xl font-bold text-slate-900">
              {total}{" "}
              <span className="text-sm font-medium text-slate-400">
                / {max}
              </span>
            </p>
          </div>
        </div>
        <div
          role="progressbar"
          aria-label="Monitors used"
          aria-valuenow={total}
          aria-valuemin={0}
          aria-valuemax={max}
          className="mt-3 h-1.5 overflow-hidden rounded-full bg-slate-100"
        >
          {/* The width is a number we calculate, so it needs an inline style. */}
          <div
            className={`h-full rounded-full transition-all duration-500 motion-reduce:transition-none ${barColor}`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </li>

      {tiles.map((tile) => (
        <li
          key={tile.label}
          className={`rounded-2xl border p-4 shadow-sm ${tile.card}`}
        >
          <div className="flex items-center gap-3">
            <span
              className={`grid h-10 w-10 place-items-center rounded-xl ${tile.chip}`}
            >
              <NavIcon name={tile.icon} className="h-5 w-5" />
            </span>
            <div>
              <p className="text-xs text-slate-500">{tile.label}</p>
              <p
                className={`text-xl font-bold ${tile.valueClass ?? "text-slate-900"}`}
              >
                {tile.value}
              </p>
            </div>
          </div>
          <p className="mt-3 text-xs text-slate-500">{tile.hint}</p>
        </li>
      ))}
    </ul>
  );
}
