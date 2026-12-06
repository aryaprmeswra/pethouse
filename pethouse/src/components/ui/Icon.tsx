import { cn } from "@/utils/classNames";

interface IconProps {
  /** Nama ikon Material Symbols Outlined, mis. "check_circle". */
  name: string;
  filled?: boolean;
  className?: string;
}

export function Icon({ name, filled = false, className }: IconProps) {
  return (
    <span
      aria-hidden="true"
      className={cn("material-symbols-outlined", className)}
      style={filled ? { fontVariationSettings: "'FILL' 1" } : undefined}
    >
      {name}
    </span>
  );
}
