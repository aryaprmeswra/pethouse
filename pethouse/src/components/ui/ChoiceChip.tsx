import type { ReactNode } from "react";
import { cn } from "@/utils/classNames";

interface ChoiceChipProps {
  selected: boolean;
  onSelect: () => void;
  disabled?: boolean;
  className?: string;
  children: ReactNode;
}

/** Chip pilihan tunggal (tanggal, jam). */
export function ChoiceChip({ selected, onSelect, disabled, className, children }: ChoiceChipProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      aria-pressed={selected}
      onClick={onSelect}
      className={cn(
        "text-center transition-all",
        disabled
          ? "cursor-not-allowed bg-surface-variant text-outline line-through"
          : selected
            ? "bg-primary text-on-primary shadow-sm"
            : "bg-surface-container text-on-surface hover:bg-surface-container-high",
        className,
      )}
    >
      {children}
    </button>
  );
}
