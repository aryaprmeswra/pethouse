import type { AppNotification, NotificationCategory } from "@/types";

export const INITIAL_NOTIFICATIONS: readonly AppNotification[] = [
  {
    id: "notif-1",
    category: "reservation",
    title: "Pengingat Janji Hari Ini",
    message: "Vaksinasi Tahunan Mochi dijadwalkan pukul 10:30 WIB bersama drh. Sarah Paramitha, M.Si.",
    timeLabel: "1 jam lalu",
    isRead: false,
  },
  {
    id: "notif-2",
    category: "order",
    title: "Pesanan Sedang Dikirim",
    message: "Pesanan PH-20251026-1187 sedang dalam perjalanan dan diperkirakan tiba hari ini.",
    timeLabel: "3 jam lalu",
    isRead: false,
  },
  {
    id: "notif-3",
    category: "health",
    title: "Vaksinasi Bruno Segera Jatuh Tempo",
    message: "Jadwalkan booster vaksin Bruno agar perlindungan imunitasnya tetap optimal.",
    timeLabel: "Kemarin",
    isRead: false,
  },
  {
    id: "notif-4",
    category: "promo",
    title: "Flash Sale Pakan & Suplemen",
    message: "Diskon pakan dan suplemen rekomendasi dokter berakhir malam ini. Cek katalog Pet Shop.",
    timeLabel: "2 hari lalu",
    isRead: true,
  },
  {
    id: "notif-5",
    category: "reservation",
    title: "Reservasi Grooming Selesai",
    message: "Full Grooming Medicated untuk Bruno telah selesai. Terima kasih telah mempercayakan anabul Anda.",
    timeLabel: "14 Okt",
    isRead: true,
  },
  {
    id: "notif-6",
    category: "order",
    title: "Pesanan Telah Diterima",
    message: "Pesanan PH-20251018-0932 telah sampai. Bagikan ulasan Anda untuk produk yang dibeli.",
    timeLabel: "20 Okt",
    isRead: true,
  },
];

export interface NotificationCategoryStyle {
  readonly label: string;
  readonly icon: string;
  readonly tone: "primaryFixed" | "secondaryFixed" | "secondaryContainer" | "errorContainer";
}

export const NOTIFICATION_CATEGORY_STYLES: Record<NotificationCategory, NotificationCategoryStyle> = {
  reservation: { label: "Reservasi", icon: "event_available", tone: "primaryFixed" },
  order: { label: "Pesanan", icon: "local_shipping", tone: "secondaryFixed" },
  health: { label: "Kesehatan", icon: "vaccines", tone: "secondaryContainer" },
  promo: { label: "Promo", icon: "sell", tone: "errorContainer" },
};
