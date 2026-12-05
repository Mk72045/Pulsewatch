import { Link } from "react-router-dom";
import Brand from "../navbar/Brand.jsx";
import NavIcon from "../navbar/NavIcon.jsx";
import PageContainer from "../PageContainer.jsx";
import BackToTop from "./BackToTop.jsx";
import FooterColumn from "./FooterColumn.jsx";
import FooterCta from "./FooterCta.jsx";
import FooterSocials from "./FooterSocials.jsx";
import {
  author,
  features,
  privateGroups,
  publicGroups,
  socials,
} from "./footerData.js";

export default function Footer({ user }) {
  const groups = user ? privateGroups : publicGroups;
  const socialLinks = socials.filter((item) => item.url);

  return (
    <footer className="relative isolate overflow-hidden bg-linear-to-b from-white via-emerald-50/70 to-sky-100/70">
      <div className="h-1 bg-linear-to-r from-emerald-400 via-sky-400 to-violet-400" />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-50"
        style={{
          backgroundImage:
            "radial-gradient(rgb(16 185 129 / 0.2) 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 -z-10 h-72 w-72 rounded-full bg-emerald-300/30 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-10 -z-10 h-72 w-72 rounded-full bg-sky-300/30 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -z-10 h-56 w-56 rounded-full bg-violet-200/30 blur-3xl"
      />

      <PageContainer className="py-10 lg:py-14">
        <FooterCta user={user} />

        <div className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
          <div>
            <Link
              to="/"
              className="inline-block rounded-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600"
            >
              <Brand />
            </Link>
            <p className="mt-3 max-w-sm text-sm text-slate-600">
              Know when your site goes down, before your users do.
            </p>
            <p className="mt-4 text-sm text-slate-600">
              Built by{" "}
              <span className="font-semibold text-slate-900">{author}</span>
            </p>
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
            {groups.map((group) => (
              <FooterColumn
                key={group.title}
                title={group.title}
                links={group.links}
              />
            ))}
            {socialLinks.length > 0 ? (
              <FooterSocials links={socialLinks} />
            ) : null}
          </div>
        </div>

        <section
          aria-labelledby="footer-does"
          className="mt-10 rounded-3xl border border-slate-200 bg-white/80 p-5 shadow-sm backdrop-blur sm:p-6 lg:mt-14"
        >
          <h2
            id="footer-does"
            className="text-xs font-semibold tracking-wider text-emerald-700 uppercase"
          >
            What Pulsewatch does
          </h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li
                key={feature.text}
                className="flex items-start gap-3 rounded-xl bg-white p-3 text-sm text-slate-700 ring-1 ring-slate-200 transition-shadow hover:shadow-md motion-reduce:transition-none"
              >
                <span
                  className={`grid h-9 w-9 shrink-0 place-items-center rounded-lg ${feature.chip}`}
                >
                  <NavIcon name={feature.icon} className="h-4 w-4" />
                </span>
                <span className="min-w-0 pt-1.5">{feature.text}</span>
              </li>
            ))}
          </ul>
        </section>

        {/* One row on every screen: the copyright on the left, the button on the right. */}
        <div className="mt-8 flex items-center justify-between gap-3 border-t border-slate-300/60 pt-6">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Pulsewatch
          </p>
          <BackToTop />
        </div>
      </PageContainer>
    </footer>
  );
}
