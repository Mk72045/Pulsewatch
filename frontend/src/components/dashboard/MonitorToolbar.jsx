import NavIcon from "../navbar/NavIcon.jsx";

export default function MonitorToolbar({
  query,
  onQuery,
  filter,
  onFilter,
  counts,
}) {
  const chips = [
    { key: "all", label: "All", count: counts.all },
    { key: "up", label: "Up", count: counts.up },
    { key: "down", label: "Down", count: counts.down },
    { key: "paused", label: "Paused", count: counts.paused },
  ];

  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div className="relative sm:max-w-xs sm:flex-1">
        <label htmlFor="monitor-search" className="sr-only">
          Search monitors
        </label>
        <NavIcon
          name="search"
          className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
        />
        <input
          id="monitor-search"
          type="text"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search by name or URL"
          autoComplete="off"
          className="w-full rounded-lg border border-slate-300 bg-white py-2.5 pl-9 pr-9 text-base text-slate-900 transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-200 sm:text-sm"
        />
        {query ? (
          <button
            type="button"
            onClick={() => onQuery("")}
            aria-label="Clear search"
            className="absolute right-1.5 top-1/2 grid h-7 w-7 -translate-y-1/2 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <NavIcon name="x" className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      <div
        className="flex flex-wrap gap-2"
        role="group"
        aria-label="Filter monitors"
      >
        {chips.map((chip) => {
          const selected = filter === chip.key;

          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => onFilter(chip.key)}
              aria-pressed={selected}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 ${
                selected
                  ? "bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-slate-50"
              }`}
            >
              {chip.label}
              <span
                className={`rounded-full px-1.5 text-xs ${selected ? "bg-emerald-100" : "bg-slate-100"}`}
              >
                {chip.count}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
