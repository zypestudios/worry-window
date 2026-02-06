import { useMemo, useState } from "react";
import { useWorry } from "../context/WorryContext";
import {
  buildDailyStats,
  buildPeriodStats,
  formatDateLabel,
  formatMonthLabel,
  getLastNDaysKeys,
  getTodayKey
} from "../utils/analytics";

type ViewMode = "day" | "month" | "year";

const TrackingDashboard = () => {
  const { entries } = useWorry();
  const [view, setView] = useState<ViewMode>("day");

  const { todayStats, last7Stats, totals, monthStats, yearStats } = useMemo(() => {
    const daily = buildDailyStats(entries);
    const todayKey = getTodayKey();
    const todayStats = daily.find((item) => item.dateKey === todayKey) ?? {
      dateKey: todayKey,
      dumped: 0,
      resolved: 0,
      kept: 0
    };

    const last7Keys = getLastNDaysKeys(7);
    const last7Stats = last7Keys.map((key) => {
      return (
        daily.find((item) => item.dateKey === key) ?? {
          dateKey: key,
          dumped: 0,
          resolved: 0,
          kept: 0
        }
      );
    });

    const totals = last7Stats.reduce(
      (acc, item) => {
        acc.dumped += item.dumped;
        acc.resolved += item.resolved;
        acc.kept += item.kept;
        return acc;
      },
      { dumped: 0, resolved: 0, kept: 0 }
    );

    const monthStats = buildPeriodStats(entries, "month");
    const yearStats = buildPeriodStats(entries, "year");

    return { todayStats, last7Stats, totals, monthStats, yearStats };
  }, [entries]);

  const hasData = entries.length > 0;
  const resolveRate = totals.dumped > 0 ? Math.round((totals.resolved / totals.dumped) * 100) : 0;
  const avgPerDay = Math.round((totals.dumped / 7) * 10) / 10;

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="font-display text-2xl text-mist">Tracking</h3>
          <p className="mt-2 text-sm text-slate-300">See how you&apos;re handling worries over time.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          {(["day", "month", "year"] as ViewMode[]).map((mode) => (
            <button
              key={mode}
              type="button"
              onClick={() => setView(mode)}
              className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.25em] transition ${
                view === mode
                  ? "bg-mint/30 text-mint"
                  : "border border-white/10 bg-white/5 text-slate-300 hover:bg-white/10"
              }`}
            >
              {mode}
            </button>
          ))}
        </div>
      </div>

      {!hasData ? (
        <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-slate-400">
          Log a few worries to start seeing your daily trends.
        </div>
      ) : (
        <div className="mt-6 space-y-6">
          <div className="grid gap-3 sm:grid-cols-3">
            <StatCard label="Resolve rate" value={`${resolveRate}%`} />
            <StatCard label="Avg / day" value={avgPerDay} />
            <StatCard label="Last 7 days" value={totals.dumped} />
          </div>

          {view === "day" && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Today</p>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                <StatCard label="Dumped" value={todayStats.dumped} />
                <StatCard label="Resolved" value={todayStats.resolved} />
                <StatCard label="Kept" value={todayStats.kept} />
              </div>
              <div className="mt-6 space-y-2">
                {last7Stats.map((stat) => (
                  <RowStat
                    key={stat.dateKey}
                    label={formatDateLabel(stat.dateKey)}
                    dumped={stat.dumped}
                    resolved={stat.resolved}
                    kept={stat.kept}
                  />
                ))}
              </div>
            </div>
          )}

          {view === "month" && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Monthly</p>
              <div className="mt-4 space-y-2">
                {monthStats.length === 0 ? (
                  <p className="text-sm text-slate-400">No monthly data yet.</p>
                ) : (
                  monthStats.map((stat) => (
                    <RowStat
                      key={stat.periodKey}
                      label={formatMonthLabel(stat.periodKey)}
                      dumped={stat.dumped}
                      resolved={stat.resolved}
                      kept={stat.kept}
                    />
                  ))
                )}
              </div>
            </div>
          )}

          {view === "year" && (
            <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Yearly</p>
              <div className="mt-4 space-y-2">
                {yearStats.length === 0 ? (
                  <p className="text-sm text-slate-400">No yearly data yet.</p>
                ) : (
                  yearStats.map((stat) => (
                    <RowStat
                      key={stat.periodKey}
                      label={stat.periodKey}
                      dumped={stat.dumped}
                      resolved={stat.resolved}
                      kept={stat.kept}
                    />
                  ))
                )}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

const StatCard = ({ label, value }: { label: string; value: number | string }) => (
  <div className="rounded-xl border border-white/10 bg-white/5 p-3 text-center">
    <p className="text-xs uppercase tracking-[0.3em] text-slate-400">{label}</p>
    <p className="mt-2 font-display text-2xl text-mist">{value}</p>
  </div>
);

const RowStat = ({
  label,
  dumped,
  resolved,
  kept
}: {
  label: string;
  dumped: number;
  resolved: number;
  kept: number;
}) => (
  <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-300">
    <span className="text-slate-400">{label}</span>
    <span>{dumped} dumped</span>
    <span className="text-mint">{resolved} resolved</span>
    <span className="text-slate-500">{kept} kept</span>
  </div>
);

export default TrackingDashboard;
