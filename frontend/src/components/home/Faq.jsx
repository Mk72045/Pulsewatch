import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import { faq } from "./homeData.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Faq() {
  return (
    <section
      aria-labelledby="faq-title"
      className="bg-linear-to-b from-transparent via-indigo-50/70 to-transparent py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          id="faq-title"
          eyebrow="Questions"
          title="Frequently asked questions"
        />

        <div className="mx-auto mt-10 grid max-w-5xl gap-3 lg:grid-cols-2 lg:items-start xl:max-w-6xl">
          {faq.map((item) => (
            <details
              key={item.question}
              className="group rounded-xl border border-slate-200 bg-white p-4 transition-colors hover:border-emerald-200 open:border-emerald-200 open:bg-emerald-50/40 open:shadow-sm motion-reduce:transition-none"
            >
              <summary className="flex cursor-pointer list-none items-center justify-between gap-3 rounded text-sm font-semibold text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-emerald-600 [&::-webkit-details-marker]:hidden">
                {item.question}
                <NavIcon
                  name="chevron-down"
                  className="h-4 w-4 shrink-0 text-slate-400 transition-transform group-open:rotate-180 motion-reduce:transition-none"
                />
              </summary>
              <p className="mt-3 text-sm text-slate-600">{item.answer}</p>
            </details>
          ))}
        </div>
      </Container>
    </section>
  );
}
