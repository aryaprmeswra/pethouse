import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";

interface BookingActionBarProps {
  priceLabel: string;
  depositLabel?: string;
  ctaLabel: string;
  isReady: boolean;
  onSubmit: () => void;
  onBlockedAttempt: () => void;
}

/**
 * Bar aksi yang menempel di dasar layar (bukan hanya di kartu ringkasan sisi kanan) sehingga
 * CTA utama selalu berada dalam jangkauan ibu jari, kapan pun, di layar berapa pun — termasuk
 * saat pengguna baru menggulir sampai Langkah 2 dan belum sempat melihat kartu ringkasan.
 */
export function BookingActionBar({ priceLabel, depositLabel, ctaLabel, isReady, onSubmit, onBlockedAttempt }: BookingActionBarProps) {
  return (
    <div
      className="fixed inset-x-0 bottom-0 z-40 border-t border-outline-variant/40 bg-surface-container-lowest px-margin py-3 shadow-[0_-6px_20px_rgba(0,0,0,0.08)]"
      style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-space-md">
        <div className="min-w-0">
          <span className="block text-label-sm text-on-surface-variant">Estimasi Biaya</span>
          <span className="block truncate text-headline-sm font-extrabold text-primary">{priceLabel}</span>
          {depositLabel && <span className="block text-label-sm font-semibold text-secondary">DP Konsultasi Cepat 50%: {depositLabel}</span>}
        </div>

        {isReady ? (
          <Button size="lg" icon="check_circle" className="shadow-md" onClick={onSubmit}>
            {ctaLabel}
          </Button>
        ) : (
          <Button
            size="lg"
            variant="outlineLight"
            icon="arrow_upward"
            className="shadow-sm"
            onClick={onBlockedAttempt}
          >
            Pilih Pasien Dulu
          </Button>
        )}
      </div>
      {!isReady && (
        <p className="mx-auto mt-1.5 flex max-w-7xl items-center gap-1 text-label-sm text-secondary">
          <Icon name="info" className="text-sm" /> Satu langkah lagi: tentukan anabul yang perlu ditangani.
        </p>
      )}
    </div>
  );
}
