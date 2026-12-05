import { useState } from "react";
import EyeIcon from "./EyeIcon";
import NavIcon from "./navbar/NavIcon.jsx";

// The icon drawn inside the input for some input types.
const typeIcons = { email: "mail", password: "key", url: "globe" };

// Label, input, and an error or hint line. Extra props go to the <input>.
// A password field also gets a button to show or hide what is typed.
// "icon": a NavIcon name uses it, null turns the icon off, and leaving it out
// picks one from the input type.
export default function FormField({
  id,
  label,
  error,
  hint,
  type = "text",
  icon,
  inputClassName = "",
  ...inputProps
}) {
  const [visible, setVisible] = useState(false);
  const isPassword = type === "password";
  const messageId = `${id}-message`;
  const iconName = icon === undefined ? typeIcons[type] : icon;

  const borderStyle = error
    ? "border-red-400 focus:border-red-500 focus:ring-red-200"
    : "border-slate-300 hover:border-slate-400 focus:border-emerald-600 focus:ring-emerald-200";

  return (
    <div>
      <label
        htmlFor={id}
        className="block text-sm font-semibold text-slate-700"
      >
        {label}
      </label>
      <div className="relative mt-1.5">
        {iconName ? (
          <span className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
            <NavIcon name={iconName} className="h-4 w-4" />
          </span>
        ) : null}
        <input
          id={id}
          name={id}
          type={isPassword && visible ? "text" : type}
          className={`w-full rounded-xl border bg-white py-3 text-base text-slate-900 shadow-sm transition-colors placeholder:text-slate-400 focus:ring-2 focus:outline-none sm:py-2.5 sm:text-sm ${borderStyle} ${
            iconName ? "pl-10" : "pl-3.5"
          } ${isPassword ? "pr-11" : "pr-3.5"} ${inputClassName}`}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error || hint ? messageId : undefined}
          {...inputProps}
        />
        {isPassword ? (
          <button
            type="button"
            onClick={() => setVisible(!visible)}
            aria-label={visible ? "Hide password" : "Show password"}
            aria-pressed={visible}
            className="absolute inset-y-0 right-0 flex items-center rounded-r-xl px-3 text-slate-500 hover:text-slate-900 focus-visible:ring-2 focus-visible:ring-emerald-600"
          >
            <EyeIcon open={visible} />
          </button>
        ) : null}
      </div>
      {error ? (
        <p
          id={messageId}
          className="mt-1.5 flex items-start gap-1.5 text-xs font-medium text-red-600"
        >
          <NavIcon name="incidents" className="mt-px h-3.5 w-3.5 shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
      {hint && !error ? (
        <p id={messageId} className="mt-1.5 text-xs text-slate-600">
          {hint}
        </p>
      ) : null}
    </div>
  );
}
