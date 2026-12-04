import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import { features } from "./homeData.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Features() {
  return (
    <section
      aria-labelledby="features-title"
      className="bg-linear-to-b from-transparent via-violet-100/60 to-transparent py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          id="features-title"
          eyebrow="Features"
          title="Everything you need to stay informed"
          text="Pulsewatch watches your sites so you do not have to."
        />

        {/* A bento grid: on a large screen some cards are two columns wide. */}
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">
          {features.map((feature) => (
            <li
              key={feature.title}
              className={`rounded-2xl border p-6 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 lg:p-8 ${feature.card} ${feature.span}`}
            >
              <span
                className={`grid h-11 w-11 place-items-center rounded-xl ${feature.chip}`}
              >
                <NavIcon name={feature.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {feature.title}
              </h3>
              <p className="mt-2 max-w-prose text-sm text-slate-600 lg:text-base">
                {feature.text}
              </p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
