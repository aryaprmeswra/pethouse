import { useMemo, useState } from "react";
import { NotificationItem } from "@/components/notifications/NotificationItem";
import { Button } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ToggleGroup, type ToggleOption } from "@/components/ui/ToggleGroup";
import { useNotifications } from "@/context/NotificationContext";
import { NOTIFICATION_CATEGORY_STYLES } from "@/data/notifications";
import type { NotificationCategory } from "@/types";

type CategoryFilter = NotificationCategory | "all";

const FILTER_OPTIONS: readonly ToggleOption<CategoryFilter>[] = [
  { value: "all", label: "Semua" },
  { value: "reservation", label: NOTIFICATION_CATEGORY_STYLES.reservation.label },
  { value: "order", label: NOTIFICATION_CATEGORY_STYLES.order.label },
  { value: "health", label: NOTIFICATION_CATEGORY_STYLES.health.label },
  { value: "promo", label: NOTIFICATION_CATEGORY_STYLES.promo.label },
];

export function NotificationsPage() {
  const { notifications, unreadCount, isLoading, markAsRead, markAllAsRead } = useNotifications();
  const [filter, setFilter] = useState<CategoryFilter>("all");

  const visibleNotifications = useMemo(
    () => (filter === "all" ? notifications : notifications.filter((item) => item.category === filter)),
    [notifications, filter],
  );

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow={unreadCount > 0 ? `${unreadCount} Belum Dibaca` : "Semua Sudah Dibaca"}
        eyebrowIcon="notifications"
        title={
          <>
            Pusat <span className="text-primary">Notifikasi</span>
          </>
        }
        description="Pantau pengingat janji, status pesanan, kesehatan anabul, dan promo terbaru di satu tempat."
        aside={
          <Button variant="tonal" size="sm" icon="done_all" disabled={unreadCount === 0} onClick={markAllAsRead}>
            Tandai Semua Dibaca
          </Button>
        }
      />

      <Section tone="background">
        <div className="mx-auto max-w-3xl">
          <div className="no-scrollbar mb-space-lg overflow-x-auto">
            <ToggleGroup
              ariaLabel="Filter kategori notifikasi"
              options={FILTER_OPTIONS}
              value={filter}
              onChange={setFilter}
              className="flex items-center gap-space-xs"
            />
          </div>

          {isLoading ? (
            <p className="py-space-xl text-center text-body-md text-on-surface-variant">
              Memuat notifikasi...
            </p>
          ) : visibleNotifications.length === 0 ? (
            <EmptyState
              icon="notifications_off"
              title={notifications.length === 0 ? "Belum ada notifikasi" : "Tidak ada notifikasi di kategori ini"}
              description={
                notifications.length === 0
                  ? "Notifikasi akan muncul di sini setelah Anda melakukan reservasi atau pemesanan pertama."
                  : "Coba pilih kategori lain untuk melihat notifikasi Anda."
              }
            />
          ) : (
            <div className="space-y-space-md">
              {visibleNotifications.map((notification) => (
                <NotificationItem key={notification.id} notification={notification} onRead={markAsRead} />
              ))}
            </div>
          )}
        </div>
      </Section>
    </div>
  );
}
