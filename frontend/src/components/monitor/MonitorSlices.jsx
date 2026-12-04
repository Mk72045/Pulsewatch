import { getFailedSlices, getSlowestSlices } from "../../utils/chartStats.js";
import { formatDateTime } from "../../utils/formatTime.js";
import NavIcon from "../navbar/NavIcon.jsx";
import MonitorPanel from "./MonitorPanel.jsx";

function SliceRow({ at, value, valueClass }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-lg bg-slate-50 px-3 py-2 text-sm">
      <time dateTime={at} className="min-w-0 truncate text-slate-600">
        {formatDateTime(at)}
      </time>
      <span className={`shrink-0 font-semibold ${valueClass}`}>{value}</span>
    </li>
  );
}

const heading = "text-xs font-semibold tracking-wide text-slate-500 uppercase";

// The moments worth a look in the chosen window: the slowest slices, and the
// latest slices that had failed checks.
export default function MonitorSlices({ history }) {
  const slowest = getSlowestSlices(history.points);
  const failed = getFailedSlices(history.points);

  return (
    <MonitorPanel
      id="slices-title"
      tone="rose"
      icon="incidents"
      title="Notable slices"
      subtitle="Taken from the chart's time slices"
    >
      <div className="space-y-5">
        <div>
          <h3 className={heading}>Slowest</h3>
          {slowest.length > 0 ? (
            <ul className="mt-2 space-y-1.5">
              {slowest.map((point) => (
                <SliceRow
                  key={point.at}
                  at={point.at}
                  value={`${point.avgResponseTimeMs} ms`}
                  valueClass="text-amber-800"
                />
              ))}
            </ul>
          ) : (
            <p className="mt-2 text-sm text-slate-600">
              No response times in this window yet.
            </p>
          )}
        </div>

        <div>
          <h3 className={heading}>With failed checks</h3>
          {failed.items.length > 0 ? (
            <>
              <ul className="mt-2 space-y-1.5">
                {failed.items.map((point) => (
                  <SliceRow
                    key={point.at}
                    at={point.at}
                    value={`${Math.round(point.okRatio * 100)}% of ${point.checks} passed`}
                    valueClass="text-red-700"
                  />
                ))}
              </ul>
              {failed.total > failed.items.length ? (
                <p className="mt-2 text-xs text-slate-500">
                  Showing the latest {failed.items.length} of {failed.total}.
                </p>
              ) : null}
            </>
          ) : (
            <p className="mt-2 flex items-center gap-2 rounded-xl bg-emerald-50 px-3 py-2.5 text-sm text-emerald-800 ring-1 ring-emerald-100">
              <NavIcon name="check" className="h-4 w-4 shrink-0" />
              No failed checks in this window.
            </p>
          )}
        </div>
      </div>
    </MonitorPanel>
  );
}
