import type { IconTextItem } from "@/types";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

interface FeatureTileProps extends IconTextItem {
  className?: string;
}

/** Tile kecil: ikon di kiri, judul + keterangan singkat di kanan. */
export function FeatureTile({ icon, title, description, className }: FeatureTileProps) {
  return (
    <div className={cn("flex items-center gap-3 rounded-xl bg-surface-container-lowest p-3", className)}>
      <Icon name={icon} className="text-2xl text-secondary" />
      <div>
        <strong className="block text-body-bold text-on-surface">{title}</strong>
        <span className="text-label-sm text-on-surface-variant">{description}</span>
      </div>
    </div>
  );
}
