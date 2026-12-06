import type { ReactNode } from "react";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";
import { IconBadge, type IconBadgeTone } from "./IconBadge";

interface IconTextRowProps {
  icon: string;
  title: ReactNode;
  description: ReactNode;
  /** Jika diisi, ikon dibungkus IconBadge; jika tidak, ikon polos berwarna `iconClassName`. */
  badgeTone?: IconBadgeTone;
  iconClassName?: string;
  className?: string;
}

/** Baris ikon + judul + deskripsi (daftar fitur, info lokasi, dsb.). */
export function IconTextRow({
  icon,
  title,
  description,
  badgeTone,
  iconClassName,
  className,
}: IconTextRowProps) {
  return (
    <div className={cn("flex items-start gap-3", className)}>
      {badgeTone ? (
        <IconBadge icon={icon} tone={badgeTone} size="sm" shape="circle" />
      ) : (
        <Icon name={icon} className={cn("mt-0.5 text-xl", iconClassName)} />
      )}
      <div>
        <h4 className="text-body-bold text-on-surface">{title}</h4>
        <p className={cn("text-body-md", badgeTone ? "text-outline" : "text-on-surface-variant")}>
          {description}
        </p>
      </div>
    </div>
  );
}
