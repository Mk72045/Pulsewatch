import NavIcon from "../navbar/NavIcon.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// Each link points at the id of a section on the page.
const links = [
  { href: "#alerts", label: "Alerts", icon: "bell", danger: false },
  { href: "#account", label: "Account", icon: "key", danger: false },
  { href: "#danger", label: "Delete account", icon: "trash", danger: true },
];

// A small row: a label on the left, a coloured status on the right.
function StatusRow({ label, value, good }) {
  return (
    <li className="flex items-center justify-between gap-3 rounded-xl bg-white/80 px-3 py-2 text-sm ring-1 ring-slate-200">
      <span className="text-slate-600">{label}</span>
      <span
        className={`inline-flex items-center gap-1.5 font-semibold ${
          good ? "text-emerald-700" : "text-amber-700"
        }`}
      >
        <span
          aria-hidden="true"
          className={`h-1.5 w-1.5 rounded-full ${good ? "bg-emerald-500" : "bg-amber-500"}`}
        />
        {value}
      </span>
    </li>
  );
}

// Who is signed in, two facts about the account, and links to the sections.
// On a phone only the account card shows. On a wide screen the whole column
// stays in view while the page scrolls.
export default function SettingsSidebar({ user }) {
  const initial = user.name?.trim().charAt(0).toUpperCase() || "?";

  return (
    <aside className="space-y-4 lg:sticky lg:top-24">
      <div className="rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-50 via-white to-sky-50 p-5 shadow-sm">
        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-emerald-600 to-teal-700 text-xl font-bold text-white shadow-sm"
          >
            {initial}
          </span>
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">{user.name}</p>
            <p className="truncate text-sm text-slate-600">{user.email}</p>
          </div>
        </div>

        <ul className="mt-4 space-y-2">
          <StatusRow label="Email alerts" value="Always on" good />
          <StatusRow
            label="Password"
            value={user.hasPassword ? "Set" : "Not set"}
            good={user.hasPassword}
          />
        </ul>
      </div>

      <nav
        aria-label="Settings sections"
        className="hidden rounded-2xl bg-white/80 p-2 ring-1 ring-slate-200 backdrop-blur lg:block"
      >
        <ul>
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${focus} ${
                  link.danger
                    ? "text-red-700 hover:bg-red-50"
                    : "text-slate-700 hover:bg-emerald-50 hover:text-emerald-800"
                }`}
              >
                <NavIcon name={link.icon} className="h-4 w-4" />
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
