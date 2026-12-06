import { Icon } from "@/components/ui/Icon";
import { cn } from "@/utils/classNames";

export type StepStatus = "pending" | "auto" | "done";

export interface TrackerStep {
  readonly id: string;
  readonly label: string;
  readonly status: StepStatus;
}

const STATUS_STYLE: Record<StepStatus, { icon: string; classes: string }> = {
  pending: { icon: "radio_button_unchecked", classes: "bg-surface-container text-on-surface-variant" },
  auto: { icon: "bolt", classes: "bg-secondary/10 text-secondary" },
  done: { icon: "check_circle", classes: "bg-primary text-on-primary" },
};

function scrollToStep(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.add("ring-2", "ring-primary");
  window.setTimeout(() => target.classList.remove("ring-2", "ring-primary"), 1200);
}

/**
 * Pita status yang menempel (sticky) selagi pengguna menggulir halaman reservasi. Tujuannya
 * supaya langkah yang belum tuntas TIDAK PERNAH hilang dari pandangan — persis masalah yang
 * ditemukan: pengguna mengira sudah selesai hanya karena kartu berikutnya "jauh di bawah".
 * Status "auto" menandai nilai yang masih bawaan sistem, belum sengaja dikonfirmasi pengguna.
 */
export function BookingStepTracker({ steps }: { steps: readonly TrackerStep[] }) {
  return (
    <div className="sticky top-20 z-30 -mx-margin mb-space-lg overflow-x-auto bg-surface-container-low/95 px-margin py-2.5 shadow-sm backdrop-blur">
      <ol className="mx-auto flex max-w-7xl items-center gap-2">
        {steps.map((step, index) => {
          const style = STATUS_STYLE[step.status];
          return (
            <li key={step.id} className="flex shrink-0 items-center gap-2">
              {index > 0 && <span className="h-px w-4 shrink-0 bg-outline-variant sm:w-6" aria-hidden="true" />}
              <button
                type="button"
                onClick={() => scrollToStep(step.id)}
                className={cn(
                  "flex items-center gap-1.5 whitespace-nowrap rounded-full px-3 py-1.5 text-label-sm font-bold transition-colors",
                  style.classes,
                )}
              >
                <Icon name={style.icon} className="text-sm" filled={step.status === "done"} />
                {step.label}
                {step.status === "auto" && <span className="font-normal opacity-80">(otomatis)</span>}
              </button>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
