import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const tones = {
  emerald: {
    frame: "bg-emerald-50/70 ring-emerald-100",
    icon: "bg-emerald-100 text-emerald-600",
    bar: "from-emerald-400 to-teal-400",
  },
  violet: {
    frame: "bg-violet-50/70 ring-violet-100",
    icon: "bg-violet-100 text-violet-600",
    bar: "from-violet-400 to-fuchsia-400",
  },
};

// A coloured frame around a few settings cards: an icon, a title and a short
// line on top, the cards below. "id" is the target of the sidebar links.
export default function SettingsGroup({
  id,
  tone,
  icon,
  title,
  text,
  children,
}) {
  const style = tones[tone];

  return (
    <section
      id={id}
      aria-labelledby={`${id}-title`}
      className={`min-w-0 scroll-mt-24 overflow-hidden rounded-3xl ring-1 ${style.frame}`}
    >
      <span
        aria-hidden="true"
        className={`block h-1 bg-linear-to-r ${style.bar}`}
      />

      <div className="p-4 sm:p-6">
        <header className="flex items-start gap-3">
          <span
            className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${style.icon}`}
          >
            <NavIcon name={icon} className="h-5 w-5" />
          </span>
          <div className="min-w-0">
            <h2
              id={`${id}-title`}
              className="text-lg font-semibold text-slate-900"
            >
              {title}
            </h2>
            <p className="text-sm text-slate-600">{text}</p>
          </div>
        </header>

        <div className="mt-5 space-y-4">{children}</div>
      </div>
    </section>
  );
}
