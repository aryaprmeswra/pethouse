export type NotificationCategory = "reservation" | "order" | "promo" | "health";

export interface AppNotification {
  readonly id: string;
  readonly category: NotificationCategory;
  readonly title: string;
  readonly message: string;
  readonly timeLabel: string;
  readonly isRead: boolean;
}
