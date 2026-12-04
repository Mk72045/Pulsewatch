import { getWindowStats } from "../../utils/chartStats.js";
import { CHART_RANGES } from "../../utils/constants.js";

// Counts of the chart's time slices, so one glance shows how the window went.
// Full class names on purpose, so Tailwind finds them.
export default function MonitorInsights({ history, range }) {
  const stats = getWindowStats(history.points);
  const rangeLabel = CHART_RANGES.find((item) => item.key === range)?.label;

  const rows = [
    {
      label: "All checks passed",
      value: stats.up,
      dot: "bg-emerald-500",
      box: "bg-emerald-50 ring-emerald-100",
      text: "text-emerald-800",
    },
    {
      label: "Some failed",
      value: stats.partial,
      dot: "bg-amber-400",
      box: "bg-amber-50 ring-amber-100",
      text: "text-amber-800",
    },
    {
      label: "All failed",
      value: stats.down,
      dot: "bg-red-500",
      box: "bg-red-50 ring-red-100",
      text: "text-red-700",
    },
    {
      label: "No checks",
      value: stats.none,
      dot: "bg-slate-300",
      box: "bg-slate-50 ring-slate-200",
      text: "text-slate-700",
    },
  ];

  return (
    <aside
      aria-label="Window summary"
      className="min-w-0 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm sm:p-5 lg:self-start"
    >
      <h2 className="text-sm font-semibold text-slate-800">
        Last {rangeLabel} at a glance
      </h2>
      <p className="mt-1 text-xs text-slate-500">
        The chart is split into time slices. These are slice counts.
      </p>

      <ul className="mt-4 grid grid-cols-2 gap-2 lg:grid-cols-1">
        {rows.map((row) => (
          <li
            key={row.label}
            className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 ring-1 ${row.box}`}
          >
            <span className="flex min-w-0 items-center gap-2 text-xs text-slate-700 sm:text-sm">
              <span className={`h-2 w-2 shrink-0 rounded-full ${row.dot}`} />
              <span className="truncate">{row.label}</span>
            </span>
            <span className={`text-base font-bold ${row.text}`}>
              {row.value}
            </span>
          </li>
        ))}
      </ul>

      <dl className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-4">
        <div className="rounded-xl bg-sky-50 p-3 ring-1 ring-sky-100">
          <dt className="text-xs text-slate-600">Fastest</dt>
          <dd className="mt-0.5 text-lg font-bold text-sky-800">
            {stats.fastest ?? "—"}
            {stats.fastest !== null ? (
              <span className="ml-1 text-xs font-medium text-slate-500">
                ms
              </span>
            ) : null}
          </dd>
        </div>
        <div className="rounded-xl bg-violet-50 p-3 ring-1 ring-violet-100">
          <dt className="text-xs text-slate-600">Slowest</dt>
          <dd className="mt-0.5 text-lg font-bold text-violet-800">
            {stats.slowest ?? "—"}
            {stats.slowest !== null ? (
              <span className="ml-1 text-xs font-medium text-slate-500">
                ms
              </span>
            ) : null}
          </dd>
        </div>
      </dl>
      <p className="mt-2 text-xs text-slate-500">
        Based on the average response of each time slice.
      </p>
    </aside>
  );
}
