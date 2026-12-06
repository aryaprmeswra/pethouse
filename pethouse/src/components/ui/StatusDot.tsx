import type { AccentTone } from "@/types";
import { cn } from "@/utils/classNames";

const TONE_CLASSES: Record<AccentTone | "error" | "onError", string> = {
  primary: "bg-primary",
  secondary: "bg-secondary",
  error: "bg-error",
  onError: "bg-on-error",
};

interface StatusDotProps {
  tone?: keyof typeof TONE_CLASSES;
  animation?: "ping" | "pulse";
  className?: string;
}

export function StatusDot({ tone = "secondary", animation, className }: StatusDotProps) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "h-2 w-2 shrink-0 rounded-full",
        TONE_CLASSES[tone],
        animation === "ping" && "animate-ping",
        animation === "pulse" && "animate-pulse",
        className,
      )}
    />
  );
}
