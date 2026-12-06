import type { FormEvent } from "react";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { FormField, SelectInput, TextArea, TextInput } from "@/components/ui/FormControls";
import { Icon } from "@/components/ui/Icon";
import { IconTextRow } from "@/components/ui/IconTextRow";
import { PaymentQrPanel } from "@/components/payment/PaymentQrPanel";
import { Section } from "@/components/ui/Section";
import { BRANCH_OPTIONS } from "@/constants/site";
import { useToast } from "@/context/ToastContext";
import { RESERVATION_BENEFITS, RESERVATION_SERVICE_OPTIONS, RESERVATION_SPECIES_OPTIONS } from "@/data/home";
import { useFormFields } from "@/hooks/useFormFields";
import { createQuickReservation, payReservationDeposit } from "@/services/reservationService";

const SERVICE_CATEGORY_MAP: Record<string, "klinik" | "grooming" | "boarding"> = {
  "Konsultasi Dokter Medis": "klinik",
  "Vaksinasi & Microchip": "klinik",
  "Grooming & Spa Ozon": "grooming",
  "Check-in Pet Hotel": "boarding",
  "Konsultasi Breeding": "klinik",
};

const INITIAL_VALUES = {
  ownerName: "", whatsapp: "", petName: "", species: RESERVATION_SPECIES_OPTIONS[0].value,
  service: RESERVATION_SERVICE_OPTIONS[0].value, branch: BRANCH_OPTIONS[0].value, visitDate: "", notes: "",
};

