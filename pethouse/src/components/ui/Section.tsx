import type { ReactNode } from "react";
import { cn } from "@/utils/classNames";

export function Container({ className, children }: { className?: string; children: ReactNode }) {
  return <div className={cn("mx-auto max-w-7xl px-margin-mobile md:px-margin", className)}>{children}</div>;
}

type SectionTone = "surface" | "low" | "background";

const TONE_CLASSES: Record<SectionTone, string> = {
  surface: "bg-surface",
  low: "bg-surface-container-low",
  background: "bg-background",
};

interface SectionProps {
  tone?: SectionTone;
  id?: string;
  /** Padding vertikal. Default: py-space-xl. */
  spacing?: string;
  className?: string;
  containerClassName?: string;
  children: ReactNode;
}

/** Pembungkus section full-width dengan container terpusat. */
export function Section({
  tone = "surface",
  id,
  spacing = "py-space-xl",
  className,
  containerClassName,
  children,
}: SectionProps) {
  return (
    <section id={id} className={cn("w-full", TONE_CLASSES[tone], spacing, className)}>
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
