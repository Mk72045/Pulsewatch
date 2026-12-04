import { getDailyCounts } from "../../utils/incidentStats.js";
import NavIcon from "../navbar/NavIcon.jsx";

const shortDate = { day: "numeric", month: "short" };

// A small bar chart: incidents per day for the last 14 days, worked out from
// the list already loaded. It is hidden on a phone, where there is no room.
export default function IncidentsActivity({ incidents }) {
  const days = getDailyCounts(incidents);
  const total = days.reduce((sum, day) => sum + day.count, 0);
  const biggest = Math.max(1, ...days.map((day) => day.count));

  return (
    <section
      aria-labelledby="activity-title"
      className="hidden rounded-2xl bg-teal-50 p-4 ring-1 ring-teal-100 sm:block sm:p-5"
    >
      <h2
        id="activity-title"
        className="flex items-center gap-2 text-sm font-semibold text-slate-700"
      >
        <span className="grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-teal-100 text-teal-600">
          <NavIcon name="chart" className="h-4 w-4" />
        </span>
        Last 14 days
      </h2>

      <p className="mt-2 text-sm text-slate-600">
        <span className="font-bold text-teal-800">{total}</span>{" "}
        {total === 1 ? "incident" : "incidents"} started
      </p>

      <div
        role="img"
        aria-label={`Incidents per day over the last 14 days, ${total} in total`}
        className="mt-4 flex h-24 items-end gap-1"
      >
        {days.map((day) => (
          <div
            key={day.key}
            title={`${day.date.toLocaleDateString(undefined, shortDate)}: ${day.count}`}
            className="flex h-full flex-1 flex-col justify-end"
          >
            {/* The height is a number we calculate, so it needs an inline style. */}
            <div
              className={`rounded-sm ${day.count > 0 ? "bg-teal-500" : "bg-teal-200"}`}
              style={{
                height:
                  day.count > 0
                    ? `${Math.max(14, (day.count / biggest) * 100)}%`
                    : "4px",
              }}
            />
          </div>
        ))}
      </div>

      <p className="mt-2 flex justify-between text-[11px] text-slate-500">
        <span>{days[0].date.toLocaleDateString(undefined, shortDate)}</span>
        <span>Today</span>
      </p>
      <p className="mt-2 text-xs text-slate-500">
        Based on the latest 50 incidents.
      </p>
    </section>
  );
}
