import { Link } from "react-router-dom";
import { monitorState } from "../../utils/monitorState.js";
import BackLink from "../BackLink.jsx";
import NavIcon from "../navbar/NavIcon.jsx";
import PageContainer from "../PageContainer.jsx";
import StatusBadge from "../StatusBadge.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

const buttonBase = `inline-flex items-center gap-1.5 rounded-lg border bg-white px-3.5 py-2 text-sm font-medium transition-colors disabled:opacity-60 ${focus}`;

// The banner takes the colour of the monitor's state. Full class names on
// purpose, so Tailwind finds them.
const themes = {
  up: {
    bg: "from-emerald-100 via-white to-sky-100",
    border: "border-emerald-100",
    title: "from-emerald-600 to-teal-600",
    tile: "text-emerald-600",
    blobA: "bg-emerald-300/40",
    blobB: "bg-sky-300/40",
    line: "text-emerald-400/60",
    icon: "pulse",
    message: "Responding normally",
  },
  down: {
    bg: "from-red-100 via-white to-amber-100",
    border: "border-red-100",
    title: "from-red-600 to-orange-600",
    tile: "text-red-600",
    blobA: "bg-red-300/40",
    blobB: "bg-amber-300/40",
    line: "text-red-300",
    icon: "incidents",
    message: "Confirmed down",
  },
  pending: {
    bg: "from-amber-100 via-white to-sky-100",
    border: "border-amber-100",
    title: "from-amber-600 to-orange-500",
    tile: "text-amber-600",
    blobA: "bg-amber-300/40",
    blobB: "bg-sky-300/40",
    line: "text-amber-300",
    icon: "clock",
    message: "Waiting for check results",
  },
  paused: {
    bg: "from-slate-200 via-white to-slate-100",
    border: "border-slate-200",
    title: "from-slate-600 to-slate-500",
    tile: "text-slate-500",
    blobA: "bg-slate-300/40",
    blobB: "bg-slate-200/60",
    line: "text-slate-300",
    icon: "pause",
    message: "Paused. Not being checked.",
  },
};

// Full-width banner: name, status, address and actions. The stat tiles come
// in as children and sit inside it.
export default function MonitorHero({ monitor, deleting, onDelete, children }) {
  const theme = themes[monitorState(monitor)];

  return (
    <div
      className={`relative overflow-hidden border-b bg-linear-to-br ${theme.bg} ${theme.border}`}
    >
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
        className={`pointer-events-none absolute -top-24 -right-16 h-72 w-72 rounded-full blur-3xl ${theme.blobA}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 left-1/4 h-64 w-64 rounded-full blur-3xl ${theme.blobB}`}
      />

      <PageContainer className="relative pt-6 pb-16 lg:pt-8">
        <BackLink to="/dashboard">Dashboard</BackLink>

        {/* On a phone the buttons go below the name, so the name gets the full width. */}
        <div className="mt-5 flex flex-col gap-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex min-w-0 items-start gap-3 sm:gap-4">
            <span
              className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 sm:h-12 sm:w-12 ${theme.tile}`}
            >
              <NavIcon name={theme.icon} className="h-6 w-6" />
            </span>

            <div className="min-w-0">
              {/* No truncate: a long name wraps onto the next line. */}
              <h1
                className={`bg-linear-to-r bg-clip-text py-0.5 text-2xl leading-tight font-bold tracking-tight text-transparent [overflow-wrap:anywhere] sm:text-4xl ${theme.title}`}
              >
                {monitor.name}
              </h1>

              <div className="mt-2 flex flex-wrap items-center gap-x-3 gap-y-1">
                <StatusBadge monitor={monitor} />
                <span className="text-sm text-slate-600">{theme.message}</span>
              </div>

              {/* The whole address is shown, and it wraps when it is long. */}
              <p className="mt-2 flex items-start gap-1.5 text-sm text-slate-600">
                <NavIcon
                  name="globe"
                  className="mt-0.5 h-4 w-4 shrink-0 text-slate-400"
                />
                <span className="min-w-0 [overflow-wrap:anywhere]">
                  {monitor.url}
                </span>
              </p>
            </div>
          </div>

          <div className="flex shrink-0 gap-2">
            <Link
              to={`/monitors/${monitor._id}/edit`}
              className={`${buttonBase} border-slate-300 text-slate-700 hover:bg-slate-50`}
            >
              <NavIcon name="edit" className="h-4 w-4 text-slate-400" />
              Edit
            </Link>
            <button
              type="button"
              onClick={onDelete}
              disabled={deleting}
              className={`${buttonBase} border-red-200 text-red-700 hover:bg-red-50`}
            >
              <NavIcon name="trash" className="h-4 w-4" />
              {deleting ? "Deleting..." : "Delete"}
            </button>
          </div>
        </div>

        {children ? <div className="mt-8">{children}</div> : null}
      </PageContainer>

      {/* A heartbeat line that repeats across the full width. */}
      <svg
        aria-hidden="true"
        className={`pointer-events-none absolute inset-x-0 bottom-0 h-12 w-full ${theme.line}`}
      >
        <defs>
          <pattern
            id="monitor-pulse"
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
        <rect width="100%" height="100%" fill="url(#monitor-pulse)" />
      </svg>
    </div>
  );
}