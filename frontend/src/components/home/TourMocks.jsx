import NavIcon from "../navbar/NavIcon.jsx";
import { CHART_RANGES } from "../../utils/constants.js";
import { failedChecksSentence } from "./homeData.js";

// Small pictures of the app, drawn with plain markup.
// They use example data and every one says so.

export function ChartMock() {
  const line =
    "M0 70 L25 62 L50 66 L75 48 L100 55 L125 40 L150 46 L175 30 L200 38 L225 28 L250 44 L275 34 L300 36";

  return (
    <div className="rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <div className="flex gap-1.5 text-[11px] font-medium">
        {CHART_RANGES.map((range) => (
          <span
            key={range.key}
            className={
              range.key === "24h"
                ? "rounded-md bg-slate-900 px-2 py-0.5 text-white"
                : "rounded-md border border-slate-200 px-2 py-0.5 text-slate-500"
            }
          >
            {range.label}
          </span>
        ))}
      </div>

      <svg
        viewBox="0 0 300 100"
        className="mt-3 h-24 w-full"
        role="img"
        aria-label="Example response time chart"
      >
        <defs>
          <linearGradient id="tourChartFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#10b981" stopOpacity="0.35" />
            <stop offset="100%" stopColor="#10b981" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path d={`${line} L300 100 L0 100 Z`} fill="url(#tourChartFill)" />
        <path
          d={line}
          fill="none"
          stroke="#059669"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>

      <p className="mt-1 text-[11px] text-slate-500">Example data</p>
    </div>
  );
}

const incidents = [
  {
    name: "api.example.com",
    note: failedChecksSentence,
    badge: "Open",
    badgeClass: "bg-red-100 text-red-700",
    dot: "bg-red-500",
  },
  {
    name: "my-website",
    note: "Recovered by itself",
    badge: "Closed",
    badgeClass: "bg-emerald-100 text-emerald-700",
    dot: "bg-emerald-500",
  },
];

export function IncidentMock() {
  return (
    <div className="space-y-2">
      <ul className="space-y-2">
        {incidents.map((item) => (
          <li
            key={item.name}
            className="flex items-center gap-3 rounded-xl bg-white p-3 ring-1 ring-slate-200"
          >
            <span className={`h-2.5 w-2.5 shrink-0 rounded-full ${item.dot}`} />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold text-slate-900">
                {item.name}
              </p>
              <p className="truncate text-xs text-slate-500">{item.note}</p>
            </div>
            <span
              className={`shrink-0 rounded-full px-2.5 py-0.5 text-xs font-semibold ${item.badgeClass}`}
            >
              {item.badge}
            </span>
          </li>
        ))}
      </ul>
      <p className="text-[11px] text-slate-500">Example data</p>
    </div>
  );
}

export function AlertMock() {
  return (
    <div className="space-y-2 rounded-xl bg-white p-4 ring-1 ring-slate-200">
      <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-violet-100 text-violet-600">
          <NavIcon name="bell" className="h-3.5 w-3.5" />
        </span>
        Pulsewatch
      </div>
      <p className="rounded-2xl rounded-tl-sm bg-red-50 px-3 py-2 text-sm text-slate-700">
        my-website is down. {failedChecksSentence}.
      </p>
      <p className="rounded-2xl rounded-tl-sm bg-emerald-50 px-3 py-2 text-sm text-slate-700">
        my-website is back up.
      </p>
      <p className="text-[11px] text-slate-500">Example message</p>
    </div>
  );
}
