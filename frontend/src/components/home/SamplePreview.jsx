import NavIcon from "../navbar/NavIcon.jsx";

// A picture of what a monitor looks like. The numbers are an example,
// not real data, and the card says so.
const cells = Array.from({ length: 24 }, (_, index) =>
  index === 14 ? "partial" : "up",
);

const cellColor = { up: "bg-emerald-400", partial: "bg-amber-400" };

const stats = [
  { label: "Uptime", value: "99.9%", color: "text-emerald-700" },
  { label: "Response", value: "182 ms", color: "text-slate-900" },
  { label: "Interval", value: "5 min", color: "text-slate-900" },
];

export default function SamplePreview() {
  return (
    <div className="relative">
      <div className="relative rounded-2xl border border-slate-200 bg-white p-4 shadow-xl shadow-emerald-900/5 sm:p-6">
        <span className="absolute -top-3 right-4 rounded-full bg-violet-100 px-2.5 py-0.5 text-xs font-semibold text-violet-700">
          Example
        </span>

        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-semibold text-slate-900">my-website</p>
            <p className="truncate text-xs text-slate-500">
              https://example.com
            </p>
          </div>
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            Up
          </span>
        </div>

        <dl className="mt-4 grid grid-cols-3 gap-2 text-center">
          {stats.map((stat) => (
            <div key={stat.label} className="rounded-xl bg-slate-50 p-2.5">
              <dt className="text-[11px] text-slate-500">{stat.label}</dt>
              <dd className={`mt-0.5 text-sm font-bold ${stat.color}`}>
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-4 flex gap-0.5" aria-hidden="true">
          {cells.map((status, index) => (
            <span
              key={index}
              className={`h-7 flex-1 rounded-sm ${cellColor[status]}`}
            />
          ))}
        </div>

        <p className="mt-3 text-xs text-slate-500">
          Example data. Your own monitors show their real results.
        </p>
      </div>

      {/* A small second card, only where there is room for it. */}
      <div className="absolute -bottom-6 -left-6 hidden items-center gap-3 rounded-xl border border-slate-200 bg-white p-3 shadow-lg lg:flex">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-violet-100 text-violet-600">
          <NavIcon name="bell" className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">Alert sent</p>
          <p className="text-xs text-slate-500">Email and Telegram</p>
        </div>
      </div>
    </div>
  );
}
