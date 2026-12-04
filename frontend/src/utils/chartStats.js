// What one slice of the chart shows: "up", "partial", "down" or "none".
export function stripState(okRatio) {
  if (okRatio === null) {
    return "none";
  }

  if (okRatio >= 0.999) {
    return "up";
  }

  return okRatio > 0 ? "partial" : "down";
}

// Counts for the whole window, worked out from the points already loaded.
export function getWindowStats(points) {
  const counts = { up: 0, partial: 0, down: 0, none: 0 };
  let fastest = null;
  let slowest = null;

  for (const point of points) {
    counts[stripState(point.okRatio)] += 1;

    const value = point.avgResponseTimeMs;

    if (value === null) {
      continue;
    }

    if (fastest === null || value < fastest) {
      fastest = value;
    }

    if (slowest === null || value > slowest) {
      slowest = value;
    }
  }

  return { ...counts, fastest, slowest };
}

// A slice belongs to the first band whose "max" is above its response time.
export const SPEED_BANDS = [
  { key: "fast", label: "Under 100 ms", max: 100 },
  { key: "good", label: "100 to 300 ms", max: 300 },
  { key: "slow", label: "300 to 1000 ms", max: 1000 },
  { key: "verySlow", label: "Over 1000 ms", max: Infinity },
];

// How many slices fall in each speed band, with the share of the slices
// that have a response time.
export function getSpeedBands(points) {
  const counts = SPEED_BANDS.map(() => 0);
  let total = 0;

  for (const point of points) {
    const value = point.avgResponseTimeMs;

    if (value === null) {
      continue;
    }

    total += 1;
    counts[SPEED_BANDS.findIndex((band) => value < band.max)] += 1;
  }

  return SPEED_BANDS.map((band, index) => ({
    ...band,
    count: counts[index],
    percent: total > 0 ? Math.round((counts[index] / total) * 100) : 0,
  }));
}

// The slowest slices, slowest first. filter() makes a new array, so the
// original list is never changed by the sort.
export function getSlowestSlices(points, limit = 3) {
  return points
    .filter((point) => point.avgResponseTimeMs !== null)
    .sort((a, b) => b.avgResponseTimeMs - a.avgResponseTimeMs)
    .slice(0, limit);
}

// Slices where some or all checks failed, newest first, and how many there
// are in total.
export function getFailedSlices(points, limit = 4) {
  const failed = points
    .filter((point) => point.okRatio !== null && point.okRatio < 0.999)
    .reverse();

  return { items: failed.slice(0, limit), total: failed.length };
}
