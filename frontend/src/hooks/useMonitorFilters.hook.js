import { useState } from "react";
import { monitorState } from "../utils/monitorState.js";

// Monitors with a problem come first in the list.
const ORDER = { down: 0, pending: 1, up: 2, paused: 3 };

export default function useMonitorFilters(monitors) {
  // What the person typed in the search box, and the chosen chip.
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState("all");

  function clearFilters() {
    setQuery("");
    setFilter("all");
  }

  // Chip counts. A paused monitor counts as "paused", whatever its old status.
  const counts = { all: monitors.length, up: 0, down: 0, paused: 0 };

  for (const monitor of monitors) {
    const state = monitorState(monitor);

    if (state in counts) {
      counts[state] += 1;
    }
  }

  // Search and chips work on the list we already have, so no request is needed.
  const text = query.trim().toLowerCase();
  const visible = monitors
    .filter((monitor) => {
      if (filter !== "all" && monitorState(monitor) !== filter) {
        return false;
      }

      if (text === "") {
        return true;
      }

      return (
        String(monitor.name ?? "")
          .toLowerCase()
          .includes(text) ||
        String(monitor.url ?? "")
          .toLowerCase()
          .includes(text)
      );
    })
    // The sort is stable, so monitors in the same state keep their order.
    .sort((a, b) => ORDER[monitorState(a)] - ORDER[monitorState(b)]);

  // True only when monitors exist but the search or chip is hiding some of them.
  const filtered = monitors.length > 0 && (text !== "" || filter !== "all");

  return {
    query,
    setQuery,
    filter,
    setFilter,
    counts,
    visible,
    filtered,
    clearFilters,
  };
}
