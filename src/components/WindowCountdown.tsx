import { useMemo } from "react";

type WindowCountdownProps = {
  secondsUntilOpen: number;
  nextWindowLabel: string;
};

const formatCountdown = (totalSeconds: number) => {
  const hours = Math.floor(totalSeconds / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return [hours, minutes, seconds]
    .map((value) => String(value).padStart(2, "0"))
    .join(":");
};

const WindowCountdown = ({ secondsUntilOpen, nextWindowLabel }: WindowCountdownProps) => {
  const display = useMemo(() => formatCountdown(secondsUntilOpen), [secondsUntilOpen]);

  return (
    <div className="relative mt-8 flex flex-col items-center">
      <div className="absolute inset-0 m-auto h-48 w-48 rounded-full border border-mint/30" />
      <div className="absolute inset-0 m-auto h-48 w-48 rounded-full border border-mint/20 animate-pulseRing" />
      <div className="relative flex h-40 w-40 flex-col items-center justify-center rounded-full bg-white/5 text-center">
        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Opens in</p>
        <p className="font-display text-3xl text-mist">{display}</p>
        <p className="text-xs text-slate-400">Next window at {nextWindowLabel}</p>
      </div>
    </div>
  );
};

export default WindowCountdown;
