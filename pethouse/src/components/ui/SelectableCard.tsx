import type { KeyboardEvent, ReactNode } from "react";
import { cn } from "@/utils/classNames";

interface SelectableCardProps {
  selected: boolean;
  onSelect: () => void;
  /** Warna ring saat terpilih. */
  accent?: "primary" | "secondary";
  className?: string;
  children: ReactNode;
}

/** Kartu yang dapat dipilih (pasien, paket layanan, dokter). */
export function SelectableCard({
  selected,
  onSelect,
  accent = "primary",
  className,
  children,
}: SelectableCardProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      onSelect();
    }
  };

  return (
    <div
      role="button"
      tabIndex={0}
      aria-pressed={selected}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
      className={cn(
        "cursor-pointer rounded-xl p-4 transition-all duration-200",
        selected
          ? cn("bg-surface-container-low ring-2", accent === "primary" ? "ring-primary" : "ring-secondary")
          : "bg-surface-container-lowest hover:bg-surface-container-low",
        className,
      )}
    >
      {children}
    </div>
  );
}
