import NavIcon from "../navbar/NavIcon.jsx";

// The "Connect" column: one external link per social account.
export default function FooterSocials({ links }) {
  return (
    <nav aria-label="Connect">
      <h2 className="text-xs font-semibold tracking-wider text-slate-500 uppercase">
        Connect
      </h2>
      <ul className="mt-3 space-y-2 text-sm">
        {links.map((item) => (
          <li key={item.label}>
            <a
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded text-slate-600 transition-colors hover:text-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600"
            >
              <NavIcon name={item.icon} className="h-4 w-4" />
              {item.label}
              <NavIcon
                name="external-link"
                className="h-3 w-3 text-slate-400 transition-colors group-hover:text-emerald-600"
              />
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
