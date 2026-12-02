import DashboardEmpty from "../components/dashboard/DashboardEmpty.jsx";
import DashboardHeader from "../components/dashboard/DashboardHeader.jsx";
import DashboardStats from "../components/dashboard/DashboardStats.jsx";
import MonitorToolbar from "../components/dashboard/MonitorToolbar.jsx";
import ListSkeleton from "../components/ListSkeleton.jsx";
import LoadError from "../components/LoadError.jsx";
import MonitorCard from "../components/MonitorCard.jsx";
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
  const atLimit = monitors.length >= MAX_MONITORS;

  return (
    <section>
      <DashboardHeader
        name={user.name}
        ready={status === "ready"}
        atLimit={atLimit}
        refreshing={list.refreshing}
        updatedAt={list.updatedAt}
        refreshSeconds={REFRESH_SECONDS}
        onRefresh={list.refresh}
      />

      <div className="mt-6">
        {status === "loading" ? <ListSkeleton grid /> : null}

        {status === "error" ? (
          <LoadError message={list.loadError} onRetry={list.retry} />
        ) : null}

        {status === "ready" ? (
          <div className="space-y-6">
            <DashboardStats
              monitors={monitors}
              summaryById={list.summaryById}
              max={MAX_MONITORS}
            />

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
              <ul className="grid gap-4 lg:grid-cols-2">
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
        ) : null}
      </div>
    </section>
  );
}
