import { useEffect, useState } from "react";
import IncidentsActivity from "../components/incidents/IncidentsActivity.jsx";
import IncidentsEmpty from "../components/incidents/IncidentsEmpty.jsx";
import IncidentsHeader from "../components/incidents/IncidentsHeader.jsx";
import IncidentsInsights from "../components/incidents/IncidentsInsights.jsx";
import IncidentsSummary from "../components/incidents/IncidentsSummary.jsx";
import IncidentsTimeline from "../components/incidents/IncidentsTimeline.jsx";
import ListSkeleton from "../components/ListSkeleton.jsx";
import LoadError from "../components/LoadError.jsx";
import PageBackdrop from "../components/PageBackdrop.jsx";
import PageContainer from "../components/PageContainer.jsx";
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
    <PageBackdrop>
      <IncidentsHeader ready={ready} ongoing={ongoing}>
        {hasIncidents ? <IncidentsSummary incidents={incidents} /> : null}
      </IncidentsHeader>

      <PageContainer className="py-8 lg:py-10">
        {status === "loading" ? (
          <ListSkeleton label="Loading incidents..." />
        ) : null}

        {status === "error" ? (
          <LoadError message={loadError} onRetry={handleRetry} />
        ) : null}

        {ready && incidents.length === 0 ? <IncidentsEmpty /> : null}

        {hasIncidents ? (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-8 lg:grid-cols-[minmax(0,1fr)_20rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
            {/* First in the code so it shows above the list on a phone, and
                moved to the right on a wide screen. It sticks below the
                navbar only on the widest screens, where there is room. */}
            <div className="space-y-4 lg:order-2 lg:self-start 2xl:sticky 2xl:top-24">
              <IncidentsInsights insights={getInsights(incidents)} />
              <IncidentsActivity incidents={incidents} />
            </div>

            <IncidentsTimeline groups={groupByDay(incidents)} />
          </div>
        ) : null}
      </PageContainer>
    </PageBackdrop>
  );
}
