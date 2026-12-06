import type {
  InputHTMLAttributes,
  ReactNode,
  SelectHTMLAttributes,
  TextareaHTMLAttributes,
} from "react";
import type { SelectOption } from "@/types";
import { cn } from "@/utils/classNames";

/**
 * soft     : kolom di atas panel abu-abu (reservasi beranda)
 * outlined : formulir panjang berbingkai (pendaftaran breeding)
 * muted    : field di dalam modal / catatan ringkas
 */
export type FieldVariant = "soft" | "outlined" | "muted";

const CONTROL_CLASSES: Record<FieldVariant, string> = {
  soft: "w-full rounded-xl border-0 bg-surface-container-lowest px-4 py-2.5 text-on-surface shadow-sm placeholder:text-outline focus:ring-2 focus:ring-primary",
  outlined:
    "w-full rounded-xl border border-outline-variant bg-surface-container-lowest px-4 py-3 text-on-surface transition-all placeholder:text-outline focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
  muted:
    "w-full rounded-lg bg-surface-container p-2.5 text-body-md text-on-surface placeholder:text-outline focus:outline-none focus:ring-2 focus:ring-primary/40",
};

const LABEL_CLASSES: Record<FieldVariant, string> = {
  soft: "mb-1 block text-body-bold text-on-surface",
  outlined: "mb-1.5 block text-label-md font-semibold text-on-surface-variant",
  muted: "mb-1 block text-label-md text-on-surface-variant",
};

interface FieldProps {
  variant?: FieldVariant;
}

interface FormFieldProps extends FieldProps {
  label: string;
  htmlFor?: string;
  className?: string;
  children: ReactNode;
}

export function FormField({ label, variant = "soft", htmlFor, className, children }: FormFieldProps) {
  return (
    <div className={className}>
      <label htmlFor={htmlFor} className={LABEL_CLASSES[variant]}>
        {label}
      </label>
      {children}
    </div>
  );
}

export function TextInput({
  variant = "soft",
  className,
  ...rest
}: FieldProps & InputHTMLAttributes<HTMLInputElement>) {
  return <input className={cn(CONTROL_CLASSES[variant], className)} {...rest} />;
}

export function TextArea({
  variant = "soft",
  className,
  ...rest
}: FieldProps & TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea className={cn(CONTROL_CLASSES[variant], className)} {...rest} />;
}

interface SelectInputProps extends FieldProps, SelectHTMLAttributes<HTMLSelectElement> {
  options: readonly SelectOption[];
}

export function SelectInput({ variant = "soft", options, className, ...rest }: SelectInputProps) {
  return (
    <select className={cn(CONTROL_CLASSES[variant], className)} {...rest}>
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
}
