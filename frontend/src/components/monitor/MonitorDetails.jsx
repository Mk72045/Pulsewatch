import { formatDateTime, timeAgo } from "../../utils/formatTime.js";
import NavIcon from "../navbar/NavIcon.jsx";
import StatusBadge from "../StatusBadge.jsx";
import MonitorPanel from "./MonitorPanel.jsx";
import MonitorUrl from "./MonitorUrl.jsx";

// One labelled fact. Full class names are passed in, so Tailwind finds them.
function Row({ icon, chip, label, children }) {
  return (
    <div className="flex items-start gap-3 py-3 first:pt-0 last:pb-0">
      <span
        className={`mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg ${chip}`}
      >
        <NavIcon name={icon} className="h-4 w-4" />
      </span>
      <div className="min-w-0 flex-1">
        <dt className="text-xs text-slate-500">{label}</dt>
        <dd className="mt-0.5 text-sm font-medium wrap-break-words text-slate-900">
          {children}
        </dd>
      </div>
    </div>
  );
}

// The facts about the monitor itself, from the data already loaded. The full
// address is here too, so it can always be read in full.
export default function MonitorDetails({ monitor, className = "" }) {
  // "HTTP 200 · 301 ms". A failed check has no response time, so each part
  // is shown only when it exists. A loose != catches null and undefined.
  const result = [
    monitor.lastStatusCode ? `HTTP ${monitor.lastStatusCode}` : null,
    monitor.lastResponseTimeMs != null
      ? `${monitor.lastResponseTimeMs} ms`
      : null,
  ]
    .filter(Boolean)
    .join(" · ");

  const unit = monitor.intervalMinutes === 1 ? "minute" : "minutes";

  return (
    <MonitorPanel
      id="details-title"
      tone="violet"
      icon="server"
      title="Monitor details"
      subtitle="Everything about this monitor"
      className={className}
    >
      <dl className="divide-y divide-slate-100">
        <Row icon="globe" chip="bg-sky-100 text-sky-600" label="Address">
          <MonitorUrl url={monitor.url} showIcon={false} />
        </Row>

        <Row icon="pulse" chip="bg-emerald-100 text-emerald-600" label="Status">
          <StatusBadge monitor={monitor} />
        </Row>

        <Row icon="refresh" chip="bg-amber-100 text-amber-600" label="Checked">
          Every {monitor.intervalMinutes} {unit}
        </Row>

        <Row
          icon="clock"
          chip="bg-violet-100 text-violet-600"
          label="Last check"
        >
          {monitor.lastCheckedAt ? (
            <>
              {timeAgo(monitor.lastCheckedAt)}
              <span className="mt-0.5 block text-xs font-normal text-slate-500">
                {formatDateTime(monitor.lastCheckedAt)}
              </span>
            </>
          ) : (
            "Never"
          )}
        </Row>

        <Row icon="zap" chip="bg-teal-100 text-teal-600" label="Last result">
          {result || "—"}
        </Row>
      </dl>
    </MonitorPanel>
  );
}
