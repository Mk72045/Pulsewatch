import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const tones = {
  violet: {
    box: "bg-violet-50 ring-violet-100",
    icon: "bg-violet-100 text-violet-600",
    value: "text-violet-900",
  },
  amber: {
    box: "bg-amber-50 ring-amber-100",
    icon: "bg-amber-100 text-amber-600",
    value: "text-amber-900",
  },
  sky: {
    box: "bg-sky-50 ring-sky-100",
    icon: "bg-sky-100 text-sky-600",
  },
};

// Small icon tile and a title, used at the top of every panel.
function PanelTitle({ tone, icon, children }) {
  return (
    <h2 className="flex items-center gap-2 text-xs font-semibold text-slate-600 sm:text-sm">
      <span
        className={`grid h-7 w-7 shrink-0 place-items-center rounded-lg ${tones[tone].icon}`}
      >
        <NavIcon name={icon} className="h-4 w-4" />
      </span>
      <span className="min-w-0 truncate">{children}</span>
    </h2>
  );
}

// A compact tile: label, one big value, one short note.
function StatTile({ tone, icon, label, value, note }) {
  return (
    <section
      className={`min-w-0 rounded-2xl p-3.5 ring-1 sm:p-4 ${tones[tone].box}`}
    >
      <PanelTitle tone={tone} icon={icon}>
        {label}
      </PanelTitle>
      <p
        className={`mt-2 truncate text-xl font-bold sm:text-2xl ${tones[tone].value}`}
      >
        {value}
      </p>
      <p className="truncate text-xs text-slate-600 sm:text-sm">{note}</p>
    </section>
  );
}

// Three coloured panels built from the loaded list.
// Phone: two tiles side by side, then the errors panel.
// Tablet: tiles stacked on the left, errors on the right.
// Desktop: everything stacked in the sidebar.
export default function IncidentsInsights({ insights }) {
  const { topMonitor, longest, errors } = insights;
  const biggest = errors[0]?.count ?? 1;

  return (
    <aside
      aria-label="Incident insights"
      className="grid gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-1"
    >
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-1 sm:gap-4">
        <StatTile
          tone="violet"
          icon="server"
          label="Most affected"
          value={`${topMonitor.count} ${topMonitor.count === 1 ? "incident" : "incidents"}`}
          note={topMonitor.name}
        />
        <StatTile
          tone="amber"
          icon="clock"
          label="Longest outage"
          value={longest.duration}
          note={longest.name}
        />
      </div>

      <section
        className={`min-w-0 rounded-2xl p-4 ring-1 sm:p-5 ${tones.sky.box}`}
      >
        <PanelTitle tone="sky" icon="chart">
          Common errors
        </PanelTitle>
        <ul className="mt-3 space-y-3">
          {errors.map((item) => (
            <li key={item.label}>
              <div className="flex items-center justify-between gap-2 text-sm">
                <span className="min-w-0 truncate text-slate-700">
                  {item.label}
                </span>
                <span className="shrink-0 font-semibold text-sky-800">
                  {item.count}
                </span>
              </div>
              <div className="mt-1 h-2 overflow-hidden rounded-full bg-sky-100">
                <div
                  className="h-full rounded-full bg-sky-400"
                  style={{ width: `${(item.count / biggest) * 100}%` }}
                />
              </div>
            </li>
          ))}
        </ul>
      </section>
    </aside>
  );
}
