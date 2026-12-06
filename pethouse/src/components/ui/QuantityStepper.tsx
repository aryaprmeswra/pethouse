import { MAX_ITEM_QUANTITY } from "@/constants/commerce";
import { Icon } from "./Icon";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  label: string;
  min?: number;
  max?: number;
}

const STEP_BUTTON_CLASSES =
  "flex h-9 w-9 items-center justify-center rounded-full text-on-surface-variant transition-colors hover:bg-surface-container-high disabled:cursor-not-allowed disabled:opacity-40";

export function QuantityStepper({
  value,
  onChange,
  label,
  min = 1,
  max = MAX_ITEM_QUANTITY,
}: QuantityStepperProps) {
  return (
    <div role="group" aria-label={label} className="inline-flex items-center rounded-full bg-surface-container p-0.5">
      <button
        type="button"
        aria-label="Kurangi jumlah"
        disabled={value <= min}
        onClick={() => onChange(value - 1)}
        className={STEP_BUTTON_CLASSES}
      >
        <Icon name="remove" className="text-lg" />
      </button>
      <span aria-live="polite" className="min-w-10 text-center text-body-bold text-on-surface">
        {value}
      </span>
      <button
        type="button"
        aria-label="Tambah jumlah"
        disabled={value >= max}
        onClick={() => onChange(value + 1)}
        className={STEP_BUTTON_CLASSES}
      >
        <Icon name="add" className="text-lg" />
      </button>
    </div>
  );
}
