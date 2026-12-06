import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { ROUTES } from "@/constants/routes";
import type { BadgeTone, OrderRecord, OrderStatus } from "@/types";
import { formatRupiah } from "@/utils/format";

const STATUS_STYLE: Record<OrderStatus, { label: string; tone: BadgeTone }> = {
  processing: { label: "Diproses", tone: "neutral" },
  shipped: { label: "Dikirim", tone: "primaryFixed" },
  delivered: { label: "Selesai", tone: "secondaryContainer" },
};

export function OrderList({ orders }: { orders: readonly OrderRecord[] }) {
  if (orders.length === 0) {
    return (
      <EmptyState
        icon="receipt_long"
        title="Belum ada pesanan"
        description="Riwayat belanja Pet Shop Anda akan tampil di sini."
        action={
          <ButtonLink to={ROUTES.petShop} icon="storefront">
            Mulai Belanja
          </ButtonLink>
        }
      />
    );
  }

  return (
    <div className="space-y-space-md">
      {orders.map((order) => {
        const status = STATUS_STYLE[order.status];

        return (
          <Card key={order.id} padding="md" interactive>
            <div className="mb-space-sm flex flex-wrap items-center justify-between gap-2">
              <div>
                <span className="block break-all font-mono text-body-bold text-primary">{order.code}</span>
                <span className="text-label-md text-outline">{order.dateLabel}</span>
              </div>
              <Badge tone={status.tone} className="px-3">
                {status.label}
              </Badge>
            </div>
            <ul className="space-y-1 text-body-md text-on-surface-variant">
              {order.lines.map((line) => (
                <li key={line.name} className="flex justify-between gap-3">
                  <span className="line-clamp-1">{line.name}</span>
                  <span className="shrink-0 text-body-bold text-on-surface">× {line.quantity}</span>
                </li>
              ))}
            </ul>
            <div className="mt-space-md flex flex-wrap items-center justify-between gap-space-sm border-t border-outline-variant/30 pt-space-sm">
              <div>
                <span className="block text-label-sm uppercase text-on-surface-variant">Total Belanja</span>
                <span className="text-headline-sm text-primary">{formatRupiah(order.total)}</span>
              </div>
              <ButtonLink to={ROUTES.petShop} variant="tonal" size="sm" icon="replay">
                Beli Lagi
              </ButtonLink>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
