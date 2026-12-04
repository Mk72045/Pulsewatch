import { useParams } from "react-router-dom";
import BackLink from "../components/BackLink.jsx";
import ListSkeleton from "../components/ListSkeleton.jsx";
import LoadError from "../components/LoadError.jsx";
import MonitorChartCard from "../components/monitor/MonitorChartCard.jsx";
import MonitorDetails from "../components/monitor/MonitorDetails.jsx";
import MonitorHero from "../components/monitor/MonitorHero.jsx";
import MonitorInsights from "../components/monitor/MonitorInsights.jsx";
import MonitorLastError from "../components/monitor/MonitorLastError.jsx";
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

        {/* items-start: each card is only as tall as its own content. */}
        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_22rem] lg:items-start xl:grid-cols-[minmax(0,1fr)_24rem]">
          <MonitorChartCard
            range={range}
            onRange={detail.setRange}
            history={history}
            status={detail.historyStatus}
            spanHours={detail.spanHours}
          />

          <div className="space-y-6">
            <MonitorDetails monitor={monitor} />
            {history ? (
              <MonitorInsights history={history} range={range} />
            ) : null}
          </div>
        </div>
      </PageContainer>
    </PageBackdrop>
  );
}
  