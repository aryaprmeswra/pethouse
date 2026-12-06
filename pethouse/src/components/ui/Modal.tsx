import { useEffect, type ReactNode } from "react";
import { cn } from "@/utils/classNames";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  /** Label aksesibilitas dialog. */
  ariaLabel: string;
  panelClassName?: string;
  children: ReactNode;
}

export function Modal({ isOpen, onClose, ariaLabel, panelClassName, children }: ModalProps) {
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto overscroll-contain bg-inverse-surface/60 p-4 backdrop-blur-sm sm:items-center"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label={ariaLabel}
        className={cn(
          "my-auto max-h-[calc(100dvh-2rem)] w-full overflow-y-auto bg-surface-container-lowest shadow-2xl",
          panelClassName,
        )}
      >
        {children}
      </div>
    </div>
  );
}
