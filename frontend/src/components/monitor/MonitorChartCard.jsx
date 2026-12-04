import { CHART_RANGES } from "../../utils/constants.js";
import ResponseChart from "../ResponseChart.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// The chart card: a title, the range switch, and the chart with its own
// loading and error states. "status" is the state of the history request.
export default function MonitorChartCard({
  range,
  onRange,
  history,
  status,
  spanHours,
}) {
  return (
    <section
      aria-labelledby="chart-title"
      className="min-w-0 rounded-2xl border border-slate-200 bg-white/90 p-4 shadow-sm sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 id="chart-title" className="text-lg font-semibold text-slate-900">
            Response time
          </h2>
          <p className="text-sm text-slate-500">
            Average per time slice, with an uptime strip below.
          </p>
        </div>

        <div
          role="group"
          aria-label="Chart time range"
          className="inline-flex rounded-xl bg-slate-100 p-1"
        >
          {CHART_RANGES.map((option) => (
            <button
              key={option.key}
              type="button"
              onClick={() => onRange(option.key)}
              aria-pressed={range === option.key}
              className={`rounded-lg px-3 py-1.5 text-sm font-medium transition-colors ${focus} ${
                range === option.key
                  ? "bg-slate-900 text-white shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {option.label}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-5">
        {status === "loading" ? (
          <div className="h-56 animate-pulse rounded-xl bg-slate-100 motion-reduce:animate-none" />
        ) : null}

        {status === "error" ? (
          <p className="rounded-xl border border-dashed border-slate-300 py-10 text-center text-sm text-slate-600">
            Could not load the history for this monitor.
          </p>
        ) : null}

        {status === "ready" && history ? (
          <ResponseChart points={history.points} spanHours={spanHours} />
        ) : null}
      </div>
    </section>
  );
}
