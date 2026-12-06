import type { AccentTone } from "@/types";
import { cn } from "@/utils/classNames";

interface StatCardProps {
  value: string;
  label: string;
  caption?: string;
  tone?: AccentTone;
  /** `lg`: angka besar rata tengah (beranda). `sm`: ringkas rata kiri (hero breeding). */
  size?: "lg" | "sm";
}

export function StatCard({ value, label, caption, tone = "primary", size = "lg" }: StatCardProps) {
  const toneClass = tone === "primary" ? "text-primary" : "text-secondary";

  if (size === "sm") {
    return (
      <div className="flex flex-col rounded-xl bg-surface-container-lowest p-4 shadow-sm">
        <span className={cn("text-headline-md font-bold", toneClass)}>{value}</span>
        <span className="text-label-md text-on-surface-variant">{label}</span>
      </div>
    );
  }

  return (
    <div className="rounded-2xl bg-surface-container-lowest p-space-md text-center shadow-sm">
      <p className={cn("mb-1 text-headline-lg-mobile sm:text-display-lg", toneClass)}>{value}</p>
      <p className="text-body-bold text-on-surface">{label}</p>
      {caption && <p className="text-label-sm text-outline">{caption}</p>}
    </div>
  );
}
