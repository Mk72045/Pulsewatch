import { Link } from "react-router-dom";
import { MAX_MONITORS } from "../../utils/constants.js";
import { failedChecksSentence } from "../home/homeData.js";
import NavIcon from "../navbar/NavIcon.jsx";

// Everything here is something the app really does. Class names are written
// in full on purpose, so Tailwind finds them.
const steps = [
  {
    icon: "clock",
    chip: "bg-emerald-100 text-emerald-600",
    title: "Checks start on your schedule",
    text: "Until the first result arrives, the dashboard shows “Waiting for the first check”.",
  },
  {
    icon: "incidents",
    chip: "bg-amber-100 text-amber-600",
    title: "No alarm for one failure",
    text: `${failedChecksSentence} open an incident. A single failed check on its own stays quiet.`,
  },
  {
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
    title: "Alerts reach you",
    text: "Always by email. Connect Telegram in Settings to get them there too.",
  },
];

export default function MonitorTips() {
  return (
    <aside
      aria-label="What happens next"
      className="rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-50 via-white to-sky-50 p-5 shadow-sm sm:p-6 lg:sticky lg:top-24"
    >
      <h2 className="font-semibold text-slate-900">What happens next</h2>

      <ol className="mt-4 space-y-5">
        {steps.map((step) => (
          <li key={step.title} className="flex items-start gap-3">
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-xl ${step.chip}`}
            >
              <NavIcon name={step.icon} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <p className="text-sm font-semibold text-slate-900">
                {step.title}
              </p>
              <p className="mt-0.5 text-sm text-slate-600">{step.text}</p>
            </div>
          </li>
        ))}
      </ol>

      <p className="mt-6 flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-slate-200 pt-4 text-xs text-slate-600">
        <span className="rounded-full bg-white px-2.5 py-1 font-medium ring-1 ring-slate-200">
          Up to {MAX_MONITORS} monitors per account
        </span>
        <Link
          to="/settings"
          className="font-semibold text-emerald-700 hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
        >
          Alert settings
        </Link>
      </p>
    </aside>
  );
}
