import { useEffect, useState } from "react";
import IncidentsEmpty from "../components/incidents/IncidentsEmpty.jsx";
import IncidentsHeader from "../components/incidents/IncidentsHeader.jsx";
import IncidentsInsights from "../components/incidents/IncidentsInsights.jsx";
import IncidentsSummary from "../components/incidents/IncidentsSummary.jsx";
import IncidentsTimeline from "../components/incidents/IncidentsTimeline.jsx";
import ListSkeleton from "../components/ListSkeleton.jsx";
import LoadError from "../components/LoadError.jsx";
import { fetchIncidents } from "../services/incidentService.js";
import { getInsights, groupByDay } from "../utils/incidentStats.js";
import { handleApi } from "../utils/handleApi.js";

export default function Incidents() {
  const [incidents, setIncidents] = useState([]);
  // Exactly one of "loading", "error" or "ready".
  const [status, setStatus] = useState("loading");
  const [loadError, setLoadError] = useState("");
  // Changing this number runs the loading effect again. Retry uses it.
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    async function load() {
      // A failed load is shown inside the page, so no error toast here.
      const result = await handleApi(fetchIncidents, { showError: false });

      if (result.ok) {
        setIncidents(result.data);
        setStatus("ready");
      } else {
        setLoadError(result.error.message);
        setStatus("error");
      }
    }

    load();
  }, [reloadKey]);

  function handleRetry() {
    setStatus("loading");
    setReloadKey(reloadKey + 1);
  }

  const ready = status === "ready";
  const hasIncidents = ready && incidents.length > 0;
  const ongoing = incidents.filter((item) => !item.resolvedAt).length;

  return (
    <section className="relative isolate overflow-hidden bg-linear-to-b from-slate-50 via-emerald-50/50 to-slate-50">
      {/* Soft colour in the side areas, so a wide screen is not plain white. */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[20%] -left-32 -z-10 h-96 w-96 rounded-full bg-emerald-200/40 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[45%] -right-32 -z-10 h-96 w-96 rounded-full bg-sky-200/50 blur-3xl"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-[75%] -left-24 -z-10 h-80 w-80 rounded-full bg-violet-200/40 blur-3xl"
      />

      <IncidentsHeader ready={ready} ongoing={ongoing}>
        {hasIncidents ? <IncidentsSummary incidents={incidents} /> : null}
      </IncidentsHeader>

      <div className="mx-auto max-w-6xl px-4 py-8 md:px-6 lg:py-10">
        {status === "loading" ? (
          <ListSkeleton label="Loading incidents..." />
        ) : null}

        {status === "error" ? (
          <LoadError message={loadError} onRetry={handleRetry} />
        ) : null}

        {ready && incidents.length === 0 ? <IncidentsEmpty /> : null}

        {hasIncidents ? (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_20rem]">
            {/* First in the code so it shows above the list on a phone, and
                moved to the right on a wide screen. */}
            <div className="lg:order-2 lg:sticky lg:top-6 lg:self-start">
              <IncidentsInsights insights={getInsights(incidents)} />
            </div>

            <IncidentsTimeline groups={groupByDay(incidents)} />
          </div>
        ) : null}
      </div>
    </section>
  );
}
