import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { useAuth } from "@/context/AuthContext";
import {
  fetchNotifications,
  markAllNotificationsRead,
  markNotificationRead,
} from "@/services/notificationService";
import type { AppNotification } from "@/types";

interface NotificationContextValue {
  notifications: readonly AppNotification[];
  unreadCount: number;
  isLoading: boolean;
  markAsRead: (notificationId: string) => void;
  markAllAsRead: () => void;
}

const NotificationContext = createContext<NotificationContextValue | null>(null);

export function NotificationProvider({ children }: { children: ReactNode }) {
  const { user, token } = useAuth();
  const [notifications, setNotifications] = useState<readonly AppNotification[]>([]);
  const [isLoading, setIsLoading] = useState(false);

  // Notifikasi selalu spesifik per akun: reset saat ganti akun / logout,
  // lalu muat ulang dari server hanya untuk akun yang sedang login.
  useEffect(() => {
    if (!user || !token) {
      setNotifications([]);
      setIsLoading(false);
      return;
    }

    let isCancelled = false;
    setNotifications([]);
    setIsLoading(true);

    fetchNotifications()
      .then((result) => {
        if (!isCancelled) setNotifications(result.notifications);
      })
      .catch((error) => {
        console.error("Gagal memuat notifikasi:", error);
        if (!isCancelled) setNotifications([]);
      })
      .finally(() => {
        if (!isCancelled) setIsLoading(false);
      });

    return () => {
      isCancelled = true;
    };
  }, [user?.id, token]);

  const markAsRead = useCallback((notificationId: string) => {
    setNotifications((previous) =>
      previous.map((item) => (item.id === notificationId ? { ...item, isRead: true } : item)),
    );
    markNotificationRead(notificationId).catch((error) =>
      console.error("Gagal menandai notifikasi dibaca:", error),
    );
  }, []);

  const markAllAsRead = useCallback(() => {
    setNotifications((previous) => previous.map((item) => ({ ...item, isRead: true })));
    markAllNotificationsRead().catch((error) =>
      console.error("Gagal menandai semua notifikasi dibaca:", error),
    );
  }, []);

  const value = useMemo<NotificationContextValue>(
    () => ({
      notifications,
      unreadCount: notifications.filter((item) => !item.isRead).length,
      isLoading,
      markAsRead,
      markAllAsRead,
    }),
    [notifications, isLoading, markAsRead, markAllAsRead],
  );

  return <NotificationContext.Provider value={value}>{children}</NotificationContext.Provider>;
}

export function useNotifications(): NotificationContextValue {
  const context = useContext(NotificationContext);
  if (!context) throw new Error("useNotifications harus dipakai di dalam <NotificationProvider>");
  return context;
}
