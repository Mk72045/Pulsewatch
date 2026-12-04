import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { AlertMock, ChartMock, IncidentMock } from "./TourMocks.jsx";

const items = [
  {
    title: "Response time charts",
    text: "Follow how fast your site answers over 6 hours, 24 hours or 7 days.",
    Mock: ChartMock,
  },
  {
    title: "Incidents that close themselves",
    text: "Every outage is listed. When the site is back, the incident closes without you doing anything.",
    Mock: IncidentMock,
  },
  {
    title: "Alerts on your phone",
    text: "Get an email and a Telegram message the moment an incident opens, and again when it is over.",
    Mock: AlertMock,
  },
];

export default function ProductTour() {
  return (
    <section
      aria-labelledby="tour-title"
            className="bg-linear-to-b from-transparent via-sky-100/60 to-transparent py-12 sm:py-16 lg:py-20"
    >
      <Container>
        <SectionHeading
          id="tour-title"
          eyebrow="See it in action"
          title="Everything in one clear view"
          text="These pictures use example data."
        />

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {items.map(({ title, text, Mock }) => (
            <article
              key={title}
              className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm"
            >
              <div className="bg-linear-to-br from-emerald-50 via-white to-sky-50 p-5">
                <Mock />
              </div>
              <div className="p-5">
                <h3 className="font-semibold text-slate-900">{title}</h3>
                <p className="mt-1 text-sm text-slate-600">{text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
