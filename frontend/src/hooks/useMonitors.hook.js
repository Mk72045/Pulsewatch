import { useEffect, useState } from "react";
import { fetchMonitorsSummary } from "../services/historyService.js";
import { fetchMonitors } from "../services/monitorService.js";
import { REFRESH_SECONDS } from "../utils/constants.js";
import { handleApi } from "../utils/handleApi.js";

// Turns the summary rows into an object keyed by monitor id.
function toSummaryMap(rows) {
  return Object.fromEntries(rows.map((row) => [row._id, row]));
}

export default function useMonitors() {
  const [monitors, setMonitors] = useState([]);
  // Uptime of each monitor over the last day, keyed by monitor id. Loading it
  // separately means a failed summary never hides the monitor list.
  const [summaryById, setSummaryById] = useState({});
  // The list is always in exactly one of these: "loading", "error" or "ready".
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  // Changing this number runs the loading effects again. Retry uses it.
  const [reloadKey, setReloadKey] = useState(0);
  // True while the Refresh button is waiting for the server.
  const [refreshing, setRefreshing] = useState(false);
  // When the list was last loaded, shown under the title.
  const [updatedAt, setUpdatedAt] = useState(null);

  useEffect(() => {
    async function load() {
      // A failed load is shown inside the page, so no error toast here.
      const result = await handleApi(fetchMonitors, { showError: false });

      if (result.ok) {
        setMonitors(result.data);
        setUpdatedAt(new Date());
        setStatus("ready");
      } else {
        setLoadError(result.error.message);
        setStatus("error");
      }
    }

    load();
  }, [reloadKey]);

  // If this fails the cards simply show "No checks in 24h", which is honest
  // and does not break the page.
  useEffect(() => {
    async function loadSummary() {
      const result = await handleApi(fetchMonitorsSummary, {
        showError: false,
      });

      if (result.ok) {
        setSummaryById(toSummaryMap(result.data));
      }
    }

    loadSummary();
  }, [reloadKey]);

  // Refresh the list now and then, so new check results appear without a reload.
  useEffect(() => {
    if (status !== "ready") {
      return;
    }

    const timer = setInterval(async () => {
      // No need to ask the server while the tab is hidden.
      if (document.hidden) {
        return;
      }

      const result = await handleApi(fetchMonitors, { showError: false });

      if (result.ok) {
        setMonitors(result.data);
        setUpdatedAt(new Date());
      }
    }, REFRESH_SECONDS * 1000);

    // Runs when the page closes or `status` changes, so no timer is left running.
    return () => clearInterval(timer);
  }, [status]);

  function retry() {
    setStatus("loading");
    setReloadKey(reloadKey + 1);
  }

  // The Refresh button. It reloads the list and the uptime figures without
  // showing the loading skeleton again.
  async function refresh() {
    if (refreshing) {
      return;
    }

    setRefreshing(true);

    const [list, summary] = await Promise.all([
      handleApi(fetchMonitors),
      handleApi(fetchMonitorsSummary, { showError: false }),
    ]);

    if (list.ok) {
      setMonitors(list.data);
      setUpdatedAt(new Date());
    }

    if (summary.ok) {
      setSummaryById(toSummaryMap(summary.data));
    }

    setRefreshing(false);
  }

  return {
    monitors,
    setMonitors,
    summaryById,
    status,
    loadError,
    refreshing,
    updatedAt,
    retry,
    refresh,
  };
}
