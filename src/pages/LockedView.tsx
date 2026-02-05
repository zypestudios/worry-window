import WindowCountdown from "../components/WindowCountdown";
import { useWorry } from "../context/WorryContext";
import { useWorryWindow } from "../hooks/useWorryWindow";

const formatTime = (timestamp: number) =>
  new Date(timestamp).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

const LockedView = () => {
  const { entries } = useWorry();
  const latestEntry = entries[0];
  const { secondsUntilOpen, nextWindowAt } = useWorryWindow();

  return (
    <div className="glass-panel rounded-3xl p-8 shadow-soft">
      <div className="flex flex-col gap-3">
        <span className="w-fit rounded-full bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.25em] text-slate-300">
          Locked
        </span>
        <h2 className="font-display text-3xl text-mist">Your worries are safe here.</h2>
        <p className="text-sm text-slate-300">
          Worry Window stays closed so your mind can rest. We&apos;ll reopen when
          your daily 15-minute window begins.
        </p>
      </div>

      <WindowCountdown
        secondsUntilOpen={secondsUntilOpen}
        nextWindowLabel={nextWindowAt.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit"
        })}
      />

      <div className="mt-8 rounded-2xl border border-white/10 bg-white/5 p-4 text-xs text-slate-400">
        <p className="uppercase tracking-[0.3em] text-slate-500">Preview list</p>
        <ul className="mt-3 space-y-2 text-slate-300">
          <li className="flex items-center justify-between">
            <span>{entries.length} locked thoughts</span>
            <span className="text-mint">Hidden</span>
          </li>
          <li className="flex items-center justify-between">
            <span>Last dump</span>
            <span>{latestEntry ? formatTime(latestEntry.createdAt) : "No entries yet"}</span>
          </li>
        </ul>
      </div>
    </div>
  );
};

export default LockedView;
