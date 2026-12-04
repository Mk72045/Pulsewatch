import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const tones = {
  emerald: {
    bar: "from-emerald-400 to-teal-400",
    chip: "bg-emerald-100 text-emerald-600",
  },
  sky: {
    bar: "from-sky-400 to-indigo-400",
    chip: "bg-sky-100 text-sky-600",
  },
  violet: {
    bar: "from-violet-400 to-fuchsia-400",
    chip: "bg-violet-100 text-violet-600",
  },
  amber: {
    bar: "from-amber-400 to-orange-400",
    chip: "bg-amber-100 text-amber-600",
  },
  rose: {
    bar: "from-rose-400 to-orange-400",
    chip: "bg-rose-100 text-rose-600",
  },
};

// The shared look of every card on the monitor page: a coloured top bar,
// an icon, a title, and room for an action on the right. The body grows to
// fill the card, so cards in the same row stay equal in height.
export default function MonitorPanel({
  id,
  tone,
  icon,
  title,
  subtitle,
  action,
  className = "",
  children,
}) {
  const style = tones[tone];

  return (
    <section
      aria-labelledby={id}
      className={`flex min-w-0 flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white/90 shadow-sm ${className}`}
    >
      <span aria-hidden="true" className={`h-1 bg-linear-to-r ${style.bar}`} />

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${style.chip}`}
            >
              <NavIcon name={icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <h2 id={id} className="text-base font-semibold text-slate-900">
                {title}
              </h2>
              {subtitle ? (
                <p className="text-xs text-slate-500 sm:text-sm">{subtitle}</p>
              ) : null}
            </div>
          </div>
          {action}
        </div>

        <div className="mt-4 flex-1">{children}</div>
      </div>
    </section>
  );
}
