import { useEffect } from "react";
import { format } from "date-fns";
import { useLocalStorage } from "./useLocalStorage";
import { useWorryWindow } from "./useWorryWindow";

const isNotificationSupported = () =>
  typeof window !== "undefined" && "Notification" in window;

const createNotification = (title: string, options?: NotificationOptions) => {
  try {
    return new Notification(title, options);
  } catch {
    return null;
  }
};

export const useWindowNotifications = () => {
  const { isOpen, nextWindowAt, windowStartLabel } = useWorryWindow();
  const [enabled, setEnabled] = useLocalStorage<boolean>(
    "worry_window_notifications",
    false
  );
  const [lastNotifiedDate, setLastNotifiedDate] = useLocalStorage<string | null>(
    "worry_window_last_notified",
    null
  );

  const requestPermission = async () => {
    if (!isNotificationSupported()) return false;
    if (Notification.permission === "granted") return true;
    const result = await Notification.requestPermission();
    return result === "granted";
  };

  useEffect(() => {
    if (!enabled || !isNotificationSupported()) return;

    let timeoutId: number | null = null;

    const todayKey = format(new Date(), "yyyy-MM-dd");
    const canNotifyToday = lastNotifiedDate !== todayKey;

    if (isOpen && canNotifyToday) {
      createNotification("Worry Window is open", {
        body: `Your 15-minute window started at ${windowStartLabel}.`,
        icon: "/icons/icon.svg"
      });
      setLastNotifiedDate(todayKey);
      return () => {
        if (timeoutId) window.clearTimeout(timeoutId);
      };
    }

    const msUntilOpen = Math.max(0, nextWindowAt.getTime() - Date.now());
    if (msUntilOpen === 0 || !canNotifyToday) return;

    timeoutId = window.setTimeout(() => {
      createNotification("Worry Window is open", {
        body: `Your 15-minute window started at ${windowStartLabel}.`,
        icon: "/icons/icon.svg"
      });
      setLastNotifiedDate(format(new Date(), "yyyy-MM-dd"));
    }, msUntilOpen);

    return () => {
      if (timeoutId) window.clearTimeout(timeoutId);
    };
  }, [enabled, isOpen, lastNotifiedDate, nextWindowAt, setLastNotifiedDate, windowStartLabel]);

  return {
    enabled,
    setEnabled,
    requestPermission,
    isSupported: isNotificationSupported()
  };
};
