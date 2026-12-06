import { Badge } from "@/components/ui/Badge";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/routes";
import type { BadgeTone, ReservationRecord, ReservationStatus } from "@/types";
import { formatRupiah } from "@/utils/format";

const STATUS_STYLE: Record<ReservationStatus, { label: string; tone: BadgeTone }> = {
  upcoming: { label: "Akan Datang", tone: "primaryFixed" },
  completed: { label: "Selesai", tone: "secondaryContainer" },
  cancelled: { label: "Dibatalkan", tone: "neutral" },
};

interface ReservationListProps {
  reservations: readonly ReservationRecord[];
  onCancel: (reservationId: string) => void;
}

export function ReservationList({ reservations, onCancel }: ReservationListProps) {
  if (reservations.length === 0) {
    return (
      <EmptyState
        icon="event_busy"
        title="Belum ada reservasi"
        description="Jadwalkan kunjungan klinik, grooming, atau penitipan untuk anabul Anda."
        action={
          <ButtonLink to={ROUTES.clinic} icon="calendar_month">
            Buat Reservasi
          </ButtonLink>
        }
      />
    );
  }

  return (
    <div className="space-y-space-md">
      {reservations.map((reservation) => {
        const status = STATUS_STYLE[reservation.status];

        return (
          <Card key={reservation.id} padding="md" interactive>
            <div className="mb-space-sm flex flex-wrap items-center justify-between gap-2">
              <span className="font-mono text-body-bold text-primary">{reservation.code}</span>
              <Badge tone={status.tone} className="px-3">
                {status.label}
              </Badge>
            </div>
            <h3 className="text-title-md text-on-surface">
              {reservation.packageName} · {reservation.petName}
            </h3>
            <p className="text-body-md text-on-surface-variant">{reservation.serviceLabel}</p>
            <div className="mt-space-sm grid grid-cols-1 gap-1 text-body-md text-on-surface-variant sm:grid-cols-2">
              <span className="flex items-center gap-2">
                <Icon name="schedule" className="text-sm text-primary" /> {reservation.scheduleLabel}
              </span>
              <span className="flex items-center gap-2">
                <Icon name="stethoscope" className="text-sm text-secondary" /> {reservation.specialistName}
              </span>
            </div>
            <div className="mt-space-md flex flex-wrap items-center justify-between gap-space-sm border-t border-outline-variant/30 pt-space-sm">
              <span className="text-headline-sm text-primary">{formatRupiah(reservation.price)}</span>
              {reservation.status === "upcoming" && (
                <div className="flex items-center gap-space-sm">
                  <ButtonLink to={ROUTES.clinic} variant="tonal" size="sm" icon="edit_calendar">
                    Jadwalkan Ulang
                  </ButtonLink>
                  <Button variant="tonal" size="sm" icon="close" onClick={() => onCancel(reservation.id)}>
                    Batalkan
                  </Button>
                </div>
              )}
              {reservation.status === "completed" && (
                <ButtonLink to={ROUTES.clinic} variant="tonal" size="sm" icon="replay">
                  Pesan Lagi
                </ButtonLink>
              )}
            </div>
          </Card>
        );
      })}
    </div>
  );
}
