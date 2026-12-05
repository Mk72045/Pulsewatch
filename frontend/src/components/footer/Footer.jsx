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

      <PageContainer className="space-y-10 py-10 lg:space-y-14 lg:py-14">
        <FooterCta user={user} />

        <div className="grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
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
          className="border-t border-slate-300/60 pt-10 lg:pt-12"
        >
          <h2
            id="footer-does"
            className="text-xs font-semibold tracking-wider text-emerald-700 uppercase"
          >
            What Pulsewatch does
          </h2>

          <ul className="mt-6 grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((feature) => (
              <li key={feature.title} className="flex items-start gap-4">
                <span
                  className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl ${feature.chip}`}
                >
                  <NavIcon name={feature.icon} className="h-5 w-5" />
                </span>
                <div className="min-w-0">
                  <h3 className="font-semibold text-slate-900">
                    {feature.title}
                  </h3>
                  <p className="mt-1 text-sm text-slate-600">{feature.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* One row on every screen: the copyright on the left, the button on the right. */}
        <div className="flex items-center justify-between gap-3 border-t border-slate-300/60 pt-6">
          <p className="text-xs text-slate-600">
            &copy; {new Date().getFullYear()} Pulsewatch
          </p>
          <BackToTop />
        </div>
      </PageContainer>
    </footer>
  );
}
