import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import SectionHeading from "./SectionHeading.jsx";
import { AlertMock, ChartMock, IncidentMock } from "./TourMocks.jsx";
import { failedChecks, rangeList } from "./homeData.js";

// Full class names on purpose, so Tailwind finds them.
const items = [
  {
    title: "Response time charts",
    text: `Follow how fast your site answers over ${rangeList}.`,
    points: [
      `Switch between ${rangeList}`,
      "Average response time of successful checks",
      "Uptime and number of checks for the same window",
    ],
    Mock: ChartMock,
    panel: "from-emerald-100 via-white to-sky-100",
    check: "bg-emerald-100 text-emerald-700",
  },
  {
    title: "Incidents that close themselves",
    text: "Every outage is listed. When the site is back, the incident closes without you doing anything.",
    points: [
      `Opens after ${failedChecks}`,
      "Closes by itself when the site responds again",
      "Grouped by day, with your longest outage and most common errors",
    ],
    Mock: IncidentMock,
    panel: "from-amber-100 via-white to-rose-100",
    check: "bg-amber-100 text-amber-700",
  },
  {
    title: "Alerts on your phone",
    text: "Get an email and a Telegram message the moment an incident opens, and again when it is over.",
    points: [
      "Email and Telegram, both on at the same time",
      "Connect Telegram in Settings with no phone number",
      "Send yourself a test message to check it works",
    ],
    Mock: AlertMock,
    panel: "from-violet-100 via-white to-sky-100",
    check: "bg-violet-100 text-violet-700",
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

        <div className="mt-10 space-y-10 lg:mt-14 lg:space-y-20">
          {items.map((item, index) => (
            <article
              key={item.title}
              className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16"
            >
              {/* The picture changes side on every row. */}
              <div
                className={`rounded-3xl bg-linear-to-br p-6 shadow-sm ring-1 ring-white/80 sm:p-10 ${item.panel} ${
                  index % 2 === 1 ? "lg:order-2" : ""
                }`}
              >
                <div className="mx-auto max-w-md">
                  <item.Mock />
                </div>
              </div>

              <div>
                <h3 className="text-xl font-bold text-slate-900 sm:text-2xl">
                  {item.title}
                </h3>
                <p className="mt-2 text-slate-600">{item.text}</p>

                <ul className="mt-5 space-y-3">
                  {item.points.map((point) => (
                    <li key={point} className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${item.check}`}
                      >
                        <NavIcon name="check" className="h-3.5 w-3.5" />
                      </span>
                      <span className="text-sm text-slate-700 sm:text-base">
                        {point}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