export function ReservationSection() {
  const { showToast } = useToast();
  const { bind, reset } = useFormFields(INITIAL_VALUES);
  const [estimate, setEstimate] = useState<number | null>(null);
  const [depositPaid, setDepositPaid] = useState(false);
  const [bookingCode, setBookingCode] = useState("");
  const [reservationId, setReservationId] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setIsSubmitting(true);
    const data = new FormData(event.currentTarget);
    try {
      const response = await createQuickReservation({
        ownerName: String(data.get("ownerName") ?? ""), whatsapp: String(data.get("whatsapp") ?? ""),
        petName: String(data.get("petName") ?? ""), species: String(data.get("species") ?? ""),
        service: SERVICE_CATEGORY_MAP[String(data.get("service") ?? "")] ?? "klinik",
        branch: String(data.get("branch") ?? ""), visitDate: String(data.get("visitDate") ?? ""),
        notes: String(data.get("notes") ?? ""),
      });
      setEstimate(response.reservation.estimatedMin);
      setBookingCode(response.reservation.reservationCode);
      setReservationId(response.reservation.id);
      showToast("Reservasi tersimpan. Silakan lanjutkan pembayaran DP 50%.");
    } catch (error: any) { showToast(error?.message ?? "Reservasi gagal disimpan. Pastikan backend aktif."); }
    finally { setIsSubmitting(false); }
  };

  const handleDeposit = async () => {
    try {
      const payment = await payReservationDeposit(reservationId);
      // Mode demo: paymentUrl eksternal diabaikan agar pengguna tetap di halaman ini
      // dan cukup menekan tombol konfirmasi pada panel QR untuk melanjutkan.
      void payment;
      setDepositPaid(true);
      showToast("DP 50% berhasil dicatat. Kode reservasi siap digunakan di klinik.");
      reset();
    } catch (error: any) { showToast(error?.message ?? "Pembayaran DP gagal diproses."); }
  };

  return (
    <Section tone="low" id="booking-section">
      <Card radius="3xl" padding="lg" className="shadow-md lg:p-space-xl">
        <div className="grid grid-cols-1 gap-space-xl lg:grid-cols-12">
          <div className="flex flex-col justify-between lg:col-span-5">
            <div>
              <span className="mb-1 block text-label-sm font-bold uppercase tracking-wider text-primary">Reservasi Cepat & Praktis</span>
              <h2 className="mb-space-md text-headline-lg text-on-surface">Jadwalkan Kunjungan Anabul Tanpa Antre Lama</h2>
              <p className="mb-space-lg text-body-lg leading-relaxed text-on-surface-variant">Pilih layanan, waktu yang Anda kehendaki, dan cabang terdekat.</p>
              <div className="space-y-space-md">{RESERVATION_BENEFITS.map((benefit) => <IconTextRow key={benefit.title} {...benefit} />)}</div>
            </div>
            <div className="mt-space-lg flex items-center gap-3 rounded-2xl bg-surface-container-low p-space-md"><Icon name="location_on" className="text-2xl text-secondary" /><div><p className="text-body-bold text-on-surface">Pilih Cabang Operasional:</p><p className="text-label-sm text-outline">Kelapa Gading, Kebayoran, BSD, Puri, & Bandung Dago</p></div></div>
          </div>
          <div className="rounded-2xl bg-surface p-space-md lg:col-span-7 lg:p-space-lg">
            <form className="space-y-space-md" onSubmit={handleSubmit}>
              <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2"><FormField label="Nama Pemilik" htmlFor="owner-name"><TextInput id="owner-name" required placeholder="Contoh: Budi Santoso" {...bind("ownerName")} /></FormField><FormField label="Nomor WhatsApp Aktif" htmlFor="owner-whatsapp"><TextInput id="owner-whatsapp" type="tel" required placeholder="0812-xxxx-xxxx" {...bind("whatsapp")} /></FormField></div>
              <div className="grid grid-cols-1 gap-space-md sm:grid-cols-3"><FormField label="Nama Anabul" htmlFor="pet-name"><TextInput id="pet-name" required placeholder="Contoh: Milo" {...bind("petName")} /></FormField><FormField label="Jenis Hewan" htmlFor="pet-species"><SelectInput id="pet-species" options={RESERVATION_SPECIES_OPTIONS} {...bind("species")} /></FormField><FormField label="Layanan Utama" htmlFor="main-service"><SelectInput id="main-service" options={RESERVATION_SERVICE_OPTIONS} {...bind("service")} /></FormField></div>
              <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2"><FormField label="Pilih Cabang" htmlFor="branch"><SelectInput id="branch" options={BRANCH_OPTIONS} {...bind("branch")} /></FormField><FormField label="Rencana Tanggal Kunjungan" htmlFor="visit-date"><TextInput id="visit-date" type="date" required {...bind("visitDate")} /></FormField></div>
              <FormField label="Keluhan / Catatan Khusus (Opsional)" htmlFor="notes"><TextArea id="notes" rows={2} placeholder="Contoh: Sudah 2 hari lemas..." {...bind("notes")} /></FormField>
              <Button type="submit" fullWidth icon="check_circle" disabled={isSubmitting}>{isSubmitting ? "Menyimpan..." : "Lihat Estimasi & Reservasi"}</Button>
            </form>
            {estimate !== null && <div className="mt-4 space-y-3 rounded-xl bg-secondary-container p-4 text-on-secondary-container"><p className="text-body-bold">Estimasi biaya: Rp {estimate.toLocaleString("id-ID")} – Rp {(estimate * 1.5).toLocaleString("id-ID")}</p><p className="text-label-md">DP 50%: Rp {(estimate / 2).toLocaleString("id-ID")}. Toleransi kedatangan 2 jam; DP hangus setelah batas tersebut.</p>{!depositPaid ? <PaymentQrPanel amount={estimate / 2} amountLabel="DP Reservasi (50%)" referenceCode={bookingCode} continueLabel="Konfirmasi Pembayaran DP" onContinue={handleDeposit} className="p-4" /> : <div className="rounded-lg bg-surface-container-lowest p-3"><p className="text-label-md">Kode reservasi on-the-spot</p><p className="font-mono text-headline-sm font-bold">{bookingCode}</p><p className="mt-2 text-label-md">Pelunasan dilakukan offline di kasir setelah layanan selesai.</p></div>}</div>}
          </div>
        </div>
      </Card>
    </Section>
  );
}
