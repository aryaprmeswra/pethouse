import { Button } from "@/components/ui/Button";
import { Icon } from "@/components/ui/Icon";
import { Modal } from "@/components/ui/Modal";
import { PaymentQrPanel } from "@/components/payment/PaymentQrPanel";

interface BookingSuccessModalProps {
  isOpen: boolean;
  onClose: () => void;
  bookingCode: string;
  petLabel: string;
  packageName: string;
  scheduleLabel: string;
  arrivalWindowLabel?: string;
  estimatedPrice?: number;
  depositAmount?: number;
  onPayDeposit?: () => void;
  isDepositPaid?: boolean;
  requiresDeposit?: boolean;
  /** Tampilkan panel QRIS dummy untuk pembayaran DP. */
  useQrPayment?: boolean;
}

export function BookingSuccessModal({
  isOpen,
  onClose,
  bookingCode,
  petLabel,
  packageName,
  scheduleLabel,
  arrivalWindowLabel,
  estimatedPrice = 0,
  depositAmount = estimatedPrice / 2,
  onPayDeposit,
  isDepositPaid = false,
  requiresDeposit = true,
  useQrPayment = false,
}: BookingSuccessModalProps) {
  const details = [
    { label: "Pasien:", value: petLabel },
    { label: "Paket:", value: packageName },
    { label: "Jadwal:", value: scheduleLabel },
  ];

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      ariaLabel="Reservasi berhasil"
      panelClassName="max-w-lg rounded-3xl p-space-xl text-center"
    >
      <div className="mx-auto mb-space-md flex h-16 w-16 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
        <Icon name="task_alt" className="text-3xl" />
      </div>
      <h3 className="mb-2 text-headline-lg text-on-surface">Reservasi Berhasil Diajukan!</h3>
      <p className="mb-space-lg text-body-md leading-relaxed text-on-surface-variant">
        Kode Booking: <strong className="font-mono text-body-lg text-primary">{bookingCode}</strong>.
        <br />
        Kami telah mengirimkan rincian kedatangan dan panduan persiapan pra-tindakan ke nomor WhatsApp
        terdaftar.
      </p>
      <div className="mb-space-lg space-y-1.5 rounded-xl bg-surface-container-low p-4 text-left text-body-md">
        {details.map((detail) => (
          <div key={detail.label} className="flex justify-between gap-3">
            <span>{detail.label}</span>
            <strong className="text-right text-on-surface">{detail.value}</strong>
          </div>
        ))}
        <div className="mt-3 border-t border-outline-variant/30 pt-3">
          <span className="block text-label-sm text-on-surface-variant">Estimasi waktu kunjungan</span>
          <strong className="text-secondary">{arrivalWindowLabel ?? `${scheduleLabel} hingga 2 jam setelahnya`}</strong>
        </div>
      </div>
      <div className="mb-space-lg rounded-xl bg-primary/10 p-4 text-left text-body-md">
        <p className="flex justify-between"><span>Estimasi biaya:</span><strong>Rp {estimatedPrice.toLocaleString("id-ID")}</strong></p>
        {requiresDeposit ? <>
          <p className="flex justify-between"><span>DP reservasi (50%):</span><strong>Rp {depositAmount.toLocaleString("id-ID")}</strong></p>
          <p className="flex justify-between text-label-md text-on-surface-variant"><span>Sisa setelah DP:</span><strong>Rp {Math.max(0, estimatedPrice - depositAmount).toLocaleString("id-ID")}</strong></p>
          <p className="mt-2 text-label-sm text-on-surface-variant">Keterlambatan masih ditoleransi sampai batas waktu di atas. Jika melewati batas tersebut, DP otomatis hangus. Pelunasan dilakukan offline di kasir setelah ditangani.</p>
        </> : <p className="mt-2 text-label-sm text-on-surface-variant">Reservasi terpilih dibayar sesuai arahan petugas. Pelunasan dilakukan offline di kasir setelah layanan selesai.</p>}
      </div>
      {requiresDeposit && !isDepositPaid && onPayDeposit ? (
        useQrPayment ? (
          <PaymentQrPanel
            amount={depositAmount}
            amountLabel="DP Reservasi (50%)"
            referenceCode={bookingCode}
            continueLabel="Konfirmasi Pembayaran DP"
            onContinue={onPayDeposit}
            className="p-space-md"
          />
        ) : (
          <Button size="lg" fullWidth onClick={onPayDeposit} icon="payments" className="shadow-sm">
            Bayar DP 50% & Terbitkan Kode On-the-Spot
          </Button>
        )
      ) : (
        <Button size="lg" fullWidth onClick={onClose} className="shadow-sm">
          {isDepositPaid ? "Selesai — Kode Siap Digunakan" : "Selesai & Kembali"}
        </Button>
      )}
    </Modal>
  );
}
