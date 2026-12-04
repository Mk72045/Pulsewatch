import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useConfirm } from "../context/ConfirmContext.jsx";
import { fetchMonitorHistory } from "../services/historyService.js";
import { deleteMonitor, fetchMonitor } from "../services/monitorService.js";
import { CHART_RANGES } from "../utils/constants.js";
import { handleApi } from "../utils/handleApi.js";

export default function useMonitorDetail(id) {
  const navigate = useNavigate();
  const confirmAction = useConfirm();

  const [monitor, setMonitor] = useState(null);
  const [history, setHistory] = useState(null);
  const [range, setRange] = useState("24h");
  // "loading" | "error" | "ready" for the monitor itself.
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  const [reloadKey, setReloadKey] = useState(0);
  // The chart loads separately, so changing the range does not blank the page.
  const [historyStatus, setHistoryStatus] = useState("loading");
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    async function load() {
      const result = await handleApi(() => fetchMonitor(id), {
        showError: false,
      });

      if (result.ok) {
        setMonitor(result.data);
        setStatus("ready");
      } else {
        setLoadError(result.error.message);
        setStatus("error");
      }
    }

    load();
  }, [id, reloadKey]);

  useEffect(() => {
    let cancelled = false;

    async function loadHistory() {
      setHistoryStatus("loading");

      const result = await handleApi(() => fetchMonitorHistory(id, range), {
        showError: false,
      });

      // The user can change the range again before this answers, so the older
      // answer must not overwrite the newer one.
      if (cancelled) {
        return;
      }

      if (result.ok) {
        setHistory(result.data);
        setHistoryStatus("ready");
      } else {
        setHistoryStatus("error");
      }
    }

    loadHistory();

    return () => {
      cancelled = true;
    };
  }, [id, range, reloadKey]);

  function retry() {
    setStatus("loading");
    setReloadKey(reloadKey + 1);
  }

  async function remove() {
    const confirmed = await confirmAction({
      title: "Delete monitor?",
      message: `"${monitor.name}" and its history will be deleted. This cannot be undone.`,
      confirmLabel: "Delete",
      tone: "danger",
    });

    if (!confirmed) {
      return;
    }

    setDeleting(true);

    const result = await handleApi(() => deleteMonitor(id), {
      success: "Monitor deleted",
    });

    setDeleting(false);

    if (result.ok) {
      navigate("/dashboard");
    }
  }

  // How many hours the chart covers for the chosen range.
  const spanHours = CHART_RANGES.find((item) => item.key === range)?.hours;

  return {
    monitor,
    history,
    range,
    setRange,
    status,
    loadError,
    historyStatus,
    deleting,
    spanHours,
    retry,
    remove,
  };
}
