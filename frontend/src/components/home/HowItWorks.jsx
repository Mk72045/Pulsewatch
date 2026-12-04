import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import { steps } from "./homeData.js";
import SectionHeading from "./SectionHeading.jsx";

export default function HowItWorks() {
  return (
    <section
      aria-labelledby="how-title"
      className="bg-linear-to-b from-transparent via-amber-50/70 to-transparent py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          id="how-title"
          eyebrow="How it works"
          title="Up and running in three steps"
        />

        <ol className="mt-10 grid gap-6 md:grid-cols-3 lg:mt-14 lg:gap-8">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="relative overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm lg:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute right-4 top-1 text-7xl font-black text-slate-100"
              >
                {index + 1}
              </span>
              <span
                className={`relative grid h-11 w-11 place-items-center rounded-xl ${step.chip}`}
              >
                <NavIcon name={step.icon} className="h-5 w-5" />
              </span>
              <p className="relative mt-5 text-xs font-semibold tracking-wider text-slate-500 uppercase">
                Step {index + 1}
              </p>
              <h3 className="relative mt-1 text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="relative mt-2 text-sm text-slate-600">
                {step.text}
              </p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
