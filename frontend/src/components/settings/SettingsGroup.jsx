// Full class names on purpose, so Tailwind finds them.
const tones = {
  emerald: "bg-emerald-100 text-emerald-800",
  violet: "bg-violet-100 text-violet-800",
};

// A coloured label above a column of settings cards.
export default function SettingsGroup({ title, tone, children }) {
  return (
    <section className="min-w-0 space-y-4">
      <p
        className={`inline-flex rounded-full px-3 py-1 text-xs font-semibold tracking-wide uppercase ${tones[tone]}`}
      >
        {title}
      </p>
      {children}
    </section>
  );
}
