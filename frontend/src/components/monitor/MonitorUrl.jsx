import { safeUrl } from "../../utils/safeUrl.js";
import NavIcon from "../navbar/NavIcon.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// The address of a monitor, shown in full. break-all lets it wrap at any
// character, so a long address never leaves its box. When it is a safe web
// address it is a link that opens the site in a new tab.
export default function MonitorUrl({ url, showIcon = true, className = "" }) {
  const href = safeUrl(url);

  return (
    <p className={`flex items-start gap-1.5 ${className}`}>
      {showIcon ? (
        <NavIcon
          name="globe"
          className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
        />
      ) : null}

      {href ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          title="Open in a new tab"
          className={`min-w-0 rounded break-all underline decoration-slate-300 underline-offset-2 transition-colors hover:text-emerald-700 hover:decoration-emerald-400 ${focus}`}
        >
          {url}
          <NavIcon
            name="external-link"
            className="ml-1 inline h-3.5 w-3.5 align-text-top"
          />
          <span className="sr-only"> (opens in a new tab)</span>
        </a>
      ) : (
        <span className="min-w-0 break-all">{url}</span>
      )}
    </p>
  );
}
