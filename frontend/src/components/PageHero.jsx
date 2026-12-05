import NavIcon from "./navbar/NavIcon.jsx";
import PageContainer from "./PageContainer.jsx";

// Full-width banner for a page: icon, gradient title, a short line, and
// optional pills (children). Used by pages that have no stats beside the title.
export default function PageHero({ icon, title, subtitle, children }) {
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

      <PageContainer className="relative pt-10 pb-20 lg:pt-14">
        <div className="flex min-w-0 items-start gap-4">
          <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-emerald-600 shadow-sm ring-1 ring-slate-200">
            <NavIcon name={icon} className="h-6 w-6" />
          </span>

          <div className="min-w-0">
            <h1 className="bg-linear-to-r from-emerald-600 to-teal-600 bg-clip-text text-3xl font-bold tracking-tight text-transparent sm:text-4xl xl:text-5xl">
              {title}
            </h1>
            <p className="mt-1 max-w-2xl text-sm text-slate-600">{subtitle}</p>
            {children ? (
              <div className="mt-3 flex flex-wrap gap-2">{children}</div>
            ) : null}
          </div>
        </div>
      </PageContainer>

      {/* A heartbeat line that repeats across the full width. */}
      <svg
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full text-emerald-400/60"
      >
        <defs>
          <pattern
            id="page-pulse"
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
        <rect width="100%" height="100%" fill="url(#page-pulse)" />
      </svg>
    </div>
  );
}
