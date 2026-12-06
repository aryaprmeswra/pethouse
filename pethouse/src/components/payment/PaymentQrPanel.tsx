import { useState } from "react";
import dummyQr from "@/assets/dummy_qr.png";
import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { formatRupiah } from "@/utils/format";
import { cn } from "@/utils/classNames";

interface PaymentQrPanelProps {
  /** Nominal yang harus dibayar (DP / total). */
  amount: number;
  /** Label nominal, mis. "DP Reservasi (50%)". */
  amountLabel?: string;
  /** Kode referensi yang ditampilkan di bawah QR (kode booking / pesanan). */
  referenceCode?: string;
  /** Teks tombol lanjut. */
  continueLabel?: string;
  /** Dipanggil saat pengguna menekan tombol lanjut (simulasi pembayaran berhasil). */
  onContinue: () => void;
  isProcessing?: boolean;
  className?: string;
}

/**
 * Panel pembayaran QRIS dummy untuk keperluan demo.
 * Tidak ada transaksi nyata — pengguna cukup menekan tombol untuk melanjutkan.
 * Layout dibuat ringkas agar muat di layar laptop dan tetap bisa di-scroll di layar kecil.
 */
export function PaymentQrPanel({
  amount,
  amountLabel = "Total Pembayaran",
  referenceCode,
  continueLabel = "Saya Sudah Bayar, Lanjutkan",
  onContinue,
  isProcessing = false,
  className,
}: PaymentQrPanelProps) {
  const [isConfirmed, setIsConfirmed] = useState(false);

  const handleContinue = () => {
    setIsConfirmed(true);
    onContinue();
  };

  return (
    <div
      className={cn(
        "mx-auto w-full max-w-sm rounded-2xl border border-outline-variant/40 bg-surface-container-lowest text-center shadow-sm",
        className,
      )}
    >
      <div className="flex items-center justify-center gap-2">
        <Icon name="qr_code_2" className="text-lg text-primary" />
        <span className="text-label-lg font-bold uppercase tracking-wider text-primary">QRIS</span>
        <span className="rounded-full bg-secondary-container px-space-sm py-0.5 text-label-sm font-semibold text-on-secondary-container">
          Demo
        </span>
      </div>

      <div className="mt-1 flex items-baseline justify-center gap-2">
        <span className="text-label-md text-on-surface-variant">{amountLabel}:</span>
        <span className="text-body-lg font-bold text-on-surface">{formatRupiah(amount)}</span>
      </div>

      <div className="mx-auto my-space-sm w-fit rounded-xl border border-outline-variant/50 bg-surface-container-lowest p-2 shadow-sm">
        <img
          src={dummyQr}
          alt="QR code pembayaran QRIS (dummy)"
          className="h-32 w-32 rounded-lg object-contain sm:h-36 sm:w-36"
        />
      </div>

      {referenceCode && (
        <div className="mb-space-sm flex items-center justify-center gap-2 rounded-lg bg-surface-container-low px-3 py-1.5">
          <span className="text-label-sm text-on-surface-variant">Kode Referensi</span>
          <span className="font-mono text-body-bold text-primary">{referenceCode}</span>
        </div>
      )}

      <p className="mb-space-sm text-label-sm leading-snug text-on-surface-variant">
        Pindai QR dengan e-wallet / m-banking.{" "}
        <span className="font-semibold text-on-surface">
          Mode demo: tidak perlu scan, cukup tekan tombol di bawah.
        </span>
      </p>

      <Button
        type="button"
        size="md"
        fullWidth
        icon={isConfirmed ? "check_circle" : "payments"}
        onClick={handleContinue}
        disabled={isProcessing || isConfirmed}
        className="shadow-sm"
      >
        {isProcessing ? "Memproses..." : isConfirmed ? "Pembayaran Terkonfirmasi" : continueLabel}
      </Button>

      <p className="mt-1.5 flex items-center justify-center gap-1 text-label-sm text-outline">
        <Icon name="verified_user" className="text-sm" /> Pembayaran diproses aman (simulasi)
      </p>
    </div>
  );
}
