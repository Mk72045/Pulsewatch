import NavIcon from "./navbar/NavIcon.jsx";

// Shown inside a page when its data could not be loaded.
export default function LoadError({ message, onRetry }) {
  return (
    <div
      role="alert"
      className="flex items-start gap-3 rounded-2xl border border-red-200 bg-red-50 p-5"
    >
      <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-red-100 text-red-600">
        <NavIcon name="incidents" className="h-5 w-5" />
      </span>
      <div>
        <p className="text-sm font-medium text-red-800">{message}</p>
        <button
          type="button"
          onClick={onRetry}
          className="mt-3 inline-flex items-center gap-2 rounded-lg border border-red-300 bg-white px-3 py-1.5 text-sm font-medium text-red-700 transition-colors hover:bg-red-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-red-600"
        >
          <NavIcon name="refresh" className="h-4 w-4" />
          Try again
        </button>
      </div>
    </div>
  );
}
