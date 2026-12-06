import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

interface ToastProps {
  message: string;
  isVisible: boolean;
}

export function Toast({ message, isVisible }: ToastProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={cn(
        "fixed bottom-8 right-8 z-50 flex items-center gap-space-sm rounded-full bg-secondary px-space-md py-space-sm text-on-secondary shadow-xl transition-all duration-300 ease-out",
        isVisible
          ? "translate-y-0 opacity-100"
          : "pointer-events-none translate-y-20 opacity-0",
      )}
    >
      <Icon name="check_circle" className="text-title-md" />
      <span className="text-body-bold">{message}</span>
    </div>
  );
}
