import NavIcon from "../navbar/NavIcon.jsx";

// Email is the one alert channel that cannot be turned off.
export default function EmailSettings({ email }) {
  return (
    <div className="rounded-2xl border border-sky-200 bg-linear-to-br from-sky-50 to-white p-5 shadow-sm">
      <div className="flex items-start gap-3">
        <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-sky-100 text-sky-600">
          <NavIcon name="mail" className="h-5 w-5" />
        </span>

        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="font-semibold text-slate-900">Email</h2>
            <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Always on
            </span>
          </div>
          <p className="mt-1 text-sm wrap-break-words text-slate-600">
            Alerts go to{" "}
            <span className="font-medium text-slate-900">{email}</span>.
          </p>
        </div>
      </div>
    </div>
  );
}
