import { Link } from "react-router-dom";
import NavIcon from "../navbar/NavIcon.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

export default function DashboardHeader({
  name,
  ready,
  atLimit,
  refreshing,
  updatedAt,
  refreshSeconds,
  onRefresh,
}) {
  return (
    <div className="flex flex-wrap items-start justify-between gap-4">
      <div>
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Your monitors
        </h1>
        <p className="mt-1 text-sm text-slate-600">Hi {name}.</p>

        {ready ? (
          <p className="mt-2 inline-flex items-center gap-2 text-xs text-slate-500">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
            </span>
            Updates every {refreshSeconds} s
            {updatedAt
              ? `. Last update ${updatedAt.toLocaleTimeString()}.`
              : "."}
          </p>
        ) : null}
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
  );
}
