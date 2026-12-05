import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import MonitorForm from "../components/monitor/MonitorForm.jsx";
import MonitorFormLayout from "../components/monitor/MonitorFormLayout.jsx";
import { fetchMonitor, updateMonitor } from "../services/monitorService.js";
import { handleApi } from "../utils/handleApi.js";

const pill =
  "inline-flex max-w-full items-center rounded-full bg-white/80 px-3 py-1 text-xs font-medium text-slate-700 ring-1 ring-slate-200";

export default function EditMonitor() {
  // The :id part of the URL /monitors/:id/edit
  const { id } = useParams();
  const navigate = useNavigate();
  const [monitor, setMonitor] = useState(null);
  // Exactly one of "loading", "error" or "ready".
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    async function load() {
      // The error is shown inside the page, so no error toast here.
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
  }, [id]);

  async function handleSubmit(values) {
    const result = await handleApi(() => updateMonitor(id, values), {
      success: "Monitor updated",
    });

    if (result.ok) {
      navigate("/dashboard");
    }

    return result;
  }

  return (
    <MonitorFormLayout
      icon="edit"
      title="Edit monitor"
      subtitle="Change the address or the settings of this monitor."
      pills={
        status === "ready" ? (
          <span className={pill}>
            <span className="truncate">{monitor.name}</span>
          </span>
        ) : null
      }
    >
      {status === "loading" ? (
        <div
          role="status"
          className="h-64 animate-pulse rounded-2xl bg-slate-200/80 motion-reduce:animate-none"
        >
          <span className="sr-only">Loading monitor...</span>
        </div>
      ) : null}

      {status === "error" ? (
        <p
          role="alert"
          className="rounded-2xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
        >
          {loadError}
        </p>
      ) : null}

      {status === "ready" ? (
        <MonitorForm
          submitLabel="Save changes"
          initial={monitor}
          onSubmit={handleSubmit}
          onCancel={() => navigate("/dashboard")}
        />
      ) : null}
    </MonitorFormLayout>
  );
}
