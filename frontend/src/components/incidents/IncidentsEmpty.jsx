import NavIcon from "../navbar/NavIcon.jsx";

// Shown when no monitor has been confirmed down yet. This is good news,
// so it uses the green style.
export default function IncidentsEmpty() {
  return (
    <div className="rounded-2xl border border-dashed border-emerald-300 bg-linear-to-br from-emerald-50 via-white to-sky-50 p-10 text-center">
      <span className="mx-auto grid h-12 w-12 place-items-center rounded-2xl bg-emerald-100 text-emerald-600">
        <NavIcon name="check" className="h-6 w-6" />
      </span>
      <p className="mt-4 font-semibold text-slate-900">No incidents yet</p>
      <p className="mt-1 text-sm text-slate-600">
        That is good news. A monitor shows up here after two failed checks in a
        row.
      </p>
    </div>
  );
}
