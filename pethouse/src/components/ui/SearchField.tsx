import type { InputHTMLAttributes } from "react";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

const SHAPE_CLASSES = {
  pill: "rounded-full border border-outline-variant bg-surface-container-lowest py-2 focus:border-primary focus:outline-none focus:ring-2 focus:ring-primary/20",
  soft: "rounded-xl bg-surface-container-low py-2.5 outline-none focus:bg-surface-container-lowest",
} as const;

interface SearchFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  shape?: keyof typeof SHAPE_CLASSES;
  wrapperClassName?: string;
}

export function SearchField({ shape = "soft", wrapperClassName, className, ...rest }: SearchFieldProps) {
  return (
    <div className={cn("relative", wrapperClassName)}>
      <Icon
        name="search"
        className="absolute left-3 top-1/2 -translate-y-1/2 text-lg text-outline"
      />
      <input
        type="text"
        className={cn(
          "w-full pl-10 pr-space-md text-body-md text-on-surface transition-all placeholder:text-outline",
          SHAPE_CLASSES[shape],
          className,
        )}
        {...rest}
      />
    </div>
  );
}
