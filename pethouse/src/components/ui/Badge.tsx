import type { ReactNode } from "react";
import type { BadgeTone } from "@/types";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

const TONE_CLASSES: Record<BadgeTone, string> = {
  primary: "bg-primary text-on-primary",
  primaryFixed: "bg-primary-fixed text-on-primary-fixed-variant",
  secondary: "bg-secondary text-on-secondary",
  secondaryContainer: "bg-secondary-container text-on-secondary-container",
  error: "bg-error text-on-error",
  neutral: "bg-surface-container text-on-surface-variant",
  surface: "bg-surface-container-lowest shadow-sm",
};

interface BadgeProps {
  tone?: BadgeTone;
  icon?: string;
  className?: string;
  children: ReactNode;
}

/** Label berbentuk pil untuk status, promo, dan kategori. */
export function Badge({ tone = "secondaryContainer", icon, className, children }: BadgeProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-label-sm font-bold",
        TONE_CLASSES[tone],
        className,
      )}
    >
      {icon && <Icon name={icon} className="text-xs" />}
      {children}
    </span>
  );
}
