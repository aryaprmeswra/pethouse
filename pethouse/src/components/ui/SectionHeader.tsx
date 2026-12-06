import type { ReactNode } from "react";
import type { AccentTone } from "@/types";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

const EYEBROW_TONE: Record<AccentTone, string> = {
  primary: "text-primary",
  secondary: "text-secondary",
};

interface SectionHeaderProps {
  eyebrow: string;
  eyebrowIcon?: string;
  eyebrowTone?: AccentTone;
  title: string;
  /** Teks pendukung. Pada `align="split"` tampil di sisi kanan, pada `center` di bawah judul. */
  description?: string;
  /** Konten kanan khusus (mis. link / countdown). Menggantikan `description` pada `split`. */
  aside?: ReactNode;
  align?: "split" | "center";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  eyebrowIcon,
  eyebrowTone = "primary",
  title,
  description,
  aside,
  align = "split",
  className,
}: SectionHeaderProps) {
  const eyebrowElement = (
    <span
      className={cn(
        "mb-1 flex items-center gap-1.5 text-label-sm font-bold uppercase tracking-wider",
        EYEBROW_TONE[eyebrowTone],
        align === "center" && "justify-center",
      )}
    >
      {eyebrowIcon && <Icon name={eyebrowIcon} className="text-sm" />}
      {eyebrow}
    </span>
  );

  if (align === "center") {
    return (
      <div className={cn("mx-auto mb-space-xl max-w-2xl text-center", className)}>
        {eyebrowElement}
        <h2 className="mb-2 text-headline-lg-mobile text-on-surface md:text-headline-lg">{title}</h2>
        {description && <p className="text-body-md text-on-surface-variant">{description}</p>}
      </div>
    );
  }

  return (
    <div
      className={cn(
        "mb-space-lg flex flex-col justify-between gap-3 md:flex-row md:items-end",
        className,
      )}
    >
      <div>
        {eyebrowElement}
        <h2 className="text-headline-lg-mobile text-on-surface md:text-headline-lg">{title}</h2>
      </div>
      {aside ??
        (description && (
          <p className="max-w-md text-body-md text-on-surface-variant">{description}</p>
        ))}
    </div>
  );
}
