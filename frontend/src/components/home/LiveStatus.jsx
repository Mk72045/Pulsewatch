import { useEffect, useState } from "react";
import api from "../../services/api.js";
import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import LiveStatusNotes from "./LiveStatusNotes.jsx";

function formatUptime(seconds) {
  if (typeof seconds !== "number") {
    return "Not available";
  }

  const minutes = Math.floor(seconds / 60);

  if (minutes < 60) {
    return `${minutes} min`;
  }

  const hours = Math.floor(minutes / 60);

  if (hours < 24) {
    return `${hours} h ${minutes % 60} min`;
  }

  return `${Math.floor(hours / 24)} d ${hours % 24} h`;
}

// One request to the health route. Returns null when it fails, and measures
// how long the answer took.
async function fetchHealth() {
  const started = performance.now();

  try {
    const response = await api.get("/api/v1/health");

    return {
      health: response.data.data ?? response.data,
      ms: Math.round(performance.now() - started),
    };
  } catch {
    return null;
  }
}

function toResult(data) {
  if (!data) {
    return { status: "error", at: new Date() };
  }

  return { status: "ok", ...data, at: new Date() };
}

// Colours for each state. Full class names on purpose, so Tailwind finds them.
const themes = {
  ok: {
    title: "All systems operational",
    dot: "bg-emerald-500",
    line: "#10b981",
  },
  warn: { title: "Check the database", dot: "bg-amber-500", line: "#f59e0b" },
  down: { title: "Cannot reach the API", dot: "bg-red-500", line: "#ef4444" },
  loading: {
    title: "Checking systems...",
    dot: "bg-slate-400",
    line: "#94a3b8",
  },
};

const heartbeat =
  "M0 30 H120 L135 30 L150 8 L165 52 L180 18 L190 30 H320 L335 30 L350 8 L365 52 L380 18 L390 30 H600";
const flatline = "M0 30 H600";

export default function LiveStatus() {
  const [result, setResult] = useState({ status: "loading" });

  useEffect(() => {
    let cancelled = false;

    fetchHealth().then((data) => {
      if (!cancelled) {
        setResult(toResult(data));
      }
    });

    return () => {
      cancelled = true;
    };
  }, []);

  async function handleRefresh() {
    if (result.status === "loading") {
      return;
    }

    setResult({ status: "loading" });
    setResult(toResult(await fetchHealth()));
  }

  const loading = result.status === "loading";
  const health = result.status === "ok" ? result.health : null;
  const dbOk = health?.mongodb === "connected";

  let state = "ok";

  if (loading) {
    state = "loading";
  } else if (result.status === "error") {
    state = "down";
  } else if (!dbOk) {
    state = "warn";
  }

  const theme = themes[state];

  const tiles = health
    ? [
        {
          label: "API",
          value: "Responding",
          icon: "server",
          chip: "bg-emerald-100 text-emerald-600",
        },
        {
          label: "Database",
          value: health.mongodb ?? "unknown",
          valueClass: "capitalize",
          icon: "database",
          chip: "bg-sky-100 text-sky-600",
        },
        {
          label: "Server uptime",
          value: formatUptime(health.uptime),
          icon: "clock",
          chip: "bg-violet-100 text-violet-600",
        },
        {
          label: "API response",
          value: `${result.ms} ms`,
          icon: "zap",
          chip: "bg-amber-100 text-amber-600",
        },
      ]
    : [];

  return (
    <section aria-labelledby="live-status-title" className="py-12 sm:py-16">
      <Container className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_26rem]">
        <div className="relative isolate overflow-hidden rounded-3xl border border-slate-200 bg-linear-to-br from-white via-white to-emerald-50 p-6 shadow-sm sm:p-8">
          <div className="pointer-events-none absolute -right-16 -top-16 -z-10 h-64 w-64 rounded-full bg-emerald-300/25 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-10 -z-10 h-64 w-64 rounded-full bg-sky-300/20 blur-3xl" />

          <div className="flex flex-wrap items-start justify-between gap-4">
            <div aria-live="polite">
              <p className="text-xs font-semibold uppercase tracking-wider text-emerald-700">
                Live system status
              </p>

              <div className="mt-3 flex items-center gap-3">
                <span className="relative flex h-3 w-3 shrink-0">
                  {state === "ok" ? (
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                  ) : null}
                  <span
                    className={`relative inline-flex h-3 w-3 rounded-full ${theme.dot}`}
                  />
                </span>
                <h2
                  id="live-status-title"
                  className="text-xl font-bold text-slate-900 sm:text-3xl"
                >
                  {theme.title}
                </h2>
              </div>

              <p className="mt-2 text-sm text-slate-500">
                {result.at
                  ? `Last checked at ${result.at.toLocaleTimeString()} from your browser.`
                  : "Contacting the server..."}
              </p>
            </div>

            <button
              type="button"
              onClick={handleRefresh}
              disabled={loading}
              className="inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600 disabled:opacity-60"
            >
              <NavIcon
                name="refresh"
                className={`h-4 w-4 text-slate-500 ${loading ? "animate-spin motion-reduce:animate-none" : ""}`}
              />
              Check again
            </button>
          </div>

          {/* The heartbeat. A flat dashed line means the API did not answer. */}
          <svg
            viewBox="0 0 600 60"
            preserveAspectRatio="none"
            aria-hidden="true"
            className={`mt-6 h-12 w-full ${state === "ok" ? "animate-pulse motion-reduce:animate-none" : ""}`}
          >
            <path
              d={state === "down" ? flatline : heartbeat}
              fill="none"
              stroke={theme.line}
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray={state === "down" ? "6 6" : undefined}
              vectorEffect="non-scaling-stroke"
            />
          </svg>

          {state === "down" ? (
            <p
              role="alert"
              className="mt-6 rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              <span className="font-semibold">Could not reach the API.</span>{" "}
              The server may be offline or still starting up. Press Check again
              in a moment.
            </p>
          ) : null}

          {loading ? (
            <div
              role="status"
              className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4"
            >
              <span className="sr-only">Checking system status...</span>
              {[0, 1, 2, 3].map((item) => (
                <div
                  key={item}
                  className="h-24 animate-pulse rounded-2xl bg-slate-100 motion-reduce:animate-none"
                />
              ))}
            </div>
          ) : null}

          {health ? (
            <ul className="mt-6 grid grid-cols-2 gap-3 lg:grid-cols-4">
              {tiles.map((tile) => (
                <li
                  key={tile.label}
                  className="rounded-2xl bg-white p-3 shadow-sm ring-1 ring-slate-200 sm:p-4"
                >
                  <span
                    className={`grid h-9 w-9 place-items-center rounded-lg ${tile.chip}`}
                  >
                    <NavIcon name={tile.icon} className="h-4 w-4" />
                  </span>
                  <p className="mt-3 text-xs text-slate-500">{tile.label}</p>
                  <p
                    className={`mt-0.5 truncate text-base font-semibold text-slate-900 sm:text-lg ${tile.valueClass ?? ""}`}
                  >
                    {tile.value}
                  </p>
                </li>
              ))}
            </ul>
          ) : null}
        </div>
        <LiveStatusNotes />
      </Container>
    </section>
  );
}
