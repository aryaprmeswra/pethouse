import { cn } from "@/utils/classNames";
import { formatRupiah } from "@/utils/format";

interface PriceTagProps {
  price: number;
  originalPrice?: number;
  /** `inline`: harga & coret berdampingan. `stacked`: harga coret di atas. */
  layout?: "inline" | "stacked";
}

export function PriceTag({ price, originalPrice, layout = "inline" }: PriceTagProps) {
  const original = originalPrice ? (
    <span
      className={cn(
        "text-outline line-through",
        layout === "inline" ? "text-body-md" : "block text-label-sm",
      )}
    >
      {formatRupiah(originalPrice)}
    </span>
  ) : null;

  const current = <span className="text-headline-sm text-primary">{formatRupiah(price)}</span>;

  if (layout === "stacked") {
    return (
      <div>
        {original}
        {current}
      </div>
    );
  }

  return (
    <div className="flex items-baseline gap-2">
      {current}
      {original}
    </div>
  );
}
