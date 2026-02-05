import { useEffect, useState } from "react";

type SetState<T> = (value: T | ((prev: T) => T)) => void;

const safeJsonParse = <T,>(value: string | null, fallback: T): T => {
  if (!value) return fallback;
  try {
    return JSON.parse(value) as T;
  } catch {
    return fallback;
  }
};

export const useLocalStorage = <T,>(key: string, initialValue: T): [T, SetState<T>] => {
  const [storedValue, setStoredValue] = useState<T>(() => {
    if (typeof window === "undefined") return initialValue;
    return safeJsonParse<T>(window.localStorage.getItem(key), initialValue);
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(storedValue));
    } catch {
      // If storage is full or blocked, fail silently for now.
    }
  }, [key, storedValue]);

  return [storedValue, setStoredValue];
};
