// Three small figures for one monitor on the dashboard. Kept separate from
// StatusBadge because a monitor can be up right now and still have had a bad day.
export default function UptimeCell({ summary }) {
  if (!summary || summary.uptimePercent === null) {
    return <p className="text-xs text-slate-500">No checks in 24h</p>;
  }

  const { uptimePercent, avgResponseTimeMs, checks } = summary;

  // Anything below 99.5% is worth a second look, so it is not shown in green.
  let tone = "text-red-700";

  if (uptimePercent >= 99.5) {
    tone = "text-emerald-700";
  } else if (uptimePercent >= 95) {
    tone = "text-amber-700";
  }

  const items = [
    { label: "Uptime (24h)", value: `${uptimePercent}%`, tone },
    {
      label: "Avg response",
      value: avgResponseTimeMs !== null ? `${avgResponseTimeMs} ms` : "n/a",
      tone: "text-slate-900",
    },
    { label: "Checks", value: checks, tone: "text-slate-900" },
  ];

  return (
    <dl className="grid grid-cols-3 gap-2">
      {items.map((item) => (
        <div key={item.label} className="rounded-xl bg-slate-50 p-2.5">
          <dt className="text-[11px] text-slate-500">{item.label}</dt>
          <dd className={`mt-0.5 text-sm font-bold ${item.tone}`}>
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
