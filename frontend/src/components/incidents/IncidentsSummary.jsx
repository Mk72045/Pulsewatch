import NavIcon from "../navbar/NavIcon.jsx";

// Full class names on purpose, so Tailwind finds them.
const tones = {
  sky: {
    box: "bg-sky-50 ring-sky-100",
    icon: "bg-sky-100 text-sky-600",
    number: "text-sky-700",
  },
  red: {
    box: "bg-red-50 ring-red-100",
    icon: "bg-red-100 text-red-600",
    number: "text-red-700",
  },
  emerald: {
    box: "bg-emerald-50 ring-emerald-100",
    icon: "bg-emerald-100 text-emerald-600",
    number: "text-emerald-700",
  },
};

// Three small counts. They are counted from the list we already loaded.
export default function IncidentsSummary({ incidents }) {
  const ongoing = incidents.filter((item) => !item.resolvedAt).length;

  const tiles = [
    { label: "Total", value: incidents.length, icon: "chart", tone: "sky" },
    { label: "Ongoing", value: ongoing, icon: "incidents", tone: "red" },
    {
      label: "Resolved",
      value: incidents.length - ongoing,
      icon: "check",
      tone: "emerald",
    },
  ];

  return (
    <ul className="grid grid-cols-3 gap-3">
      {tiles.map((tile) => (
        <li
          key={tile.label}
          className={`flex flex-col items-center rounded-2xl p-3 text-center ring-1 sm:p-4 ${tones[tile.tone].box}`}
        >
          <span
            className={`grid h-8 w-8 place-items-center rounded-lg sm:h-9 sm:w-9 ${tones[tile.tone].icon}`}
          >
            <NavIcon name={tile.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
          </span>
          <p
            className={`mt-2 text-2xl font-bold sm:text-3xl ${tones[tile.tone].number}`}
          >
            {tile.value}
          </p>
          <p className="text-xs font-medium text-slate-600">{tile.label}</p>
        </li>
      ))}
    </ul>
  );
}
