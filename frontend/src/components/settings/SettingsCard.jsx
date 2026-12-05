import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const chips = {
  sky: "bg-sky-100 text-sky-600",
  violet: "bg-violet-100 text-violet-600",
  teal: "bg-teal-100 text-teal-600",
};

// The shared frame of a settings card: an icon, a title, an optional badge on
// the right, and the content. The title is an h3 because the group around it
// holds the h2.
export default function SettingsCard({ tone, icon, title, badge, children }) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <div className="flex items-start gap-3">
        <span
          className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${chips[tone]}`}
        >
          <NavIcon name={icon} className="h-5 w-5" />
        </span>
        <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2 pt-1">
          <h3 className="font-semibold text-slate-900">{title}</h3>
          {badge}
        </div>
      </div>
      <div className="mt-3">{children}</div>
    </div>
  );
}
