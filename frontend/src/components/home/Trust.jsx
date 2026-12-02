import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import { trust } from "./homeData.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Trust() {
  return (
    <section
      aria-labelledby="trust-title"
      className="bg-slate-50 py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <div className="rounded-3xl border border-emerald-100 bg-linear-to-br from-emerald-50 via-white to-sky-50 p-6 sm:p-10 lg:grid lg:grid-cols-2 lg:items-center lg:gap-12">
          <div>
            <SectionHeading
              id="trust-title"
              eyebrow="Reliability"
              title="Built so you can trust the alerts"
              text="An alert is only useful if it is real. Pulsewatch is designed to stay quiet until something is actually wrong."
              center={false}
            />
          </div>

          <ul className="mt-8 grid gap-6 lg:mt-0">
            {trust.map((item) => (
              <li key={item.title} className="flex items-start gap-4">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-full bg-emerald-100 text-emerald-700">
                  <NavIcon name="check" className="h-4 w-4" />
                </span>
                <div>
                  <h3 className="font-semibold text-slate-900">{item.title}</h3>
                  <p className="mt-1 text-sm text-slate-600">{item.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
