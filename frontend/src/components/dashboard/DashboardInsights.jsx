import { Link } from "react-router-dom";
import { monitorState } from "../../utils/monitorState.js";
import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const tones = {
  red: {
    box: "bg-red-50 ring-red-100",
    icon: "bg-red-100 text-red-600",
  },
  emerald: {
    box: "bg-emerald-50 ring-emerald-100",
    icon: "bg-emerald-100 text-emerald-600",
  },
  sky: {
    box: "bg-sky-50 ring-sky-100",
    icon: "bg-sky-100 text-sky-600",
  },
  violet: {
    box: "bg-violet-50 ring-violet-100",
    icon: "bg-violet-100 text-violet-600",
  },
};

// Same colour rule as the uptime on each card.
function uptimeColor(percent) {
  if (percent >= 99.5) {
    return "text-emerald-700";
  }

  return percent >= 95 ? "text-amber-700" : "text-red-700";
}

function Panel({ tone, icon, title, children }) {
  return (
    <section className={`rounded-2xl p-4 ring-1 sm:p-5 ${tones[tone].box}`}>
      <h2 className="flex items-center gap-2 text-sm font-semibold text-slate-700">
        <span
          className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${tones[tone].icon}`}
        >
          <NavIcon name={icon} className="h-4 w-4" />
        </span>
        {title}
      </h2>
      <div className="mt-3">{children}</div>
    </section>
  );
}

// One monitor with a value, linking to its page.
function Row({ monitor, value, valueClass }) {
  return (
    <li>
      <Link
        to={`/monitors/${monitor._id}`}
        className="flex items-center justify-between gap-3 rounded-lg px-2 py-1.5 text-sm transition-colors hover:bg-white/70 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
      >
        <span className="min-w-0 truncate text-slate-700">{monitor.name}</span>
        <span className={`shrink-0 font-semibold ${valueClass}`}>{value}</span>
      </Link>
    </li>
  );
}

const emptyText = "text-sm text-slate-600";

// Three small panels worked out from the list and the uptime figures that
// are already loaded, so there is no extra request.
export default function DashboardInsights({ monitors, summaryById }) {
  const down = monitors.filter((monitor) => monitorState(monitor) === "down");

  const slowest = monitors
    .filter(
      (monitor) =>
        monitorState(monitor) === "up" &&
        typeof monitor.lastResponseTimeMs === "number",
    )
    .sort((a, b) => b.lastResponseTimeMs - a.lastResponseTimeMs)
    .slice(0, 3);

  const lowest = monitors
    .filter(
      (monitor) => typeof summaryById[monitor._id]?.uptimePercent === "number",
    )
    .sort(
      (a, b) =>
        summaryById[a._id].uptimePercent - summaryById[b._id].uptimePercent,
    )
    .slice(0, 3);

  return (
    <aside
      aria-label="Dashboard insights"
      className="hidden space-y-4 xl:sticky xl:top-24 xl:block"
    >
      <Panel
        tone={down.length > 0 ? "red" : "emerald"}
        icon={down.length > 0 ? "incidents" : "check"}
        title="Needs attention"
      >
        {down.length > 0 ? (
          <ul className="space-y-0.5">
            {down.map((monitor) => (
              <Row
                key={monitor._id}
                monitor={monitor}
                value="Down"
                valueClass="text-red-700"
              />
            ))}
          </ul>
        ) : (
          <p className={emptyText}>Nothing is down right now.</p>
        )}
      </Panel>

      <Panel tone="sky" icon="zap" title="Slowest right now">
        {slowest.length > 0 ? (
          <ul className="space-y-0.5">
            {slowest.map((monitor) => (
              <Row
                key={monitor._id}
                monitor={monitor}
                value={`${monitor.lastResponseTimeMs} ms`}
                valueClass="text-sky-800"
              />
            ))}
          </ul>
        ) : (
          <p className={emptyText}>No response times yet.</p>
        )}
      </Panel>

      <Panel tone="violet" icon="chart" title="Lowest uptime (24h)">
        {lowest.length > 0 ? (
          <ul className="space-y-0.5">
            {lowest.map((monitor) => {
              const percent = summaryById[monitor._id].uptimePercent;

              return (
                <Row
                  key={monitor._id}
                  monitor={monitor}
                  value={`${percent}%`}
                  valueClass={uptimeColor(percent)}
                />
              );
            })}
          </ul>
        ) : (
          <p className={emptyText}>No checks in the last 24 hours.</p>
        )}
      </Panel>
    </aside>
  );
}
