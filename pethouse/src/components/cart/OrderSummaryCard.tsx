import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import type { OrderSummary } from "@/types";
import { cn } from "@/utils/classNames";
import { formatRupiah } from "@/utils/format";

interface OrderSummaryCardProps {
  title: string;
  summary: OrderSummary;
  itemCount: number;
  /** Isi tambahan di atas rincian (voucher, daftar barang). */
  children?: ReactNode;
  /** Area tombol aksi di bawah total. */
  footer?: ReactNode;
}

function SummaryLine({ label, value, valueClassName }: { label: string; value: string; valueClassName?: string }) {
  return (
    <div className="flex justify-between gap-3">
      <span>{label}</span>
      <span className={cn("text-right text-body-bold text-on-surface", valueClassName)}>{value}</span>
    </div>
  );
}

export function OrderSummaryCard({ title, summary, itemCount, children, footer }: OrderSummaryCardProps) {
  const isShippingKnown = summary.shippingFee !== null;
  const shippingLabel = !isShippingKnown
    ? "Dihitung di checkout"
    : summary.shippingFee === 0
      ? "Gratis"
      : formatRupiah(summary.shippingFee ?? 0);

  return (
    <Card padding="lg" className="shadow-md">
      <h2 className="mb-space-md border-b border-outline-variant/30 pb-space-md text-headline-md text-on-surface">
        {title}
      </h2>
      {children && <div className="mb-space-md space-y-space-md">{children}</div>}
      <div className="space-y-2 text-body-md text-on-surface-variant">
        <SummaryLine label={`Subtotal (${itemCount} barang)`} value={formatRupiah(summary.subtotal)} />
        {summary.discount > 0 && (
          <SummaryLine label="Diskon Voucher" value={`- ${formatRupiah(summary.discount)}`} valueClassName="text-secondary" />
        )}
        <SummaryLine
          label="Ongkos Kirim"
          value={shippingLabel}
          valueClassName={isShippingKnown && summary.shippingFee === 0 ? "text-secondary" : undefined}
        />
        <div className="flex items-baseline justify-between border-t border-outline-variant/30 pt-3">
          <span className="text-label-md font-bold uppercase text-on-surface-variant">
            {isShippingKnown ? "Total Pembayaran" : "Estimasi Total"}
          </span>
          <span className="text-headline-lg font-extrabold text-primary">{formatRupiah(summary.total)}</span>
        </div>
      </div>
      {footer && <div className="mt-space-lg">{footer}</div>}
    </Card>
  );
}
