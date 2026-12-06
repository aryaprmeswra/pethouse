import { Icon } from "@/components/ui/Icon";
import { SelectableCard } from "@/components/ui/SelectableCard";
import type { ServicePackage } from "@/types";
import { formatPackagePrice } from "@/utils/format";

interface PackageSelectorProps {
  packages: readonly ServicePackage[];
  selectedId: string;
  onSelect: (packageId: string) => void;
}

export function PackageSelector({ packages, selectedId, onSelect }: PackageSelectorProps) {
  return (
    <div className="grid grid-cols-1 gap-space-md md:grid-cols-2">
      {packages.map((item) => (
        <SelectableCard key={item.id} selected={item.id === selectedId} onSelect={() => onSelect(item.id)}>
          <div className="mb-2 flex items-start justify-between">
            <div>
              <h3 className="text-headline-sm text-on-surface">{item.name}</h3>
              <span className="mt-0.5 inline-flex items-center gap-1 text-label-sm text-outline">
                <Icon name="schedule" className="text-xs" /> {item.duration}
              </span>
            </div>
            <span className="text-headline-sm font-bold text-primary">{formatPackagePrice(item)}</span>
          </div>
          <p className="mb-3 text-body-md leading-snug text-on-surface-variant">{item.description}</p>
          <ul className="space-y-1 border-t border-outline-variant/30 pt-2">
            {item.features.map((feature) => (
              <li key={feature} className="flex items-center gap-1.5 text-label-sm text-on-surface-variant">
                <Icon name="check" className="text-xs text-secondary" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </SelectableCard>
      ))}
    </div>
  );
}
