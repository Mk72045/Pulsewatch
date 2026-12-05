import { useNavigate } from "react-router-dom";
import MonitorForm from "../components/monitor/MonitorForm.jsx";
import MonitorFormLayout from "../components/monitor/MonitorFormLayout.jsx";
import { createMonitor } from "../services/monitorService.js";
import { handleApi } from "../utils/handleApi.js";

export default function NewMonitor() {
  const navigate = useNavigate();

  async function handleSubmit(values) {
    const result = await handleApi(() => createMonitor(values), {
      success: "Monitor created",
    });

    if (result.ok) {
      navigate("/dashboard");
    }

    // The form uses the result to show field errors.
    return result;
  }

  return (
    <MonitorFormLayout
      icon="plus"
      title="New monitor"
      subtitle="Enter the address to watch and how often to check it."
    >
      <MonitorForm
        submitLabel="Add monitor"
        onSubmit={handleSubmit}
        onCancel={() => navigate("/dashboard")}
      />
    </MonitorFormLayout>
  );
}
