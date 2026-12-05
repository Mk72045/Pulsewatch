import NavIcon from "../navbar/NavIcon.jsx";
import PageContainer from "../PageContainer.jsx";
import AuthPitch from "./AuthPitch.jsx";

// Each page has its own colour. Full class names on purpose, so Tailwind
// finds them. "dots" is the colour of the dotted texture.
const tones = {
  emerald: {
    bg: "from-emerald-100 via-white to-sky-100",
    blobA: "bg-emerald-300/40",
    blobB: "bg-sky-300/40",
    title: "from-emerald-600 to-teal-600",
    tile: "text-emerald-600",
    dots: "rgb(16 185 129 / 0.25)",
  },
  violet: {
    bg: "from-violet-100 via-white to-emerald-100",
    blobA: "bg-violet-300/40",
    blobB: "bg-emerald-300/40",
    title: "from-violet-600 to-indigo-600",
    tile: "text-violet-600",
    dots: "rgb(139 92 246 / 0.22)",
  },
  sky: {
    bg: "from-sky-100 via-white to-emerald-100",
    blobA: "bg-sky-300/40",
    blobB: "bg-emerald-300/40",
    title: "from-sky-600 to-teal-600",
    tile: "text-sky-600",
    dots: "rgb(14 165 233 / 0.22)",
  },
  amber: {
    bg: "from-amber-100 via-white to-sky-100",
    blobA: "bg-amber-300/40",
    blobB: "bg-sky-300/40",
    title: "from-amber-600 to-orange-500",
    tile: "text-amber-600",
    dots: "rgb(245 158 11 / 0.22)",
  },
};

// The page around a form. There is no card: the form sits on the coloured
// page. On a wide screen the left half is the product pitch and the right half
// is the form. On a small screen only the form is drawn.
export default function AuthLayout({
  icon,
  title,
  subtitle,
  footer,
  tone = "emerald",
  children,
}) {
  const style = tones[tone];

  return (
    <section
      className={`relative isolate flex min-h-[28rem] items-center overflow-clip bg-linear-to-br lg:min-h-[44rem] ${style.bg}`}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-60"
        style={{
          backgroundImage: `radial-gradient(${style.dots} 1px, transparent 1px)`,
          backgroundSize: "22px 22px",
        }}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -top-24 -right-16 h-80 w-80 rounded-full blur-3xl ${style.blobA}`}
      />
      <span
        aria-hidden="true"
        className={`pointer-events-none absolute -bottom-24 left-1/4 h-72 w-72 rounded-full blur-3xl ${style.blobB}`}
      />

      <PageContainer className="relative grid items-center gap-10 py-10 sm:py-14 lg:grid-cols-2 lg:gap-16 lg:py-20">
        <AuthPitch />

        <div className="mx-auto w-full max-w-lg lg:mx-0 lg:justify-self-end">
          {/* The icon sits in a row that centres it. */}
          <div className="flex justify-center">
            <span
              className={`grid h-12 w-12 place-items-center rounded-2xl bg-white shadow-sm ring-1 ring-slate-200 ${style.tile}`}
            >
              <NavIcon name={icon} className="h-6 w-6" />
            </span>
          </div>

          <h1
            className={`mt-4 bg-linear-to-r bg-clip-text pb-1 text-center text-3xl font-bold tracking-tight text-transparent sm:text-4xl ${style.title}`}
          >
            {title}
          </h1>
          <p className="mt-2 text-center text-sm text-slate-600 sm:text-base">
            {subtitle}
          </p>

          <div className="mt-6 sm:mt-8">{children}</div>

          {footer ? (
            <div className="mt-6 space-y-2 border-t border-slate-300/60 pt-5 text-center text-sm text-slate-600">
              {footer}
            </div>
          ) : null}
        </div>
      </PageContainer>
    </section>
  );
}
