import { MONITOR_INTERVALS } from "../../utils/constants.js";
import { failedChecksSentence } from "../home/homeData.js";
import SamplePreview from "../home/SamplePreview.jsx";
import NavIcon from "../navbar/NavIcon.jsx";

const intervals = [...MONITOR_INTERVALS].sort((a, b) => a - b);

// Everything here is something the app really does. Numbers come from
// constants.js, so this text cannot disagree with the app. Class names are
// written in full on purpose, so Tailwind finds them.
const facts = [
  {
    icon: "clock",
    chip: "bg-emerald-100 text-emerald-600",
    title: `Checks every ${intervals[0]} to ${intervals.at(-1)} minutes`,
    text: "Pick how often each URL is checked. Every check records the status and the response time.",
  },
  {
    icon: "incidents",
    chip: "bg-amber-100 text-amber-600",
    title: "No false alarms",
    text: `${failedChecksSentence} open an incident, so one failed check on its own stays quiet.`,
  },
  {
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
    title: "Alerts where you are",
    text: "An email and a Telegram message when a site goes down, and again when it is back.",
  },
  {
    icon: "globe",
    chip: "bg-teal-100 text-teal-600",
    title: "A public status page",
    text: "Share one page that shows monitor names, URLs and status. Nothing private is shown.",
  },
];

// The left half of the auth pages. It is only drawn on a wide screen.
export default function AuthPitch() {
  return (
    <div className="hidden lg:block">
      <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white/80 px-3 py-1 text-xs font-semibold text-emerald-700">
        <span className="h-2 w-2 rounded-full bg-emerald-500" />
        Uptime monitoring for websites and APIs
      </span>

      <p className="mt-4 max-w-xl text-4xl font-bold tracking-tight text-balance text-slate-900 xl:text-5xl">
        Know when your site goes down,{" "}
        <span className="bg-linear-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">
          before your users do
        </span>
      </p>

      <ul className="mt-8 max-w-xl space-y-5">
        {facts.map((fact) => (
          <li key={fact.title} className="flex items-start gap-4">
            <span
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-xl ${fact.chip}`}
            >
              <NavIcon name={fact.icon} className="h-5 w-5" />
            </span>
            <div className="min-w-0">
              <p className="font-semibold text-slate-900">{fact.title}</p>
              <p className="mt-0.5 text-sm text-slate-600">{fact.text}</p>
            </div>
          </li>
        ))}
      </ul>

      {/* The sample picture needs room, so only the widest screens get it. */}
      <div className="mt-10 hidden max-w-md pb-6 xl:block">
        <SamplePreview />
      </div>
    </div>
  );
}
