import Container from "./Container.jsx";
import { stats } from "./homeData.js";

export default function StatsStrip() {
  return (
    <section
      aria-label="Pulsewatch at a glance"
      className="border-y border-slate-200 bg-white py-10"
    >
      <Container>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className="rounded-2xl bg-slate-50 p-4 text-center sm:p-6"
            >
              <p className="bg-linear-to-r from-emerald-600 to-sky-600 bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-500">{stat.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
