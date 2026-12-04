// Page background: a light gradient with soft blurred colour in the side
// areas, so a wide screen is not plain white. The page goes inside it.
export default function PageBackdrop({ children }) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-slate-50 via-emerald-50/50 to-slate-50">
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] -left-32 -z-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] -right-32 -z-10 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[75%] -left-24 -z-10 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl"
      />

      {children}
    </section>
  );
}
