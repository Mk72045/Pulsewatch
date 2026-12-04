import { useParams } from "react-router-dom";
import BackLink from "../components/BackLink.jsx";
import ListSkeleton from "../components/ListSkeleton.jsx";
import LoadError from "../components/LoadError.jsx";
import MonitorChartCard from "../components/monitor/MonitorChartCard.jsx";
import MonitorHero from "../components/monitor/MonitorHero.jsx";
import MonitorInsights from "../components/monitor/MonitorInsights.jsx";
import MonitorLastError from "../components/monitor/MonitorLastError.jsx";
import MonitorStats from "../components/monitor/MonitorStats.jsx";
import PageBackdrop from "../components/PageBackdrop.jsx";
import useMonitorDetail from "../hooks/useMonitorDetail.hook.js";

// The width of the content under the banner. It lines up with the navbar.
const wrap = "mx-auto max-w-6xl px-4 py-8 md:px-6";

export default function MonitorDetail() {
  const { id } = useParams();
  const detail = useMonitorDetail(id);
  const { monitor, history, range, status } = detail;

  if (status === "loading") {
    return (
      <PageBackdrop>
        <div className={wrap}>
          <ListSkeleton label="Loading monitor..." />
        </div>
      </PageBackdrop>
    );
  }

  if (status === "error") {
    return (
      <PageBackdrop>
        <div className={`${wrap} space-y-4`}>
          <LoadError message={detail.loadError} onRetry={detail.retry} />
          <BackLink to="/dashboard">Back to dashboard</BackLink>
        </div>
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

      <div className={`${wrap} space-y-6`}>
        <MonitorLastError monitor={monitor} />

        <div className="grid grid-cols-[minmax(0,1fr)] gap-6 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <MonitorChartCard
            range={range}
            onRange={detail.setRange}
            history={history}
            status={detail.historyStatus}
            spanHours={detail.spanHours}
          />
          {history ? <MonitorInsights history={history} range={range} /> : null}
        </div>
      </div>
    </PageBackdrop>
  );
}
