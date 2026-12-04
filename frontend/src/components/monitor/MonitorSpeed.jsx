import { getSpeedBands } from "../../utils/chartStats.js";
import MonitorPanel from "./MonitorPanel.jsx";

// Full class names on purpose, so Tailwind finds them.
const barColors = {
  fast: "bg-emerald-500",
  good: "bg-sky-500",
  slow: "bg-amber-500",
  verySlow: "bg-red-500",
};

const dotColors = barColors;

// How fast the site answered: the share of time slices in each speed band.
export default function MonitorSpeed({ history }) {
  const bands = getSpeedBands(history.points);
  const hasData = bands.some((band) => band.count > 0);

  return (
    <MonitorPanel
      id="speed-title"
      tone="amber"
      icon="zap"
      title="Response speed"
      subtitle="Share of time slices by response time"
    >
      {hasData ? (
        <ul className="space-y-4">
          {bands.map((band) => (
            <li key={band.key}>
              <div className="flex items-center justify-between gap-3 text-sm">
                <span className="flex min-w-0 items-center gap-2 text-slate-700">
                  <span
                    className={`h-2 w-2 shrink-0 rounded-full ${dotColors[band.key]}`}
                  />
                  <span className="truncate">{band.label}</span>
                </span>
                <span className="shrink-0 text-xs text-slate-500">
                  {band.count} {band.count === 1 ? "slice" : "slices"} ·{" "}
                  <span className="font-semibold text-slate-800">
                    {band.percent}%
                  </span>
                </span>
              </div>
              {/* The width is a number we calculate, so it needs an inline style. */}
              <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-100">
                <div
                  className={`h-full rounded-full transition-all duration-500 motion-reduce:transition-none ${barColors[band.key]}`}
                  style={{ width: `${band.percent}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <p className="rounded-xl border border-dashed border-slate-300 py-8 text-center text-sm text-slate-600">
          No response times in this window yet.
        </p>
      )}
    </MonitorPanel>
  );
}
