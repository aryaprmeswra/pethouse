import { IconBadge } from "@/components/ui/IconBadge";
import { NOTIFICATION_CATEGORY_STYLES } from "@/data/notifications";
import type { AppNotification } from "@/types";
import { cn } from "@/utils/classNames";

interface NotificationItemProps {
  notification: AppNotification;
  onRead: (notificationId: string) => void;
}

export function NotificationItem({ notification, onRead }: NotificationItemProps) {
  const style = NOTIFICATION_CATEGORY_STYLES[notification.category];

  return (
    <button
      type="button"
      onClick={() => onRead(notification.id)}
      className={cn(
        "flex w-full items-start gap-space-md rounded-2xl p-space-md text-left shadow-sm transition-all hover:shadow-md",
        notification.isRead ? "bg-surface-container-lowest" : "bg-surface-container-lowest ring-2 ring-primary/30",
      )}
    >
      <IconBadge icon={style.icon} tone={style.tone} size="md" shape="circle" />
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-3">
          <h3 className="text-title-md text-on-surface">{notification.title}</h3>
          <span className="shrink-0 text-label-sm text-outline">{notification.timeLabel}</span>
        </div>
        <p className="mt-0.5 text-body-md text-on-surface-variant">{notification.message}</p>
        <span className="mt-2 inline-block text-label-sm font-bold uppercase tracking-wider text-outline">
          {style.label}
        </span>
      </div>
      {!notification.isRead && (
        <span aria-label="Belum dibaca" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-full bg-primary" />
      )}
    </button>
  );
}
