import NavIcon from "../navbar/NavIcon.jsx";
import { failedChecksSentence } from "./homeData.js";

// A picture of the dashboard. The numbers are an example, not real data,
// and the card says so. In "cells", u = up, p = partly failed, d = down.
const monitors = [
  {
    name: "my-website",
    url: "https://example.com",
    state: "up",
    uptime: "99.9%",
    response: "182 ms",
    cells: `${"u".repeat(14)}p${"u".repeat(9)}`,
  },
  {
    name: "api.example.com",
    url: "https://api.example.com/health",
    state: "down",
    uptime: "96.2%",
    response: "No answer",
    cells: `${"u".repeat(21)}ddd`,
  },
  {
    name: "docs.example.com",
    url: "https://docs.example.com",
    state: "up",
    uptime: "100%",
    response: "96 ms",
    cells: "u".repeat(24),
  },
];

const tiles = [
  {
    label: "Up now",
    value: "2",
    box: "bg-emerald-50 ring-emerald-100",
    text: "text-emerald-800",
  },
  {
    label: "Down now",
    value: "1",
    box: "bg-red-50 ring-red-100",
    text: "text-red-700",
  },
  {
    label: "Avg uptime",
    value: "98.7%",
    box: "bg-sky-50 ring-sky-100",
    text: "text-sky-800",
  },
];

// Full class names on purpose, so Tailwind finds them.
const stateStyle = {
  up: {
    label: "Up",
    badge: "bg-emerald-100 text-emerald-800",
    dot: "bg-emerald-500",
  },
  down: { label: "Down", badge: "bg-red-100 text-red-800", dot: "bg-red-500" },
};

const cellColor = { u: "bg-emerald-400", p: "bg-amber-400", d: "bg-red-400" };

export default function SamplePreview() {
  return (
    <div className="relative">
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-xl shadow-emerald-900/5">
        <div className="flex items-center gap-1.5 border-b border-slate-100 bg-slate-50 px-4 py-2.5">
          <span className="h-2.5 w-2.5 rounded-full bg-red-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-amber-300" />
          <span className="h-2.5 w-2.5 rounded-full bg-emerald-300" />
          <span className="ml-3 truncate rounded-md bg-white px-3 py-0.5 text-[11px] text-slate-500 ring-1 ring-slate-200">
            Your monitors
          </span>
        </div>

        <div className="p-4 sm:p-5">
          <ul className="grid grid-cols-3 gap-2">
            {tiles.map((tile) => (
              <li
                key={tile.label}
                className={`rounded-xl p-2.5 text-center ring-1 ${tile.box}`}
              >
                <p className="text-[11px] text-slate-600">{tile.label}</p>
                <p className={`mt-0.5 text-lg font-bold ${tile.text}`}>
                  {tile.value}
                </p>
              </li>
            ))}
          </ul>

          <ul className="mt-4 space-y-3">
            {monitors.map((monitor) => (
              <li
                key={monitor.name}
                className="rounded-xl border border-slate-200 p-3"
              >
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <p className="truncate text-sm font-semibold text-slate-900">
                      {monitor.name}
                    </p>
                    <p className="truncate text-xs text-slate-500">
                      {monitor.url}
                    </p>
                  </div>
                  <span
                    className={`inline-flex shrink-0 items-center gap-1.5 rounded-full px-2.5 py-1 text-xs font-semibold ${stateStyle[monitor.state].badge}`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${stateStyle[monitor.state].dot}`}
                    />
                    {stateStyle[monitor.state].label}
                  </span>
                </div>

                <div className="mt-2.5 flex gap-0.5" aria-hidden="true">
                  {[...monitor.cells].map((cell, index) => (
                    <span
                      key={index}
                      className={`h-5 flex-1 rounded-sm ${cellColor[cell]}`}
                    />
                  ))}
                </div>

                <p className="mt-2 flex justify-between text-[11px] text-slate-500">
                  <span>Uptime (24h) {monitor.uptime}</span>
                  <span>{monitor.response}</span>
                </p>
              </li>
            ))}
          </ul>

          <p className="mt-3 text-xs text-slate-500">
            Example data. Your own monitors show their real results.
          </p>
        </div>
      </div>

      {/* Two small cards that tell the story, only where there is room. */}
      <div className="absolute -top-5 -right-3 hidden items-center gap-3 rounded-xl border border-red-100 bg-white p-3 shadow-lg xl:flex">
        <span className="grid h-9 w-9 place-items-center rounded-lg bg-red-100 text-red-600">
          <NavIcon name="incidents" className="h-4 w-4" />
        </span>
        <div>
          <p className="text-sm font-semibold text-slate-900">
            Incident opened
          </p>
          <p className="text-xs text-slate-500">{failedChecksSentence}</p>
        </div>
      </div>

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
