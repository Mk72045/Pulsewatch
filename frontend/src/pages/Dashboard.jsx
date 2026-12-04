import DashboardEmpty from "../components/dashboard/DashboardEmpty.jsx";
import DashboardHeader from "../components/dashboard/DashboardHeader.jsx";
import DashboardInsights from "../components/dashboard/DashboardInsights.jsx";
import DashboardStats from "../components/dashboard/DashboardStats.jsx";
import MonitorToolbar from "../components/dashboard/MonitorToolbar.jsx";
import ListSkeleton from "../components/ListSkeleton.jsx";
import LoadError from "../components/LoadError.jsx";
import MonitorCard from "../components/MonitorCard.jsx";
import PageBackdrop from "../components/PageBackdrop.jsx";
import PageContainer from "../components/PageContainer.jsx";
import { useAuth } from "../context/AuthContext.jsx";
import useMonitorActions from "../hooks/useMonitorActions.hook.js";
import useMonitorFilters from "../hooks/useMonitorFilters.hook.js";
import useMonitors from "../hooks/useMonitors.hook.js";
import { MAX_MONITORS, REFRESH_SECONDS } from "../utils/constants.js";

export default function Dashboard() {
  const { user } = useAuth();
  const list = useMonitors();
  const { busyId, toggle, remove } = useMonitorActions(list.setMonitors);
  const filters = useMonitorFilters(list.monitors);

  const { monitors, status } = list;
  const { visible, filtered } = filters;
  const ready = status === "ready";
  const atLimit = monitors.length >= MAX_MONITORS;

  return (
    <PageBackdrop>
      <DashboardHeader
        name={user.name}
        ready={ready}
        atLimit={atLimit}
        refreshing={list.refreshing}
        updatedAt={list.updatedAt}
        refreshSeconds={REFRESH_SECONDS}
        onRefresh={list.refresh}
        total={monitors.length}
        down={filters.counts.down}
      >
        {ready ? (
          <DashboardStats
            monitors={monitors}
            summaryById={list.summaryById}
            max={MAX_MONITORS}
          />
        ) : null}
      </DashboardHeader>

      <PageContainer className="py-8">
        {status === "loading" ? <ListSkeleton grid /> : null}

        {status === "error" ? (
          <LoadError message={list.loadError} onRetry={list.retry} />
        ) : null}

        {ready ? (
          <div className="grid grid-cols-[minmax(0,1fr)] gap-6 xl:grid-cols-[minmax(0,1fr)_22rem] xl:items-start">
            <div className="min-w-0 space-y-4">
              {monitors.length > 0 ? (
                <MonitorToolbar
                  query={filters.query}
                  onQuery={filters.setQuery}
                  filter={filters.filter}
                  onFilter={filters.setFilter}
                  counts={filters.counts}
                />
              ) : null}

              {filtered && visible.length > 0 ? (
                <p className="text-xs text-slate-500" aria-live="polite">
                  Showing {visible.length} of {monitors.length} monitors.
                </p>
              ) : null}

              {visible.length === 0 ? (
                <DashboardEmpty
                  filtered={filtered}
                  onClear={filters.clearFilters}
                />
              ) : (
                <ul className="grid gap-4 md:grid-cols-2">
                  {visible.map((monitor) => (
                    <MonitorCard
                      key={monitor._id}
                      monitor={monitor}
                      summary={list.summaryById[monitor._id]}
                      busy={busyId === monitor._id}
                      onToggle={() => toggle(monitor)}
                      onDelete={() => remove(monitor)}
                    />
                  ))}
                </ul>
              )}
            </div>

            {monitors.length > 0 ? (
              <DashboardInsights
                monitors={monitors}
                summaryById={list.summaryById}
              />
            ) : null}
          </div>
        ) : null}
      </PageContainer>
    </PageBackdrop>
  );
}
