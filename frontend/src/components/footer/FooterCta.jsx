import { Link, useLocation } from "react-router-dom";
import { isActivePath } from "../../utils/isActivePath.js";
import NavIcon from "../navbar/NavIcon.jsx";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

export default function FooterCta({ user }) {
  const { pathname } = useLocation();

  // No point asking someone to register while they are on the register page.
  // "/" is hidden because the Home page has its own call-to-action band.
  const hiddenOn = user
    ? ["/", "/monitors/new"]
    : ["/", "/login", "/register", "/verify-email"];

  if (isActivePath(pathname, hiddenOn)) {
    return null;
  }

  const cta = user
    ? {
        title: "Watching something new?",
        text: "Add a website or an API and Pulsewatch starts checking it.",
        label: "Add monitor",
        to: "/monitors/new",
        icon: "plus",
      }
    : {
        title: "Start monitoring in minutes",
        text: "Create an account, add a URL and get alerted when it goes down.",
        label: "Create account",
        to: "/register",
        icon: "register",
      };

  return (
    <section className="relative isolate overflow-hidden rounded-3xl border border-emerald-200 bg-linear-to-br from-emerald-100 via-white to-sky-100 p-6 shadow-sm sm:p-8 lg:flex lg:items-center lg:justify-between lg:gap-8">
      <div className="pointer-events-none absolute -top-12 -right-10 -z-10 h-48 w-48 rounded-full bg-emerald-300/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 left-1/3 -z-10 h-40 w-40 rounded-full bg-sky-300/40 blur-3xl" />

      <div className="flex min-w-0 items-start gap-4">
        <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-emerald-600 shadow-sm ring-1 ring-slate-200">
          <NavIcon name={cta.icon} className="h-6 w-6" />
        </span>
        <div className="min-w-0">
          <h2 className="text-xl font-bold text-slate-900 sm:text-2xl">
            {cta.title}
          </h2>
          <p className="mt-1 text-sm text-slate-600 sm:text-base">{cta.text}</p>
        </div>
      </div>

      <div className="mt-5 flex flex-col gap-3 sm:flex-row lg:mt-0 lg:shrink-0">
        <Link
          to={cta.to}
          className={`group inline-flex items-center justify-center gap-2 rounded-xl bg-slate-900 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-slate-800 sm:py-2.5 ${focus}`}
        >
          <NavIcon name={cta.icon} className="h-4 w-4" />
          {cta.label}
          <NavIcon
            name="arrow-right"
            className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
          />
        </Link>

        {!user ? (
          <Link
            to="/login"
            className={`inline-flex items-center justify-center rounded-xl border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 sm:py-2.5 ${focus}`}
          >
            Log in
          </Link>
        ) : null}
      </div>
    </section>
  );
}
