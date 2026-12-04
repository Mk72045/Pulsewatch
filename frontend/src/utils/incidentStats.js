import { formatDuration } from "./formatTime.js";

// "Today", "Yesterday" or a date such as "Sat, 28 Nov 2026".
function dayLabel(date) {
  const today = new Date();
  const yesterday = new Date();
  yesterday.setDate(today.getDate() - 1);

  if (date.toDateString() === today.toDateString()) {
    return "Today";
  }

  if (date.toDateString() === yesterday.toDateString()) {
    return "Yesterday";
  }

  return date.toLocaleDateString(undefined, {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

// Newest first, grouped by the day the incident started (browser time zone).
export function groupByDay(incidents) {
  const sorted = [...incidents].sort(
    (a, b) => new Date(b.startedAt) - new Date(a.startedAt),
  );
  const groups = new Map();

  for (const incident of sorted) {
    const date = new Date(incident.startedAt);
    const key = date.toDateString();

    if (!groups.has(key)) {
      groups.set(key, { key, label: dayLabel(date), items: [] });
    }

    groups.get(key).items.push(incident);
  }

  return [...groups.values()];
}

// Biggest count first.
function sortByCount(map) {
  return [...map.entries()].sort((a, b) => b[1] - a[1]);
}

// Small facts for the side panels, worked out from the loaded list.
export function getInsights(incidents) {
  const perMonitor = new Map();
  const perError = new Map();
  let longest = null;

  for (const incident of incidents) {
    const name = incident.monitor?.name ?? "Deleted monitor";
    const error = incident.error ?? "No details";

    perMonitor.set(name, (perMonitor.get(name) ?? 0) + 1);
    perError.set(error, (perError.get(error) ?? 0) + 1);

    // An unresolved incident is counted until now.
    const end = incident.resolvedAt
      ? new Date(incident.resolvedAt).getTime()
      : Date.now();
    const ms = end - new Date(incident.startedAt).getTime();

    if (!longest || ms > longest.ms) {
      longest = {
        ms,
        name,
        duration: formatDuration(incident.startedAt, incident.resolvedAt),
      };
    }
  }

  const [topName, topCount] = sortByCount(perMonitor)[0] ?? [];

  return {
    topMonitor: topName ? { name: topName, count: topCount } : null,
    longest,
    errors: sortByCount(perError)
      .slice(0, 4)
      .map(([label, count]) => ({ label, count })),
  };
}

// Incidents per day for the last `days` days, oldest first. A day with no
// incidents is included with a count of 0. Days use the browser time zone,
// the same as groupByDay.
export function getDailyCounts(incidents, days = 14) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const list = Array.from({ length: days }, (_, index) => {
    const date = new Date(today);
    date.setDate(today.getDate() - (days - 1 - index));

    return { key: date.toDateString(), date, count: 0 };
  });

  const byKey = new Map(list.map((day) => [day.key, day]));

  for (const incident of incidents) {
    const day = byKey.get(new Date(incident.startedAt).toDateString());

    if (day) {
      day.count += 1;
    }
  }

  return list;
}
