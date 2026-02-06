import type { WorryEntry } from "../types/worry";

type DailyStats = {
  dateKey: string;
  dumped: number;
  resolved: number;
  kept: number;
};

type PeriodStats = {
  periodKey: string;
  dumped: number;
  resolved: number;
  kept: number;
};

const getLocalDateKey = (timestamp: number) => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
};

const getMonthKey = (timestamp: number) => {
  const date = new Date(timestamp);
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  return `${year}-${month}`;
};

const getYearKey = (timestamp: number) => {
  return String(new Date(timestamp).getFullYear());
};

export const buildDailyStats = (entries: WorryEntry[]) => {
  const map = new Map<string, DailyStats>();

  entries.forEach((entry) => {
    const dateKey = getLocalDateKey(entry.createdAt);
    const current = map.get(dateKey) ?? {
      dateKey,
      dumped: 0,
      resolved: 0,
      kept: 0
    };

    current.dumped += 1;
    if (entry.status === "resolved") current.resolved += 1;
    if (entry.status === "kept") current.kept += 1;

    map.set(dateKey, current);
  });

  return Array.from(map.values()).sort((a, b) => (a.dateKey < b.dateKey ? 1 : -1));
};

export const buildPeriodStats = (
  entries: WorryEntry[],
  granularity: "month" | "year"
): PeriodStats[] => {
  const map = new Map<string, PeriodStats>();
  const getKey = granularity === "month" ? getMonthKey : getYearKey;

  entries.forEach((entry) => {
    const periodKey = getKey(entry.createdAt);
    const current = map.get(periodKey) ?? {
      periodKey,
      dumped: 0,
      resolved: 0,
      kept: 0
    };

    current.dumped += 1;
    if (entry.status === "resolved") current.resolved += 1;
    if (entry.status === "kept") current.kept += 1;

    map.set(periodKey, current);
  });

  return Array.from(map.values()).sort((a, b) => (a.periodKey < b.periodKey ? 1 : -1));
};

export const getTodayKey = () => getLocalDateKey(Date.now());

export const getLastNDaysKeys = (days: number) => {
  const keys: string[] = [];
  const today = new Date();
  for (let i = 0; i < days; i += 1) {
    const date = new Date(today);
    date.setDate(today.getDate() - i);
    keys.push(getLocalDateKey(date.getTime()));
  }
  return keys;
};

export const formatDateLabel = (dateKey: string) => {
  const [year, month, day] = dateKey.split("-").map(Number);
  const date = new Date(year, (month ?? 1) - 1, day ?? 1);
  return date.toLocaleDateString([], { month: "short", day: "numeric" });
};

export const formatMonthLabel = (periodKey: string) => {
  const [year, month] = periodKey.split("-").map(Number);
  const date = new Date(year, (month ?? 1) - 1, 1);
  return date.toLocaleDateString([], { month: "short", year: "numeric" });
};
