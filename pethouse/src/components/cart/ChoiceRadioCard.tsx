import type { ChangeEvent, ReactNode } from "react";
import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/classNames";

interface ChoiceRadioCardProps {
  name: string;
  value: string;
  checked: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  icon: string;
  title: string;
  description: string;
  /** Teks kecil tambahan (catatan promo). */
  note?: string;
  trailing?: ReactNode;
}

/** Kartu pilihan radio (metode pengiriman & pembayaran). */
export function ChoiceRadioCard({
  name,
  value,
  checked,
  onChange,
  icon,
  title,
  description,
  note,
  trailing,
}: ChoiceRadioCardProps) {
  return (
    <label
      className={cn(
        "flex cursor-pointer items-center gap-3 rounded-xl p-4 transition-all duration-200",
        checked
          ? "bg-surface-container-low ring-2 ring-primary"
          : "bg-surface-container-lowest ring-1 ring-outline-variant/60 hover:bg-surface-container-low",
      )}
    >
      <input
        type="radio"
        name={name}
        value={value}
        checked={checked}
        onChange={onChange}
        className="h-4 w-4 shrink-0 accent-primary"
      />
      <Icon name={icon} className={cn("text-2xl", checked ? "text-primary" : "text-on-surface-variant")} />
      <div className="min-w-0 flex-1">
        <p className="text-body-bold text-on-surface">{title}</p>
        <p className="text-body-md text-on-surface-variant">{description}</p>
        {note && <p className="text-label-sm text-secondary">{note}</p>}
      </div>
      {trailing}
    </label>
  );
}
