import NavIcon from "../navbar/NavIcon.jsx";
import Container from "./Container.jsx";
import { stats } from "./homeData.js";

// Full class names on purpose, so Tailwind finds them.
const tones = {
  emerald: {
    box: "border-emerald-100 bg-linear-to-br from-emerald-50 to-white",
    icon: "bg-emerald-100 text-emerald-600",
    number: "from-emerald-600 to-teal-600",
  },
  amber: {
    box: "border-amber-100 bg-linear-to-br from-amber-50 to-white",
    icon: "bg-amber-100 text-amber-600",
    number: "from-amber-700 to-orange-600",
  },
  sky: {
    box: "border-sky-100 bg-linear-to-br from-sky-50 to-white",
    icon: "bg-sky-100 text-sky-600",
    number: "from-sky-600 to-teal-600",
  },
  violet: {
    box: "border-violet-100 bg-linear-to-br from-violet-50 to-white",
    icon: "bg-violet-100 text-violet-600",
    number: "from-violet-600 to-indigo-600",
  },
};

export default function StatsStrip() {
  return (
    <section aria-label="Pulsewatch at a glance" className="py-10 lg:py-14">
      <Container>
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {stats.map((stat) => (
            <li
              key={stat.label}
              className={`flex flex-col items-center rounded-2xl border p-5 text-center shadow-sm transition hover:-translate-y-0.5 hover:shadow-md motion-reduce:transition-none motion-reduce:hover:translate-y-0 sm:p-6 lg:p-8 ${tones[stat.tone].box}`}
            >
              <span
                className={`grid h-10 w-10 place-items-center rounded-xl ${tones[stat.tone].icon}`}
              >
                <NavIcon name={stat.icon} className="h-5 w-5" />
              </span>
              <p
                className={`mt-3 bg-linear-to-r bg-clip-text text-4xl font-extrabold text-transparent sm:text-5xl ${tones[stat.tone].number}`}
              >
                {stat.value}
              </p>
              <p className="mt-2 text-sm font-semibold text-slate-900">
                {stat.label}
              </p>
              <p className="mt-1 text-xs text-slate-600">{stat.text}</p>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
