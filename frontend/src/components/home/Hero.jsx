import { Link } from "react-router-dom";
import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import SamplePreview from "./SamplePreview.jsx";
import { failedChecksSentence } from "./homeData.js";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-600";

const primaryButton = `group inline-flex items-center justify-center gap-2 rounded-lg bg-slate-900 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-slate-800 ${focus}`;
const secondaryButton = `inline-flex items-center justify-center rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-50 ${focus}`;

const perks = [
  { label: "Email alerts", icon: "mail" },
  { label: "Telegram alerts", icon: "bell" },
  { label: "Public status page", icon: "globe" },
];

export default function Hero({ user }) {
  return (
    <section className="relative isolate overflow-hidden bg-linear-to-br from-white via-emerald-50 to-sky-50">
      <div className="pointer-events-none absolute -right-20 -top-20 -z-10 h-80 w-80 rounded-full bg-emerald-300/30 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-24 left-1/4 -z-10 h-80 w-80 rounded-full bg-sky-300/30 blur-3xl" />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 h-40 bg-linear-to-b from-transparent to-sky-50"
      />

      <Container className="py-12 sm:py-16 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12 xl:gap-20">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-3 py-1 text-xs font-semibold text-emerald-700">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75 motion-reduce:animate-none" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              Uptime monitoring for websites and APIs
            </span>

            <h1 className="mt-4 text-balance text-3xl font-bold tracking-tight text-slate-900 sm:text-5xl xl:text-6xl">
              Know when your site goes down,{" "}
              <span className="bg-linear-to-r from-emerald-600 to-sky-600 bg-clip-text text-transparent">
                before your users do
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-base text-slate-600 sm:text-lg">
              Pulsewatch checks your websites and APIs on a schedule.{" "}
              {failedChecksSentence} open an incident and send you an email and
              a Telegram message. When the site recovers, the incident closes by
              itself.
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              {user ? (
                <Link to="/dashboard" className={primaryButton}>
                  Go to dashboard
                  <NavIcon
                    name="arrow-right"
                    className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                  />
                </Link>
              ) : (
                <>
                  <Link to="/register" className={primaryButton}>
                    Create an account
                    <NavIcon
                      name="arrow-right"
                      className="h-4 w-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                    />
                  </Link>
                  <Link to="/login" className={secondaryButton}>
                    Log in
                  </Link>
                </>
              )}
            </div>

            <ul className="mt-6 flex flex-wrap gap-2">
              {perks.map((perk) => (
                <li
                  key={perk.label}
                  className="inline-flex items-center gap-1.5 rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-600 ring-1 ring-slate-200"
                >
                  <NavIcon
                    name={perk.icon}
                    className="h-3.5 w-3.5 text-emerald-600"
                  />
                  {perk.label}
                </li>
              ))}
            </ul>
          </div>

          <SamplePreview />
        </div>
      </Container>
    </section>
  );
}
