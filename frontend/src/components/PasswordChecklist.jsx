import { checkPassword } from "../utils/passwordRules.js";
import NavIcon from "./navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const barColors = [
  "bg-red-400",
  "bg-amber-400",
  "bg-sky-500",
  "bg-emerald-500",
];
const labels = ["", "Too weak", "Weak", "Almost there", "Meets all rules"];

// The rules of a new password, ticked off as the person types, with a meter
// that appears once they start. It only guides: the backend decides.
export default function PasswordChecklist({ value }) {
  const { results, passed } = checkPassword(value);

  return (
    <div className="mt-3">
      {value.length > 0 ? (
        <div className="flex items-center gap-3">
          <div className="flex flex-1 gap-1" aria-hidden="true">
            {barColors.map((color, index) => (
              <span
                key={color}
                className={`h-1.5 flex-1 rounded-full transition-colors motion-reduce:transition-none ${
                  index < passed ? barColors[passed - 1] : "bg-slate-200"
                }`}
              />
            ))}
          </div>
          <span className="text-xs font-medium text-slate-600">
            {labels[passed]}
          </span>
        </div>
      ) : null}

      <ul className="mt-3 grid gap-1.5 sm:grid-cols-2">
        {results.map((rule) => (
          <li
            key={rule.key}
            className={`flex items-center gap-2 text-xs ${
              rule.ok ? "text-emerald-700" : "text-slate-600"
            }`}
          >
            {rule.ok ? (
              <span className="grid h-4 w-4 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-600">
                <NavIcon name="check" className="h-3 w-3" />
              </span>
            ) : (
              <span className="h-4 w-4 shrink-0 rounded-full border border-slate-300" />
            )}
            <span className="sr-only">{rule.ok ? "Met: " : "Not met: "}</span>
            {rule.label}
          </li>
        ))}
      </ul>
    </div>
  );
}
