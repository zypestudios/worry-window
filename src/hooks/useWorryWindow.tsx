import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import {
  addDays,
  addMinutes,
  differenceInSeconds,
  isWithinInterval,
  setHours,
  setMinutes,
  startOfDay
} from "date-fns";
import { useLocalStorage } from "./useLocalStorage";

type WorryWindowValue = {
  isOpen: boolean;
  nextWindowAt: Date;
  secondsUntilOpen: number;
  windowStart: string;
  windowStartLabel: string;
  windowEndLabel: string;
  setWindowStart: (value: string) => void;
};

const WorryWindowContext = createContext<WorryWindowValue | undefined>(undefined);

const DEFAULT_START = "18:00";
const WINDOW_MINUTES = 15;

const parseTime = (value: string) => {
  const [hours, minutes] = value.split(":").map(Number);
  if (Number.isNaN(hours) || Number.isNaN(minutes)) {
    return { hours: 18, minutes: 0 };
  }
  return { hours, minutes };
};

const formatTimeLabel = (value: string) => {
  const { hours, minutes } = parseTime(value);
  const date = setMinutes(setHours(new Date(), hours), minutes);
  return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
};

export const WorryWindowProvider = ({ children }: { children: ReactNode }) => {
  const [windowStart, setWindowStart] = useLocalStorage<string>(
    "worry_window_start",
    DEFAULT_START
  );
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const value = useMemo<WorryWindowValue>(() => {
    const { hours, minutes } = parseTime(windowStart);
    const startToday = setMinutes(setHours(startOfDay(now), hours), minutes);
    const endToday = addMinutes(startToday, WINDOW_MINUTES);

    const startPrev = addDays(startToday, -1);
    const endPrev = addMinutes(startPrev, WINDOW_MINUTES);

    const isOpenToday = isWithinInterval(now, { start: startToday, end: endToday });
    const isOpenPrev = isWithinInterval(now, { start: startPrev, end: endPrev });
    const isOpen = isOpenToday || isOpenPrev;

    const activeWindowEnd = isOpenPrev ? endPrev : endToday;
    const nextWindowAt = isOpen
      ? activeWindowEnd
      : now < startToday
      ? startToday
      : addDays(startToday, 1);

    const secondsUntilOpen = Math.max(0, differenceInSeconds(nextWindowAt, now));

    return {
      isOpen,
      nextWindowAt,
      secondsUntilOpen,
      windowStart,
      windowStartLabel: formatTimeLabel(windowStart),
      windowEndLabel: endToday.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      setWindowStart
    };
  }, [now, windowStart, setWindowStart]);

  return <WorryWindowContext.Provider value={value}>{children}</WorryWindowContext.Provider>;
};

export const useWorryWindow = () => {
  const context = useContext(WorryWindowContext);
  if (!context) {
    throw new Error("useWorryWindow must be used within WorryWindowProvider");
  }
  return context;
};
