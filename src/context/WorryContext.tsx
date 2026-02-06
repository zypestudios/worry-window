import { createContext, useCallback, useContext, useEffect, useMemo, type ReactNode } from "react";
import { useLocalStorage } from "../hooks/useLocalStorage";
import type { WorryEntry } from "../types/worry";

type AddWorryArgs = {
  text: string;
  tags?: string[];
};

type WorryContextValue = {
  entries: WorryEntry[];
  addWorry: (payload: AddWorryArgs) => void;
  updateStatus: (id: string, status: WorryEntry["status"]) => void;
  clearAll: () => void;
};

const WorryContext = createContext<WorryContextValue | undefined>(undefined);

const SCHEMA_VERSION = 2;
const SCHEMA_VERSION_KEY = "worry_window_schema_version";

const createId = () => {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `worry_${Date.now()}_${Math.random().toString(16).slice(2)}`;
};

export const WorryProvider = ({ children }: { children: ReactNode }) => {
  const [entries, setEntries] = useLocalStorage<WorryEntry[]>("worry_window_entries", []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const rawVersion = window.localStorage.getItem(SCHEMA_VERSION_KEY);
      const storedVersion = rawVersion ? Number(rawVersion) : 1;
      if (Number.isNaN(storedVersion) || storedVersion >= SCHEMA_VERSION) return;

      setEntries((prev) =>
        prev.map((entry) => ({
          ...entry,
          status: entry.status ?? "open"
        }))
      );
      window.localStorage.setItem(SCHEMA_VERSION_KEY, String(SCHEMA_VERSION));
    } catch (error) {
      console.warn("Worry Window migration failed", error);
    }
  }, [setEntries]);

  const addWorry = useCallback(({ text, tags }: AddWorryArgs) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const nextEntry: WorryEntry = {
      id: createId(),
      text: trimmed,
      createdAt: Date.now(),
      tags,
      status: "open"
    };

    setEntries((prev) => [nextEntry, ...prev]);
  }, [setEntries]);

  const updateStatus = useCallback(
    (id: string, status: WorryEntry["status"]) => {
      setEntries((prev) =>
        prev.map((entry) => (entry.id === id ? { ...entry, status } : entry))
      );
    },
    [setEntries]
  );

  const clearAll = useCallback(() => setEntries([]), [setEntries]);

  const value = useMemo(
    () => ({ entries, addWorry, updateStatus, clearAll }),
    [entries, addWorry, updateStatus, clearAll]
  );

  return <WorryContext.Provider value={value}>{children}</WorryContext.Provider>;
};

export const useWorry = () => {
  const context = useContext(WorryContext);
  if (!context) {
    throw new Error("useWorry must be used within WorryProvider");
  }
  return context;
};
