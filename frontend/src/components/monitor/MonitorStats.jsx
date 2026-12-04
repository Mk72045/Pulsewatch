import { timeAgo } from "../../utils/formatTime.js";
import NavIcon from "../navbar/NavIcon.jsx";

function uptimeTone(percent) {
  if (percent === null) {
    return "muted";
  }

  if (percent >= 99.5) {
    return "good";
  }

  return percent >= 95 ? "normal" : "bad";
}

// The unit is shown only when there is a real number, so an empty value does not
// get a "%" or "ms" stuck to it while the history is still loading.
// A loose != catches both null and undefined on purpose.
const unitIf = (value, unit) => (value != null ? unit : "");

// The uptime tile changes colour with the number. Full class names on purpose.
const uptimeStyles = {
  good: {
    box: "border-emerald-200 bg-emerald-50",
    chip: "bg-emerald-100 text-emerald-600",
    value: "text-emerald-800",
    bar: "bg-emerald-500",
  },
  normal: {
    box: "border-amber-200 bg-amber-50",
    chip: "bg-amber-100 text-amber-600",
    value: "text-amber-800",
    bar: "bg-amber-500",
  },
  bad: {
    box: "border-red-200 bg-red-50",
    chip: "bg-red-100 text-red-600",
    value: "text-red-700",
    bar: "bg-red-500",
  },
  muted: {
    box: "border-slate-200 bg-white",
    chip: "bg-slate-100 text-slate-500",
    value: "text-slate-500",
    bar: "bg-slate-300",
  },
};

function Tile({
  box,
  chip,
  icon,
  label,
  value,
  unit,
  valueClass,
  hint,
  children,
}) {
  return (
    <li className={`min-w-0 rounded-2xl border p-3.5 shadow-sm sm:p-4 ${box}`}>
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

      <p
        className={`mt-2 truncate text-2xl font-bold sm:text-3xl ${valueClass}`}
      >
        {value}
        {unit ? (
          <span className="ml-1 text-sm font-medium text-slate-500">
            {unit}
          </span>
        ) : null}
      </p>
      {hint ? (
        <p className="mt-0.5 truncate text-xs text-slate-500">{hint}</p>
      ) : null}
      {children}
    </li>
  );
}

export default function MonitorStats({ monitor, history, range }) {
  const uptime = history?.uptimePercent ?? null;
  const uptimeStyle = uptimeStyles[uptimeTone(uptime)];
  const avg = history?.avgResponseTimeMs;

  return (
    <ul className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
      <Tile
        box={uptimeStyle.box}
        chip={uptimeStyle.chip}
        icon="check"
        label={`Uptime (${range})`}
        value={uptime ?? "—"}
        unit={unitIf(uptime, "%")}
        valueClass={uptimeStyle.value}
        hint={history ? `${history.checks} checks` : undefined}
      >
        {/* The width is a number we calculate, so it needs an inline style. */}
        <div
          aria-hidden="true"
          className="mt-2.5 h-1.5 overflow-hidden rounded-full bg-white/80"
        >
          <div
            className={`h-full rounded-full transition-all duration-500 motion-reduce:transition-none ${uptimeStyle.bar}`}
            style={{ width: `${uptime ?? 0}%` }}
          />
        </div>
      </Tile>

      <Tile
        box="border-sky-200 bg-sky-50"
        chip="bg-sky-100 text-sky-600"
        icon="zap"
        label="Average response"
        value={avg ?? "—"}
        unit={unitIf(avg, "ms")}
        valueClass="text-sky-800"
        hint="Successful checks only"
      />

      <Tile
        box="border-violet-200 bg-violet-50"
        chip="bg-violet-100 text-violet-600"
        icon="clock"
        label="Last checked"
        value={monitor.lastCheckedAt ? timeAgo(monitor.lastCheckedAt) : "Never"}
        valueClass="text-violet-900"
        hint={
          monitor.lastStatusCode ? `HTTP ${monitor.lastStatusCode}` : undefined
        }
      />

      <Tile
        box="border-amber-200 bg-amber-50"
        chip="bg-amber-100 text-amber-600"
        icon="refresh"
        label="Check interval"
        value={monitor.intervalMinutes}
        unit={monitor.intervalMinutes === 1 ? "minute" : "minutes"}
        valueClass="text-amber-900"
      />
    </ul>
  );
}
