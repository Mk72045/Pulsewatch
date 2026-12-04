import NavIcon from "../navbar/NavIcon.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// Full class names on purpose, so Tailwind finds them.
const chipStyles = {
  all: {
    on: "bg-slate-900 text-white ring-slate-900",
    off: "bg-white text-slate-700 ring-slate-200 hover:bg-slate-50",
    countOn: "bg-white/20",
    countOff: "bg-slate-100",
    dot: null,
  },
  up: {
    on: "bg-emerald-100 text-emerald-800 ring-emerald-300",
    off: "bg-white text-emerald-700 ring-emerald-200 hover:bg-emerald-50",
    countOn: "bg-emerald-200",
    countOff: "bg-emerald-50",
    dot: "bg-emerald-500",
  },
  down: {
    on: "bg-red-100 text-red-800 ring-red-300",
    off: "bg-white text-red-700 ring-red-200 hover:bg-red-50",
    countOn: "bg-red-200",
    countOff: "bg-red-50",
    dot: "bg-red-500",
  },
  paused: {
    on: "bg-slate-200 text-slate-800 ring-slate-300",
    off: "bg-white text-slate-600 ring-slate-200 hover:bg-slate-50",
    countOn: "bg-slate-300",
    countOff: "bg-slate-100",
    dot: "bg-slate-400",
  },
};

// On a phone and a tablet the bar sticks under the navbar, so search and
// filters stay in reach while the list scrolls. On a desktop it scrolls away.
// If the gap under your navbar looks off, change top-[4.25rem].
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
    <div className="sticky top-17 z-30 flex flex-col gap-3 rounded-2xl bg-white/80 p-3 ring-1 ring-slate-200 backdrop-blur sm:p-4 lg:static lg:flex-row lg:items-center lg:justify-between">
      <div className="relative lg:max-w-xs lg:flex-1">
        <label htmlFor="monitor-search" className="sr-only">
          Search monitors
        </label>
        <NavIcon
          name="search"
          className="pointer-events-none absolute top-1/2 left-3 h-4 w-4 -translate-y-1/2 text-slate-400"
        />
        <input
          id="monitor-search"
          type="text"
          value={query}
          onChange={(event) => onQuery(event.target.value)}
          placeholder="Search by name or URL"
          autoComplete="off"
          className="w-full rounded-xl border border-slate-300 bg-white py-3 pr-10 pl-9 text-base text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 hover:border-slate-400 focus:border-emerald-600 focus:ring-2 focus:ring-emerald-200 focus:outline-none sm:py-2.5 sm:text-sm"
        />
        {query ? (
          <button
            type="button"
            onClick={() => onQuery("")}
            aria-label="Clear search"
            className="absolute top-1/2 right-1.5 grid h-8 w-8 -translate-y-1/2 place-items-center rounded-md text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-2 focus-visible:outline-emerald-600"
          >
            <NavIcon name="x" className="h-4 w-4" />
          </button>
        ) : null}
      </div>

      {/* One swipeable row on a phone. The -m-1 p-1 keeps the focus ring from being clipped. */}
      <div
        role="group"
        aria-label="Filter monitors"
        className="-m-1 flex gap-2 overflow-x-auto p-1 scrollbar-none sm:flex-wrap sm:overflow-visible [&::-webkit-scrollbar]:hidden"
      >
        {chips.map((chip) => {
          const selected = filter === chip.key;
          const style = chipStyles[chip.key];

          return (
            <button
              key={chip.key}
              type="button"
              onClick={() => onFilter(chip.key)}
              aria-pressed={selected}
              className={`inline-flex shrink-0 items-center gap-2 rounded-full px-3.5 py-1.5 text-sm font-medium ring-1 transition-colors ${focus} ${
                selected ? style.on : style.off
              }`}
            >
              {style.dot ? (
                <span
                  aria-hidden="true"
                  className={`h-1.5 w-1.5 rounded-full ${style.dot}`}
                />
              ) : null}
              {chip.label}
              <span
                className={`rounded-full px-1.5 text-xs ${
                  selected ? style.countOn : style.countOff
                }`}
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
