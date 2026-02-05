import { useMemo, useState } from "react";
import { SectionTitle } from "../components/ModeToggle";
import ConfettiBurst from "../components/ConfettiBurst";
import { useWorry } from "../context/WorryContext";

const formatTime = (timestamp: number) =>
  new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const ReviewView = () => {
  const { entries, updateStatus } = useWorry();
  const [confettiKey, setConfettiKey] = useState(0);

  const activeEntries = useMemo(
    () => entries.filter((entry) => entry.status !== "resolved"),
    [entries]
  );

  const handleResolve = (id: string) => {
    updateStatus(id, "resolved");
    setConfettiKey((prev) => prev + 1);
  };

  return (
    <div className="glass-panel relative overflow-hidden rounded-3xl p-8 shadow-soft">
      <ConfettiBurst key={confettiKey} />
      <div className="flex items-center justify-between gap-4">
        <SectionTitle>Review Window</SectionTitle>
        <span className="rounded-full bg-mint/20 px-3 py-1 text-xs uppercase tracking-[0.25em] text-mint">
          Open Now
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-300">
        Go through each worry once. Resolve it or keep it for tomorrow.
      </p>

      {activeEntries.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-6 text-center">
          <p className="text-sm text-slate-300">No worries to review yet.</p>
          <p className="mt-2 text-xs text-slate-500">Your window is open—enjoy the calm.</p>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {activeEntries.map((entry) => (
            <li key={entry.id} className="rounded-2xl border border-white/10 bg-white/5 p-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <span className="text-xs uppercase tracking-[0.25em] text-slate-400">
                    {formatTime(entry.createdAt)}
                  </span>
                  {entry.status === "kept" && (
                    <span className="rounded-full bg-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300">
                      Keep
                    </span>
                  )}
                </div>
                {entry.tags && entry.tags.length > 0 && (
                  <div className="flex flex-wrap gap-2">
                    {entry.tags.map((tag) => (
                      <span
                        key={`${entry.id}-${tag}`}
                        className="rounded-full bg-white/10 px-2 py-1 text-[10px] uppercase tracking-[0.2em] text-slate-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
              <p className="mt-3 text-sm text-slate-100">{entry.text}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => handleResolve(entry.id)}
                  className="rounded-full bg-glow px-4 py-2 text-xs font-semibold text-slate-900 shadow-soft transition hover:-translate-y-0.5"
                >
                  Resolve
                </button>
                <button
                  type="button"
                  onClick={() => updateStatus(entry.id, "kept")}
                  className="rounded-full border border-white/20 bg-white/5 px-4 py-2 text-xs text-slate-200 transition hover:bg-white/10"
                >
                  Keep for later
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default ReviewView;
