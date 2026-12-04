import { CHART_RANGES } from "../../utils/constants.js";
import ResponseChart from "../ResponseChart.jsx";
import MonitorPanel from "./MonitorPanel.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// The chart card: the range switch, and the chart with its own loading and
// error states. "status" is the state of the history request.
export default function MonitorChartCard({
  range,
  onRange,
  history,
  status,
  spanHours,
}) {
  const rangeSwitch = (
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
  );

  return (
    <MonitorPanel
      id="chart-title"
      tone="emerald"
      icon="chart"
      title="Response time"
      subtitle="Average per time slice, with an uptime strip below."
      action={rangeSwitch}
    >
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
    </MonitorPanel>
  );
}
