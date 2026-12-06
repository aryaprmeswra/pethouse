import { Link } from "react-router-dom";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import type { CartItem } from "@/types";
import { formatRupiah } from "@/utils/format";

interface CartItemRowProps {
  item: CartItem;
  /** Rute detail produk (bila produk ada di katalog). */
  detailPath?: string;
  onQuantityChange: (itemId: string, quantity: number) => void;
  onRemove: (item: CartItem) => void;
}

export function CartItemRow({ item, detailPath, onQuantityChange, onRemove }: CartItemRowProps) {
  const image = (
    <img src={item.image.src} alt={item.image.alt} className="h-full w-full object-contain p-2" />
  );

  return (
    <Card padding="md" interactive className="flex flex-col gap-space-md sm:flex-row sm:items-center">
      <div className="h-24 w-24 shrink-0 overflow-hidden rounded-xl bg-surface-container-low">
        {detailPath ? (
          <Link to={detailPath} aria-label={`Lihat detail ${item.name}`} className="block h-full w-full">
            {image}
          </Link>
        ) : (
          image
        )}
      </div>

      <div className="min-w-0 flex-1">
        <span className="block text-label-md font-semibold text-primary">{item.subtitle}</span>
        <h3 className="line-clamp-2 text-title-md text-on-surface">
          {detailPath ? (
            <Link to={detailPath} className="transition-colors hover:text-primary">
              {item.name}
            </Link>
          ) : (
            item.name
          )}
        </h3>
        <p className="mt-1 text-body-md text-on-surface-variant">{formatRupiah(item.unitPrice)} / item</p>
      </div>

      <div className="flex items-center justify-between gap-space-md sm:flex-col sm:items-end">
        <QuantityStepper
          label={`Jumlah ${item.name}`}
          value={item.quantity}
          onChange={(quantity) => onQuantityChange(item.id, quantity)}
        />
        <div className="flex items-center gap-space-md sm:flex-col sm:items-end sm:gap-1">
          <span className="text-headline-sm text-primary">{formatRupiah(item.unitPrice * item.quantity)}</span>
          <button
            type="button"
            onClick={() => onRemove(item)}
            className="inline-flex items-center gap-1 text-label-md text-outline transition-colors hover:text-error"
          >
            <Icon name="delete" className="text-base" />
            Hapus
          </button>
        </div>
      </div>
    </Card>
  );
}
