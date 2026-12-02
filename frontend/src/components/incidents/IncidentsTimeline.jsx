import IncidentRow from "./IncidentRow.jsx";

// Incidents grouped by day, along a coloured vertical line.
export default function IncidentsTimeline({ groups }) {
  return (
    <div className="space-y-8">
      {groups.map((group) => (
        <section key={group.key} aria-label={group.label}>
          <div className="mb-4 flex items-center gap-3">
            <h2 className="rounded-full bg-white px-3.5 py-1 text-sm font-semibold text-slate-800 shadow-sm ring-1 ring-slate-200">
              {group.label}
            </h2>
            <span className="text-xs font-medium text-slate-500">
              {group.items.length}{" "}
              {group.items.length === 1 ? "incident" : "incidents"}
            </span>
            <span
              aria-hidden="true"
              className="h-px flex-1 bg-linear-to-r from-slate-300 to-transparent"
            />
          </div>

          <ol className="relative space-y-4 before:absolute before:inset-y-0 before:left-1.5 before:w-0.5 before:rounded-full before:bg-linear-to-b before:from-emerald-300 before:to-sky-300">
            {group.items.map((incident) => (
              <IncidentRow key={incident._id} incident={incident} />
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
