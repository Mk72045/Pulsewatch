import { Link } from "react-router-dom";
import NavIcon from "../navbar/NavIcon.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

// "filtered" is true when monitors exist but the search or filter hides them all.
export default function DashboardEmpty({ filtered, onClear }) {
  if (filtered) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center">
        <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-slate-100 text-slate-500">
          <NavIcon name="search" className="h-6 w-6" />
        </span>
        <p className="mt-4 font-semibold text-slate-900">No monitors match</p>
        <p className="mt-1 text-sm text-slate-600">
          Try another word, or show all your monitors.
        </p>
        <button
          type="button"
          onClick={onClear}
          className={`mt-5 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 ${focus}`}
        >
          Clear search and filter
        </button>
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-dashed border-emerald-300 bg-linear-to-br from-emerald-50 via-white to-sky-50 p-10 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
        <NavIcon name="plus" className="h-6 w-6" />
      </span>
      <p className="mt-4 font-semibold text-slate-900">No monitors yet</p>
      <p className="mt-1 text-sm text-slate-600">
        Add a website or API URL to start monitoring it.
      </p>
      <Link
        to="/monitors/new"
        className={`mt-5 inline-flex items-center gap-2 rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-slate-800 ${focus}`}
      >
        Add your first monitor
      </Link>
    </div>
  );
}
