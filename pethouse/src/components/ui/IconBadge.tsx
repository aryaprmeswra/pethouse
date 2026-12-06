import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

export type IconBadgeTone =
  | "primaryFixed"
  | "secondaryFixed"
  | "secondaryContainer"
  | "primarySoft"
  | "secondarySoft"
  | "tertiarySoft"
  | "errorContainer"
  | "secondarySolid";

const TONE_CLASSES: Record<IconBadgeTone, string> = {
  primaryFixed: "bg-primary-fixed text-primary",
  secondaryFixed: "bg-secondary-fixed text-secondary",
  secondaryContainer: "bg-secondary-container text-on-secondary-container",
  primarySoft: "bg-primary/10 text-primary",
  secondarySoft: "bg-secondary/10 text-secondary",
  tertiarySoft: "bg-tertiary/10 text-tertiary",
  errorContainer: "bg-error-container text-error",
  secondarySolid: "bg-secondary text-on-secondary",
};

const SIZE_CLASSES = {
  sm: { box: "h-8 w-8", icon: "text-lg" },
  md: { box: "h-10 w-10", icon: "text-xl" },
  lg: { box: "h-12 w-12", icon: "text-2xl" },
} as const;

interface IconBadgeProps {
  icon: string;
  tone: IconBadgeTone;
  size?: keyof typeof SIZE_CLASSES;
  shape?: "circle" | "square";
  className?: string;
}

/** Kotak/lingkaran berwarna berisi satu ikon. */
export function IconBadge({ icon, tone, size = "lg", shape = "square", className }: IconBadgeProps) {
  const { box, icon: iconSize } = SIZE_CLASSES[size];

  return (
    <div
      className={cn(
        "flex shrink-0 items-center justify-center",
        box,
        shape === "circle" ? "rounded-full" : "rounded-xl",
        TONE_CLASSES[tone],
        className,
      )}
    >
      <Icon name={icon} className={iconSize} />
    </div>
  );
}
