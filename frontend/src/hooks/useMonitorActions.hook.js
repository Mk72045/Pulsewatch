import { useState } from "react";
import { useConfirm } from "../context/ConfirmContext.jsx";
import { deleteMonitor, updateMonitor } from "../services/monitorService.js";
import { handleApi } from "../utils/handleApi.js";

// `setMonitors` comes from useMonitors, so the list updates after an action.
export default function useMonitorActions(setMonitors) {
  const confirmAction = useConfirm();
  // The monitor with a request running, so its buttons can be disabled.
  const [busyId, setBusyId] = useState(null);

  async function toggle(monitor) {
    setBusyId(monitor._id);

    const result = await handleApi(
      () => updateMonitor(monitor._id, { isActive: !monitor.isActive }),
      { success: monitor.isActive ? "Monitor paused" : "Monitor resumed" },
    );

    setBusyId(null);

    if (result.ok) {
      setMonitors((current) =>
        current.map((item) => (item._id === monitor._id ? result.data : item)),
      );
    }
  }

  async function remove(monitor) {
    const confirmed = await confirmAction({
      title: "Delete monitor?",
      message: `"${monitor.name}" will be deleted. This cannot be undone.`,
      confirmLabel: "Delete",
      tone: "danger",
    });

    if (!confirmed) {
      return;
    }

    setBusyId(monitor._id);

    const result = await handleApi(() => deleteMonitor(monitor._id), {
      success: "Monitor deleted",
    });

    setBusyId(null);

    if (result.ok) {
      setMonitors((current) =>
        current.filter((item) => item._id !== monitor._id),
      );
    }
  }

  return { busyId, toggle, remove };
}
