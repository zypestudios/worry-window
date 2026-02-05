import { useEffect, useMemo, useState } from "react";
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

export const useWorryWindow = () => {
  const [windowStart, setWindowStart] = useLocalStorage<string>(
    "worry_window_start",
    DEFAULT_START
  );
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const id = window.setInterval(() => setNow(new Date()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const value = useMemo(() => {
    const { hours, minutes } = parseTime(windowStart);
    const todayStart = setMinutes(setHours(startOfDay(now), hours), minutes);
    const todayEnd = addMinutes(todayStart, WINDOW_MINUTES);

    const isOpen = isWithinInterval(now, { start: todayStart, end: todayEnd });
    const nextWindowAt = isOpen
      ? todayEnd
      : now < todayStart
      ? todayStart
      : addDays(todayStart, 1);

    const secondsUntilOpen = Math.max(0, differenceInSeconds(nextWindowAt, now));

    return {
      isOpen,
      nextWindowAt,
      secondsUntilOpen,
      windowStart,
      windowEndLabel: todayEnd.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
    };
  }, [now, windowStart]);

  return {
    ...value,
    windowStartLabel: formatTimeLabel(windowStart),
    setWindowStart
  };
};
