import { useState } from "react";
import type { FaqItem } from "@/types";
import { cn } from "@/utils/classNames";
import { Icon } from "./Icon";

interface AccordionProps {
  items: readonly FaqItem[];
}

export function Accordion({ items }: AccordionProps) {
  const [openIndexes, setOpenIndexes] = useState<ReadonlySet<number>>(new Set());

  const toggle = (index: number) => {
    setOpenIndexes((previous) => {
      const next = new Set(previous);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => {
        const isOpen = openIndexes.has(index);

        return (
          <div
            key={item.question}
            className="overflow-hidden rounded-2xl bg-surface-container-lowest shadow-sm transition-all"
          >
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggle(index)}
              className="flex w-full items-center justify-between gap-4 p-6 text-left focus:outline-none"
            >
              <span className="text-title-md font-bold text-on-surface">{item.question}</span>
              <Icon
                name="expand_more"
                className={cn(
                  "text-on-surface-variant transition-transform duration-200",
                  isOpen && "rotate-180",
                )}
              />
            </button>
            {isOpen && (
              <div className="px-6 pb-6 pt-1 text-body-md leading-relaxed text-on-surface-variant">
                {item.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
