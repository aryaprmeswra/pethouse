import { api } from "@/utils/api";
import type { AppNotification, NotificationCategory } from "@/types";

interface NotificationDto {
  id: string;
  category: string;
  title: string;
  message: string;
  isRead: boolean;
  timeLabel: string;
  createdAt?: string;
}

/** Backend menyimpan kategori sebagai `type` dengan nilai order/booking/promo/system/breeding. */
function mapCategory(raw: string): NotificationCategory {
  switch (raw) {
    case "booking":
      return "reservation";
    case "order":
      return "order";
    case "promo":
      return "promo";
    case "system":
      return "health";
    default:
      return "health";
  }
}

export function transformNotification(dto: NotificationDto): AppNotification {
  return {
    id: dto.id,
    category: mapCategory(dto.category),
    title: dto.title,
    message: dto.message,
    timeLabel: dto.timeLabel,
    isRead: dto.isRead,
  };
}

export async function fetchNotifications() {
  const data = await api.get<{ notifications: NotificationDto[] }>("/notifications");
  return { notifications: data.notifications.map(transformNotification) };
}

export function markNotificationRead(id: string) {
  return api.patch<{ success: boolean }>(`/notifications/${id}/read`, {});
}

export function markAllNotificationsRead() {
  return api.patch<{ success: boolean }>("/notifications/read-all", {});
}
