import { Link } from "react-router-dom";
import NavIcon from "../navbar/NavIcon.jsx";
import PageContainer from "../PageContainer.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// "Good morning", "Good afternoon" or "Good evening", from the browser clock.
function greeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    return "Good morning";
  }

  return hour < 18 ? "Good afternoon" : "Good evening";
}

// Full-width banner. The stat cards come in as children and sit inside it.
export default function DashboardHeader({
  name,
  ready,
  atLimit,
  refreshing,
  updatedAt,
  refreshSeconds,
  onRefresh,
  total,
  down,
  children,
}) {
  const hasDown = down > 0;

  return (
    <div className="relative overflow-hidden border-b border-emerald-100 bg-linear-to-br from-emerald-100 via-white to-sky-100">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage:
            "radial-gradient(rgb(16 185 129 / 0.25) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full bg-emerald-300/40 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full bg-sky-300/40 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 h-56 w-56 rounded-full bg-violet-200/50 blur-3xl"
      />

      <PageContainer className="relative pt-8 pb-16 lg:pt-12">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="flex min-w-0 items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-emerald-600 shadow-sm ring-1 ring-slate-200">
              <NavIcon name="dashboard" className="h-6 w-6" />
            </span>

            <div className="min-w-0">
              <h1 className="bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl">
                Your monitors
              </h1>
              <p className="mt-1 text-sm text-slate-600">
                {greeting()}, {name}.
              </p>

              {ready ? (
                <div className="mt-3 flex flex-wrap items-center gap-2">
                  {total > 0 ? (
                    <p
                      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                        hasDown
                          ? "bg-red-100 text-red-800"
                          : "bg-emerald-100 text-emerald-800"
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          hasDown
                            ? "animate-pulse bg-red-500 motion-reduce:animate-none"
                            : "bg-emerald-500"
                        }`}
                      />
                      {hasDown
                        ? `${down} ${down === 1 ? "monitor" : "monitors"} down`
                        : "All clear. Nothing is down right now."}
                    </p>
                  ) : null}

                  <p className="inline-flex items-center gap-2 text-xs text-slate-500">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                    </span>
                    Updates every {refreshSeconds} s
                    {updatedAt
                      ? `. Last update ${updatedAt.toLocaleTimeString()}.`
                      : "."}
                  </p>
                </div>
              ) : null}
            </div>
          </div>

          {ready ? (
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onRefresh}
                disabled={refreshing}
                className={`inline-flex items-center gap-2 rounded-lg border border-slate-300 bg-white px-3.5 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60 ${focus}`}
              >
                <NavIcon
                  name="refresh"
                  className={`h-4 w-4 text-slate-500 ${refreshing ? "animate-spin motion-reduce:animate-none" : ""}`}
                />
                Refresh
              </button>

              {atLimit ? (
                <span className="rounded-lg bg-amber-50 px-3.5 py-2.5 text-sm font-medium text-amber-800 ring-1 ring-amber-200">
                  Limit reached
                </span>
              ) : (
                <Link
                  to="/monitors/new"
                  className={`group inline-flex items-center gap-2 rounded-lg bg-slate-900 px-3.5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 ${focus}`}
                >
                  <NavIcon name="plus" className="h-4 w-4" />
                  Add monitor
                </Link>
              )}
            </div>
          ) : null}
        </div>

        {children ? <div className="mt-8">{children}</div> : null}
      </PageContainer>

      {/* A heartbeat line that repeats across the full width. */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full ${
          hasDown ? "text-red-300" : "text-emerald-400/60"
        }`}
      >
        <defs>
          <pattern
            id="dashboard-pulse"
            width="240"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 28h80l12-18 16 34 14-24 10 8h108"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#dashboard-pulse)" />
      </svg>
    </div>
  );
}
