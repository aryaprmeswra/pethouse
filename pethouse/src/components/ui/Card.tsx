import type { ElementType, ReactNode } from "react";
import { cn } from "@/utils/classNames";

const RADIUS_CLASSES = { xl: "rounded-xl", "2xl": "rounded-2xl", "3xl": "rounded-3xl" } as const;
const PADDING_CLASSES = { none: "", sm: "p-space-sm", md: "p-space-md", lg: "p-space-lg" } as const;

interface CardProps {
  as?: ElementType;
  /** Anchor opsional, mis. untuk target scroll-into-view. */
  id?: string;
  radius?: keyof typeof RADIUS_CLASSES;
  padding?: keyof typeof PADDING_CLASSES;
  /** Aktifkan efek hover (shadow naik). */
  interactive?: boolean;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}

/** Permukaan putih dasar yang dipakai hampir semua kartu di aplikasi. */
export function Card({
  as: Component = "div",
  id,
  radius = "2xl",
  padding = "md",
  interactive = false,
  className,
  onClick,
  children,
}: CardProps) {
  return (
    <Component
      id={id}
      onClick={onClick}
      className={cn(
        "bg-surface-container-lowest shadow-sm",
        RADIUS_CLASSES[radius],
        PADDING_CLASSES[padding],
        interactive && "transition-all hover:shadow-md",
        className,
      )}
    >
      {children}
    </Component>
  );
}
