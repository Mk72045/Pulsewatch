import { FAILED_CHECKS_TO_ALERT } from "../../utils/constants.js";
import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const steps = [
  {
    icon: "incidents",
    chip: "bg-red-100 text-red-600",
    title: "A monitor goes down",
    text: `After ${FAILED_CHECKS_TO_ALERT} failed checks in a row an incident opens and Pulsewatch sends you a message. One failed check on its own does not.`,
  },
  {
    icon: "check",
    chip: "bg-emerald-100 text-emerald-600",
    title: "It comes back",
    text: "When the site answers again, the incident closes by itself and you get a message that it is back up.",
  },
  {
    icon: "bell",
    chip: "bg-violet-100 text-violet-600",
    title: "Where the message goes",
    text: "Always to your email. If Telegram is connected, to Telegram as well.",
  },
];

// A short explanation of when alerts are sent. It fills the Alerts column and
// answers the question people have right after they set up a channel.
export default function AlertsExplainer() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-5">
      <h3 className="font-semibold text-slate-900">How alerts work</h3>

      {/* The ::before line runs behind the icons and joins the steps. */}
      <ol className="relative mt-4 space-y-5 before:absolute before:top-4 before:bottom-4 before:left-4 before:w-px before:bg-slate-200">
        {steps.map((step) => (
          <li key={step.title} className="relative flex items-start gap-3">
            <span
              className={`relative grid h-8 w-8 shrink-0 place-items-center rounded-full ${step.chip}`}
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
    </div>
  );
}
