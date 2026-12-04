import { Link } from "react-router-dom";
import Container from "./Container.jsx";
import { MONITOR_INTERVALS } from "../../utils/constants.js";

const focus =
  "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const perks = [
  `Checks every ${Math.min(...MONITOR_INTERVALS)} to ${Math.max(...MONITOR_INTERVALS)} minutes`,
  "Email and Telegram alerts",
  "Public status page",
];

export default function FinalCta({ user }) {
  return (
    <section className="pb-16 pt-4 sm:pb-20">
      <Container>
        <div className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-emerald-700 via-teal-700 to-sky-800 px-6 py-12 text-center text-white shadow-lg shadow-emerald-700/20 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-10 -top-10 -z-10 h-56 w-56 rounded-full bg-white/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-16 -left-10 -z-10 h-56 w-56 rounded-full bg-sky-300/30 blur-3xl" />

          <h2 className="mx-auto max-w-2xl text-balance text-2xl font-bold sm:text-4xl">
            {user
              ? "Your monitors are waiting"
              : "Start watching your site today"}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-emerald-50">
            {user
              ? "Open your dashboard to see uptime, response times and incidents."
              : "Create an account, add a URL and Pulsewatch tells you when it goes down."}
          </p>

          <ul className="mt-6 flex flex-wrap justify-center gap-2">
            {perks.map((perk) => (
              <li
                key={perk}
                className="rounded-full bg-white/15 px-3 py-1 text-xs font-medium text-white ring-1 ring-white/30"
              >
                {perk}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
            {user ? (
              <Link
                to="/dashboard"
                className={`rounded-lg bg-white px-5 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 ${focus}`}
              >
                Go to dashboard
              </Link>
            ) : (
              <>
                <Link
                  to="/register"
                  className={`rounded-lg bg-white px-5 py-3 text-sm font-semibold text-emerald-700 transition-colors hover:bg-emerald-50 ${focus}`}
                >
                  Create an account
                </Link>
                <Link
                  to="/login"
                  className={`rounded-lg border border-white/40 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-white/10 ${focus}`}
                >
                  Log in
                </Link>
              </>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
