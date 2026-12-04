import { formatDateTime, formatDuration } from "../../utils/formatTime.js";
import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const styles = {
  ongoing: {
    label: "Ongoing",
    icon: "incidents",
    card: "border-red-200 bg-linear-to-r from-red-50 to-white",
    dot: "animate-pulse bg-red-500 motion-reduce:animate-none",
    tile: "bg-red-100 text-red-600",
    badge: "bg-red-100 text-red-800",
    duration: "bg-red-100 text-red-700",
  },
  resolved: {
    label: "Resolved",
    icon: "check",
    card: "border-slate-200 bg-linear-to-r from-emerald-50/60 to-white",
    dot: "bg-emerald-500",
    tile: "bg-emerald-100 text-emerald-600",
    badge: "bg-emerald-100 text-emerald-800",
    duration: "bg-emerald-100 text-emerald-700",
  },
};

const chip =
  "inline-flex max-w-full items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-medium";

// One outage on the timeline. It only shows data.
// Small screens: a card with the badge beside the name and the chips below.
// From 1536px: one wide row, name on the left, chips in the middle, badge on
// the right. The grid "order" classes move the badge after the chips there.
export default function IncidentRow({ incident }) {
  const ongoing = !incident.resolvedAt;
  const style = ongoing ? styles.ongoing : styles.resolved;
  const duration = formatDuration(incident.startedAt, incident.resolvedAt);
  const monitor = incident.monitor;

  return (
    <li className="relative pl-8">
      <span
        aria-hidden="true"
        className={`absolute top-6 left-0 h-3.5 w-3.5 rounded-full ring-4 ring-white 2xl:top-1/2 2xl:-translate-y-1/2 ${style.dot}`}
      />

      <div
        className={`grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-3 gap-y-3 rounded-2xl border p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-5 2xl:grid-cols-[minmax(0,1fr)_auto_auto] 2xl:items-center 2xl:gap-x-6 2xl:py-4 ${style.card}`}
      >
        <div className="flex min-w-0 items-start gap-3 2xl:items-center">
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${style.tile}`}
          >
            <NavIcon name={style.icon} className="h-5 w-5" />
          </span>

          <div className="min-w-0 flex-1">
            <h3
              className={`truncate text-base font-semibold ${
                monitor ? "text-slate-900" : "text-slate-500 italic"
              }`}
            >
              {monitor?.name ?? "Deleted monitor"}
            </h3>
            {monitor?.url ? (
              <p className="mt-0.5 flex items-center gap-1.5 text-sm text-slate-500">
                <NavIcon name="globe" className="h-3.5 w-3.5 shrink-0" />
                <span className="truncate">{monitor.url}</span>
              </p>
            ) : null}
          </div>
        </div>

        <span
          className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-xs font-semibold 2xl:order-3 ${style.badge}`}
        >
          {style.label}
        </span>

        <div className="col-span-2 flex flex-wrap items-center gap-2 2xl:order-2 2xl:col-span-1 2xl:max-w-lg 2xl:justify-end">
          <span
            className={`${chip} ${
              incident.error
                ? "bg-red-50 text-red-700 ring-1 ring-red-100"
                : "bg-slate-100 text-slate-600"
            }`}
          >
            <NavIcon
              name={incident.error ? "incidents" : "info"}
              className="h-3.5 w-3.5 shrink-0"
            />
            <span className="min-w-0 wrap-break-words">
              {incident.error ?? "No details"}
            </span>
          </span>

          <span
            className={`${chip} bg-sky-50 text-sky-800 ring-1 ring-sky-100`}
          >
            <NavIcon name="clock" className="h-3.5 w-3.5 shrink-0" />
            <time dateTime={incident.startedAt}>
              {formatDateTime(incident.startedAt)}
            </time>
          </span>

          <span className={`${chip} ${style.duration}`}>
            <NavIcon name="pulse" className="h-3.5 w-3.5 shrink-0" />
            {ongoing ? `Down for ${duration} so far` : `Lasted ${duration}`}
          </span>
        </div>
      </div>
    </li>
  );
}
