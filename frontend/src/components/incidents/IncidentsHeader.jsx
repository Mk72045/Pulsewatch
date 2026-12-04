import NavIcon from "../navbar/NavIcon.jsx";
import PageContainer from "../PageContainer.jsx";

// Full-width banner. The summary tiles come in as children, so they sit
// beside the text on a wide screen and below it on a small one.
export default function IncidentsHeader({ ready, ongoing, children }) {
  const down = ongoing > 0;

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

      <PageContainer className="relative pt-10 pb-24 lg:pt-14">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-amber-500 shadow-sm ring-1 ring-slate-200">
              <NavIcon name="incidents" className="h-6 w-6" />
            </span>

            <div className="min-w-0">
              <h1 className="bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl xl:text-5xl">
                Incidents
              </h1>
              <p className="mt-1 max-w-xl text-sm text-slate-600">
                Every time one of your monitors was confirmed down. Showing the
                latest 50.
              </p>

              {ready ? (
                <p
                  className={`mt-3 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${
                    down
                      ? "bg-red-100 text-red-800"
                      : "bg-emerald-100 text-emerald-800"
                  }`}
                >
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      down
                        ? "animate-pulse bg-red-500 motion-reduce:animate-none"
                        : "bg-emerald-500"
                    }`}
                  />
                  {down
                    ? `${ongoing} ongoing ${ongoing === 1 ? "incident" : "incidents"}`
                    : "All clear. Nothing is down right now."}
                </p>
              ) : null}
            </div>
          </div>

          {children ? (
            <div className="sm:max-w-md lg:w-104 xl:w-lg lg:max-w-none lg:shrink-0">
              {children}
            </div>
          ) : null}
        </div>
      </PageContainer>

      {/* A heartbeat line that repeats across the full width. */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-16 w-full ${
          down ? "text-red-300" : "text-emerald-400/60"
        }`}
      >
        <defs>
          <pattern
            id="incident-pulse"
            width="240"
            height="64"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 36h80l12-22 16 42 14-30 10 10h108"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#incident-pulse)" />
      </svg>
    </div>
  );
}
