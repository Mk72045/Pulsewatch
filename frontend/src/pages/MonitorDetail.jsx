import { useParams } from "react-router-dom";
import BackLink from "../components/BackLink.jsx";
import ListSkeleton from "../components/ListSkeleton.jsx";
import LoadError from "../components/LoadError.jsx";
import MonitorChartCard from "../components/monitor/MonitorChartCard.jsx";
import MonitorDetails from "../components/monitor/MonitorDetails.jsx";
import MonitorHero from "../components/monitor/MonitorHero.jsx";
import MonitorInsights from "../components/monitor/MonitorInsights.jsx";
import MonitorLastError from "../components/monitor/MonitorLastError.jsx";
import MonitorSlices from "../components/monitor/MonitorSlices.jsx";
import MonitorSpeed from "../components/monitor/MonitorSpeed.jsx";
import MonitorStats from "../components/monitor/MonitorStats.jsx";
import PageBackdrop from "../components/PageBackdrop.jsx";
import PageContainer from "../components/PageContainer.jsx";
import useMonitorDetail from "../hooks/useMonitorDetail.hook.js";

export default function MonitorDetail() {
  const { id } = useParams();
  const detail = useMonitorDetail(id);
  const { monitor, history, range, status } = detail;

  if (status === "loading") {
    return (
      <PageBackdrop>
        <PageContainer className="py-8">
          <ListSkeleton label="Loading monitor..." />
        </PageContainer>
      </PageBackdrop>
    );
  }

  if (status === "error") {
    return (
      <PageBackdrop>
        <PageContainer className="space-y-4 py-8">
          <LoadError message={detail.loadError} onRetry={detail.retry} />
          <BackLink to="/dashboard">Back to dashboard</BackLink>
        </PageContainer>
      </PageBackdrop>
    );
  }

  return (
    <PageBackdrop>
      <MonitorHero
        monitor={monitor}
        deleting={detail.deleting}
        onDelete={detail.remove}
      >
        <MonitorStats monitor={monitor} history={history} range={range} />
      </MonitorHero>

      <PageContainer className="space-y-6 py-8">
        <MonitorLastError monitor={monitor} />

        {/* Row 1: the chart and the summary. Grid items stretch, so both cards
            end at the same height and leave no empty space. */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] xl:grid-cols-[minmax(0,1fr)_24rem]">
          <MonitorChartCard
            range={range}
            onRange={detail.setRange}
            history={history}
            status={detail.historyStatus}
            spanHours={detail.spanHours}
          />
          {history ? <MonitorInsights history={history} range={range} /> : null}
        </div>

        {/* Row 2: three cards across the full width. */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 md:grid-cols-2 xl:grid-cols-3">
          <MonitorDetails
            monitor={monitor}
            className="md:col-span-2 xl:col-span-1"
          />
          {history ? (
            <>
              <MonitorSpeed history={history} />
              <MonitorSlices history={history} />
            </>
          ) : null}
        </div>
      </PageContainer>
    </PageBackdrop>
  );
}
