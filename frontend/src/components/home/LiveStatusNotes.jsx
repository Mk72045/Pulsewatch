import NavIcon from "../navbar/NavIcon.jsx";

// What the live status card actually measures, in plain words.
const notes = [
  {
    icon: "server",
    chip: "bg-emerald-100 text-emerald-600",
    title: "API",
    text: "The card calls the Pulsewatch API from your browser and shows whether it answers.",
  },
  {
    icon: "database",
    chip: "bg-sky-100 text-sky-600",
    title: "Database",
    text: "It reports whether the API is connected to its database.",
  },
  {
    icon: "clock",
    chip: "bg-violet-100 text-violet-600",
    title: "Server uptime",
    text: "How long the server has been running since it last started.",
  },
  {
    icon: "zap",
    chip: "bg-amber-100 text-amber-600",
    title: "Response time",
    text: "How long the answer took, measured in your browser.",
  },
];

export default function LiveStatusNotes() {
  return (
    <aside className="rounded-3xl bg-white/70 p-6 ring-1 ring-slate-200 backdrop-blur sm:p-8">
      <p className="text-xs font-semibold tracking-wider text-emerald-700 uppercase">
        What this card checks
      </p>

      <ul className="mt-5 space-y-5">
        {notes.map((note) => (
          <li key={note.title} className="flex items-start gap-3">
            <span
              className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${note.chip}`}
            >
              <NavIcon name={note.icon} className="h-4 w-4" />
            </span>
            <div className="min-w-0">
              <h3 className="text-sm font-semibold text-slate-900">
                {note.title}
              </h3>
              <p className="mt-0.5 text-sm text-slate-600">{note.text}</p>
            </div>
          </li>
        ))}
      </ul>

      <p className="mt-6 border-t border-slate-200 pt-5 text-sm text-slate-600">
        Pulsewatch does the same for your sites: it calls the URL on a schedule
        and records the status and the response time of every check.
      </p>
    </aside>
  );
}
