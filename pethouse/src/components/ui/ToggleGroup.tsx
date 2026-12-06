import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

export interface ToggleOption<T extends string> {
  value: T;
  label: string;
  icon?: string;
}

/**
 * pill      : filter pil berlatar container (tab spesies)
 * pillPlain : filter pil berlatar putih (filter ras)
 * segmented : tab besar dalam wadah (pilihan layanan klinik)
 */
type ToggleVariant = "pill" | "pillPlain" | "segmented";

const ITEM_CLASSES: Record<ToggleVariant, { base: string; active: string; inactive: string }> = {
  pill: {
    base: "flex items-center gap-2 rounded-full px-space-md py-2 text-body-bold transition-all",
    active: "bg-primary text-on-primary shadow-sm",
    inactive: "bg-surface-container text-on-surface-variant hover:bg-surface-container-high",
  },
  pillPlain: {
    base: "whitespace-nowrap rounded-full px-4 py-2 text-label-md transition-colors",
    active: "bg-primary text-on-primary shadow-sm",
    inactive: "bg-surface-container-lowest text-on-surface-variant hover:text-on-surface",
  },
  segmented: {
    base: "flex min-w-[200px] flex-1 items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-headline-sm transition-all duration-200",
    active: "bg-surface-container-lowest text-primary shadow-sm",
    inactive: "text-on-surface-variant hover:text-on-surface",
  },
};

interface ToggleGroupProps<T extends string> {
  options: readonly ToggleOption<T>[];
  value: T;
  onChange: (value: T) => void;
  variant?: ToggleVariant;
  ariaLabel: string;
  className?: string;
}

export function ToggleGroup<T extends string>({
  options,
  value,
  onChange,
  variant = "pill",
  ariaLabel,
  className,
}: ToggleGroupProps<T>) {
  const styles = ITEM_CLASSES[variant];

  return (
    <div role="group" aria-label={ariaLabel} className={className}>
      {options.map((option) => (
        <button
          key={option.value}
          type="button"
          aria-pressed={option.value === value}
          onClick={() => onChange(option.value)}
          className={cn(styles.base, option.value === value ? styles.active : styles.inactive)}
        >
          {option.icon && (
            <Icon name={option.icon} className={variant === "segmented" ? "text-2xl" : "text-sm"} />
          )}
          {option.label}
        </button>
      ))}
    </div>
  );
}
