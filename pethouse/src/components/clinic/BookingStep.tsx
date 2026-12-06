import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";

interface BookingStepProps {
  /** Anchor untuk BookingStepTracker — klik pill akan scroll & menyorot kartu ini. */
  id?: string;
  step: number;
  title: string;
  subtitle: string;
  /** Elemen kanan header (pill penanda). */
  trailing?: ReactNode;
  children: ReactNode;
}

/** Kartu bernomor untuk tiap langkah form reservasi. */
export function BookingStep({ id, step, title, subtitle, trailing, children }: BookingStepProps) {
  return (
    <Card id={id} padding="lg" className="scroll-mt-32 transition-shadow duration-300">
      <div className="mb-space-md flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-headline-sm text-on-primary">
            {step}
          </span>
          <div>
            <h2 className="text-headline-sm text-on-surface">{title}</h2>
            <p className="text-body-md text-on-surface-variant">{subtitle}</p>
          </div>
        </div>
        {trailing}
      </div>
      {children}
    </Card>
  );
}
