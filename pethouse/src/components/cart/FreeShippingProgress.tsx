import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { FREE_SHIPPING_THRESHOLD } from "@/constants/commerce";
import { formatRupiah } from "@/utils/format";

export function FreeShippingProgress({ subtotal }: { subtotal: number }) {
  const remaining = Math.max(FREE_SHIPPING_THRESHOLD - subtotal, 0);
  const progressPercent = Math.min(Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100), 100);
  const isUnlocked = remaining === 0;

  return (
    <Card padding="md" className="space-y-space-sm">
      <div className="flex items-center gap-3">
        <Icon name={isUnlocked ? "celebration" : "local_shipping"} className="text-2xl text-secondary" />
        <p className="text-body-md text-on-surface">
          {isUnlocked ? (
            <strong className="text-body-bold">Selamat! Anda mendapat gratis ongkir Same-Day Instant.</strong>
          ) : (
            <>
              Belanja <strong className="text-body-bold text-primary">{formatRupiah(remaining)}</strong> lagi untuk
              gratis ongkir Same-Day Instant.
            </>
          )}
        </p>
      </div>
      <div
        role="progressbar"
        aria-label="Progres gratis ongkir"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={progressPercent}
        className="h-2 w-full overflow-hidden rounded-full bg-surface-container"
      >
        <div
          className="h-full rounded-full bg-secondary transition-all duration-300"
          style={{ width: `${progressPercent}%` }}
        />
      </div>
    </Card>
  );
}
