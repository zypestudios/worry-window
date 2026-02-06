import { useWorryWindow } from "../hooks/useWorryWindow";
import { useWindowNotifications } from "../hooks/useWindowNotifications";

const WindowSettings = () => {
  const {
    isOpen,
    windowStart,
    setWindowStart,
    windowStartLabel,
    windowEndLabel
  } = useWorryWindow();
  const { enabled, isSupported, requestPermission, setEnabled } = useWindowNotifications();
  const canEditWindow = isOpen;

  const handleNotifications = async () => {
    if (!isSupported) return;
    if (enabled) {
      setEnabled(false);
      return;
    }
    const granted = await requestPermission();
    if (granted) {
      setEnabled(true);
    }
  };

  return (
    <div className="glass-panel rounded-3xl p-6">
      <div className="flex items-center justify-between gap-3">
        <h3 className="font-display text-2xl text-mist">Daily Window</h3>
        <span
          className={`rounded-full px-3 py-1 text-xs uppercase tracking-[0.25em] ${
            isOpen ? "bg-mint/20 text-mint" : "bg-white/10 text-slate-300"
          }`}
        >
          {isOpen ? "Open" : "Closed"}
        </span>
      </div>
      <p className="mt-3 text-sm text-slate-300">
        Choose your 15-minute ritual. The app auto-locks outside this window.
      </p>
      <div className="mt-6 grid gap-4">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <label className="text-xs uppercase tracking-[0.3em] text-slate-400" htmlFor="window-start">
            Start time
          </label>
          <p className="mt-2 text-xs text-slate-500">
            {canEditWindow ? "Editing is open during your window." : "Locked until your window opens."}
          </p>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <input
              id="window-start"
              type="time"
              value={windowStart}
              onChange={(event) => {
                if (!canEditWindow) return;
                setWindowStart(event.target.value);
              }}
              disabled={!canEditWindow}
              className="w-full min-h-[44px] rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-base text-mist focus:border-mint/60 focus:outline-none disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto sm:text-sm"
            />
            <span className="text-xs text-slate-400">
              Window: {windowStartLabel} – {windowEndLabel}
            </span>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Notifications</p>
              <p className="mt-2 text-sm text-slate-200">
                Get a gentle nudge when your window opens.
              </p>
            </div>
            <button
              type="button"
              onClick={handleNotifications}
              disabled={!isSupported}
              className={`rounded-full px-4 py-2 text-xs font-semibold shadow-soft transition ${
                enabled
                  ? "bg-mint/30 text-mint"
                  : isSupported
                  ? "border border-white/20 bg-white/5 text-slate-200 hover:bg-white/10"
                  : "cursor-not-allowed border border-white/10 bg-white/5 text-slate-500"
              }`}
            >
              {enabled ? "Enabled" : isSupported ? "Enable" : "Unsupported"}
            </button>
          </div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Focus</p>
          <p className="mt-2 text-sm text-slate-200">
            Slow breathing, two questions, and gentle release.
          </p>
        </div>
      </div>
    </div>
  );
};

export default WindowSettings;
