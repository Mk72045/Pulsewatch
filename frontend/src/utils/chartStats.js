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
