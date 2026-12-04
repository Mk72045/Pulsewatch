import NavIcon from "../navbar/NavIcon.jsx";

// Shown when the latest check failed. If the monitor is not down yet, it says
// that Pulsewatch is checking again before it opens an incident.
export default function MonitorLastError({ monitor }) {
  if (!monitor.lastError || !monitor.isActive) {
    return null;
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-red-200 bg-linear-to-r from-red-50 to-white p-4 shadow-sm"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">
        <NavIcon name="incidents" className="h-5 w-5" />
      </span>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-red-800">
          Last check reported a problem
        </p>
        <p className="mt-0.5 text-sm wrap-break-words text-red-700">
          {monitor.lastError}
          {monitor.status !== "down"
            ? ". Checking again to confirm before opening an incident."
            : ""}
        </p>
      </div>
    </div>
  );
}
