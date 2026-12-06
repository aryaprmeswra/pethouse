import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { AddPetModal } from "@/components/clinic/AddPetModal";
import { AutoScheduleSummary } from "@/components/clinic/AutoScheduleSummary";
import { BookingActionBar } from "@/components/clinic/BookingActionBar";
import { BookingStep } from "@/components/clinic/BookingStep";
import { BookingStepTracker, type TrackerStep } from "@/components/clinic/BookingStepTracker";
import { BookingSuccessModal } from "@/components/clinic/BookingSuccessModal";
import { BookingSummary } from "@/components/clinic/BookingSummary";
import { ConsultationModeFork } from "@/components/clinic/ConsultationModeFork";
import { PackageSelector } from "@/components/clinic/PackageSelector";
import { PetSelector } from "@/components/clinic/PetSelector";
import { ScheduleSelector } from "@/components/clinic/ScheduleSelector";
import { Badge } from "@/components/ui/Badge";
import { FeatureTile } from "@/components/ui/FeatureTile";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { Section } from "@/components/ui/Section";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
import { useToast } from "@/context/ToastContext";
import { HYGIENE_FEATURES } from "@/data/clinic";
import { useClinicBooking } from "@/hooks/useClinicBooking";
import { useDisclosure } from "@/hooks/useDisclosure";
import type { ServiceType } from "@/types";
import { formatPackagePrice } from "@/utils/format";
import { createClinicBooking, fetchClinicSlots, payClinicDeposit } from "@/services/clinicService";

const FALLBACK_TAB_OPTIONS: { value: ServiceType; label: string; icon: string }[] = [
  { value: "klinik", label: "Klinik & Vaksinasi", icon: "stethoscope" },
  { value: "grooming", label: "Grooming & Spa Salon", icon: "content_cut" },
  { value: "boarding", label: "Pet Hotel & Boarding", icon: "holiday_village" },
];

function parseServiceType(value: string | null): ServiceType | undefined {
  const options = FALLBACK_TAB_OPTIONS;
  return options.find((opt) => opt.value === value)?.value;
}

function scrollToPetStep() {
  document.getElementById("step-pasien")?.scrollIntoView({ behavior: "smooth", block: "center" });
}

export function ClinicPage() {
  const [searchParams] = useSearchParams();
  const booking = useClinicBooking(parseServiceType(searchParams.get("layanan")) ?? "klinik");
  const successModal = useDisclosure();
  const addPetModal = useDisclosure();
  const { showToast } = useToast();
  const [bookingCode, setBookingCode] = useState("");
  const [bookingId, setBookingId] = useState("");
  const [isDepositPaid, setIsDepositPaid] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isScheduleExpanded, setIsScheduleExpanded] = useState(false);
  const [boardingCheckoutDate, setBoardingCheckoutDate] = useState(booking.dateOptions[1]?.id ?? "");

  const { selection, category, summary, isPetConfirmed, isReadyToSubmit, isLoading, categories } = booking;

  useEffect(() => {
    const firstLaterDate = booking.dateOptions.find((date) => date.id > selection.dateId);
    if (firstLaterDate && (!boardingCheckoutDate || boardingCheckoutDate <= selection.dateId)) {
      setBoardingCheckoutDate(firstLaterDate.id);
    }
  }, [booking.dateOptions, selection.dateId, boardingCheckoutDate]);


  const isKlinik = selection.serviceType === "klinik";
  const isFastMode = selection.mode === "fast";
  const showScheduleDetail = selection.mode !== null && (!isFastMode || isScheduleExpanded);

  // Generate tab options from loaded categories
  const serviceTabOptions = Object.values(categories).map((cat) => ({
    value: cat.type,
    label: cat.tabLabel,
    icon: cat.tabIcon,
  })).filter((opt) => opt.label); // Filter out empty categories

  const handleBlockedAttempt = () => {
    showToast("Pilih dulu anabul yang perlu ditangani, ya — baru bisa lanjut.");
    scrollToPetStep();
  };

  const handleSubmit = async () => {
    if (!isReadyToSubmit) {
      handleBlockedAttempt();
      return;
    }
    if (isSubmitting) return;
    setIsSubmitting(true);
    try {
      // Fetch the slot id for the selected date/time
      const slotsRes = await fetchClinicSlots(
        selection.serviceType,
        selection.dateId,
        selection.specialistId || undefined,
        selection.petId || undefined,
      );
      const matchingSlot = slotsRes.slots.find(
        (s) => s.slotTime === selection.time && s.remaining > 0,
      );
      if (!matchingSlot) {
        showToast("Maaf, slot waktu yang dipilih tidak lagi tersedia. Silakan pilih slot lain.");
        setIsSubmitting(false);
        return;
      }

      const response = await createClinicBooking({
        petId: selection.petId!,
        serviceCategoryId: selection.serviceType,
        servicePackageId: selection.packageId,
        doctorId: selection.specialistId || undefined,
        slotId: matchingSlot.id,
        mode: (selection.mode as "fast" | "scheduled") ?? "scheduled",
        isPackageAuto: selection.isPackageAuto,
        isScheduleAuto: selection.isScheduleAuto,
        notes: selection.notes,
      });

      setBookingCode(response.booking.bookingCode);
      setBookingId(response.booking.id);
      setIsDepositPaid(false);
      successModal.open();

      showToast("Reservasi berhasil dibuat. Cek WhatsApp Anda untuk konfirmasi.");
    } catch (error: any) {
      const message = error?.message ?? "Gagal membuat reservasi. Coba lagi sebentar.";
      showToast(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleChangeServiceTab = (type: ServiceType) => {
    booking.selectService(type);
    setIsScheduleExpanded(false);
    requestAnimationFrame(() => document.getElementById("step-layanan")?.scrollIntoView({ behavior: "smooth", block: "center" }));
  };

  const handleStartFast = async () => {
    setIsScheduleExpanded(false);
    await booking.startFastConsultation();
    document.getElementById("step-jadwal")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  const trackerSteps: readonly TrackerStep[] = [
    { id: "step-pasien", label: "1. Pasien", status: isPetConfirmed ? "done" : "pending" },
    {
      id: "step-layanan",
      label: "2. Layanan",
      status: selection.mode === null ? "pending" : selection.isPackageAuto ? "auto" : "done",
    },
    {
      id: "step-jadwal",
      label: "3. Jadwal & Dokter",
      status: selection.mode === null ? "pending" : selection.isScheduleAuto ? "auto" : "done",
    },
  ];

  const step2Title = isKlinik
    ? selection.mode === "scheduled"
      ? category.title
      : "Apa yang Anda Butuhkan Hari Ini?"
    : category.title;
  const step2Subtitle = isKlinik
    ? selection.mode === "fast"
      ? "Jalur cepat tanpa perlu menentukan tindakan spesifik"
      : selection.mode === "scheduled"
        ? category.subtitle
        : "Pilih salah satu jalur di bawah sesuai kondisi anabul Anda"
    : category.subtitle;
  const step2Badge = isKlinik
    ? selection.mode === "fast"
      ? "Jalur Cepat ⚡"
      : selection.mode === "scheduled"
        ? category.badge
        : null
    : category.badge;

  // Show loading state
  if (isLoading) {
    return (
      <div className="flex w-full flex-col items-center justify-center py-32">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4" />
        <p className="text-body-lg text-on-surface-variant">Memuat data layanan klinik...</p>
      </div>
    );
  }

  // Get specific clinic packages from the hook
  const specificClinicPackages = booking.getSpecificClinicPackages();

  return (
    <div className="flex w-full flex-col pb-28">
      <Section tone="low">
        <div className="mb-space-xl max-w-2xl">
          <Badge tone="secondaryContainer" icon="verified_user" className="mb-space-sm px-3 uppercase tracking-wider">
            Layanan Medis & Perawatan Berstandar ISO
          </Badge>
          <h1 className="text-display-lg-mobile tracking-tight text-on-surface sm:text-display-lg">
            Reservasi Terpadu <span className="text-primary">PetHouse</span>
          </h1>
          <p className="mt-2 text-body-lg text-on-surface-variant">
            Pilih penanganan terbaik untuk anabul kesayangan. Dokter hewan spesialis, groomer
            tersertifikasi, dan penginapan ber-CCTV 24/7.
          </p>
        </div>

        <ToggleGroup
          variant="segmented"
          ariaLabel="Pilih kategori layanan"
          options={serviceTabOptions.length > 0 ? serviceTabOptions : FALLBACK_TAB_OPTIONS}
          value={selection.serviceType}
          onChange={handleChangeServiceTab}
          className="mb-space-lg flex flex-wrap items-center gap-space-sm rounded-2xl bg-surface-container-highest p-1.5 shadow-inner"
        />

        <BookingStepTracker steps={trackerSteps} />

        <div className="grid grid-cols-1 items-start gap-space-xl lg:grid-cols-12">
          <div className="space-y-space-xl lg:col-span-8">
            <BookingStep
              id="step-pasien"
              step={1}
              title="Pilih Pasien Anabul"
              subtitle="Pilih dari profil hewan tersimpan atau daftarkan anggota baru"
              trailing={
                <Badge tone="secondaryContainer" icon="badge" className="px-3 text-label-md">
                  {booking.pets.length} Terdaftar
                </Badge>
              }
            >
              <PetSelector
                pets={booking.pets}
                selectedPetId={selection.petId}
                onSelect={booking.confirmPet}
                onAddPet={addPetModal.open}
              />
            </BookingStep>

            <BookingStep
              id="step-layanan"
              step={2}
              title={step2Title}
              subtitle={step2Subtitle}
              trailing={
                step2Badge ? (
                  <Badge tone="primaryFixed" className="px-3 uppercase tracking-wider">
                    {step2Badge}
                  </Badge>
                ) : undefined
              }
            >
              {isKlinik && selection.mode === null && (
                <ConsultationModeFork onFast={handleStartFast} onSpecific={booking.chooseSpecificNeed} />
              )}

              {isKlinik && selection.mode === "fast" && (
                <div className="flex items-center justify-between gap-space-md rounded-xl bg-secondary/10 p-space-md">
                  <div className="flex items-center gap-3">
                    <IconBadge icon="bolt" tone="secondarySoft" shape="circle" />
                    <div>
                      <p className="text-body-bold text-on-surface">Konsultasi Dokter Umum (Cepat)</p>
                      <p className="text-label-sm text-on-surface-variant">
                        Tidak perlu memilih tindakan — ceritakan keluhannya langsung ke dokter saat sesi.
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={booking.backToModeFork}
                    className="shrink-0 whitespace-nowrap text-label-md font-bold text-primary hover:underline"
                  >
                    Ganti
                  </button>
                </div>
              )}

              {(!isKlinik || selection.mode === "scheduled") && (
                <>
                  {isKlinik && (
                    <button
                      type="button"
                      onClick={booking.backToModeFork}
                      className="mb-space-md inline-flex items-center gap-1 text-label-md font-bold text-primary hover:underline"
                    >
                      <Icon name="arrow_back" className="text-sm" /> Kembali ke Konsultasi Cepat
                    </button>
                  )}
                  <PackageSelector
                    packages={isKlinik ? specificClinicPackages : category.packages}
                    selectedId={summary.servicePackage.id}
                    onSelect={booking.selectPackage}
                  />
                </>
              )}
            </BookingStep>

            <BookingStep
              id="step-jadwal"
              step={3}
              title="Jadwal & Spesialis Pilihan"
              subtitle="Tentukan waktu kunjungan dan praktisi terpercaya"
            >
              {selection.mode === null ? (
                <p className="text-body-md text-on-surface-variant">
                  Pilih salah satu jalur layanan di Langkah 2 terlebih dahulu.
                </p>
              ) : showScheduleDetail ? (
                <>
                  <ScheduleSelector
                    dateId={selection.dateId}
                    time={selection.time}
                    specialistId={summary.specialist.id}
                    specialistRoleLabel={category.specialistRole}
                    specialists={category.specialists}
                    dateOptions={booking.dateOptions}
                    timeSlots={booking.timeSlots}
                    onDateChange={(dateId) => booking.updateScheduleManually({ dateId })}
                    onTimeChange={(time) => booking.updateScheduleManually({ time })}
                    onSpecialistChange={(specialistId) => booking.updateScheduleManually({ specialistId })}
                    isBoarding={selection.serviceType === "boarding"}
                    checkoutDateId={boardingCheckoutDate}
                    onCheckoutDateChange={(dateId) => {
                      if (dateId <= selection.dateId) { showToast("Tanggal pulang harus setelah tanggal masuk."); return; }
                      setBoardingCheckoutDate(dateId);
                    }}
                  />
                  {selection.serviceType === "boarding" && (
                    <p className="mt-3 rounded-lg bg-secondary/10 p-3 text-label-md text-on-surface-variant">
                      Perkiraan lama menginap: {Math.max(1, Math.ceil((new Date(`${boardingCheckoutDate}T00:00:00`).getTime() - new Date(`${selection.dateId}T00:00:00`).getTime()) / 86400000))} malam. Biaya akhir dikonfirmasi petugas saat check-in.
                    </p>
                  )}
                </>
              ) : (
                <AutoScheduleSummary
                  dateLabel={summary.date.label}
                  time={selection.time}
                  specialist={summary.specialist}
                  onEdit={() => setIsScheduleExpanded(true)}
                />
              )}
            </BookingStep>

            <div className="rounded-2xl bg-surface-container p-space-lg">
              <div className="mb-3 flex items-center gap-2 text-headline-sm text-primary">
                <Icon name="sanitizer" />
                <h3>Standar Higienitas & Ruang Bebas Stres</h3>
              </div>
              <p className="mb-space-md text-body-md text-on-surface-variant">
                PetHouse menerapkan isolasi partisi akustik penuh: area anjing dan kucing terpisah
                secara total dari lobi tunggu hingga ruang observasi, meminimalkan stres sensorik
                anabul.
              </p>
              <div className="grid grid-cols-1 gap-space-md sm:grid-cols-3">
                {HYGIENE_FEATURES.map((feature) => (
                  <FeatureTile key={feature.title} {...feature} />
                ))}
              </div>
            </div>
          </div>

          <BookingSummary
            pet={summary.pet}
            category={category}
            servicePackage={summary.servicePackage}
            specialist={summary.specialist}
            date={summary.date}
            time={selection.time}
            notes={selection.notes}
            isScheduleAuto={selection.isScheduleAuto}
            isFastMode={isFastMode}
            isReady={isReadyToSubmit}
            onNotesChange={(notes) => booking.updateSelection({ notes })}
            onSubmit={handleSubmit}
          />
        </div>
      </Section>

      <BookingActionBar
        priceLabel={formatPackagePrice(summary.servicePackage)}
        depositLabel={isFastMode ? formatPackagePrice({ ...summary.servicePackage, price: summary.servicePackage.price / 2 }) : undefined}
        ctaLabel={isSubmitting ? "Memproses..." : "Konfirmasi Reservasi"}
        isReady={isReadyToSubmit && !isSubmitting}
        onSubmit={handleSubmit}
        onBlockedAttempt={handleBlockedAttempt}
      />

      <BookingSuccessModal
        isOpen={successModal.isOpen}
        onClose={successModal.close}
        bookingCode={bookingCode}
        petLabel={summary.pet ? `${summary.pet.name} (${summary.pet.speciesLabel})` : "-"}
        packageName={summary.servicePackage.name}
        scheduleLabel={summary.scheduleLabel}
        arrivalWindowLabel={`${summary.scheduleLabel} – toleransi sampai 2 jam setelah waktu pilihan`}
        estimatedPrice={summary.servicePackage.price}
        depositAmount={summary.servicePackage.price / 2}
        isDepositPaid={isDepositPaid}
        requiresDeposit={isFastMode}
        useQrPayment
        onPayDeposit={async () => {
          try {
            const result = await payClinicDeposit(bookingId);
            setBookingCode(result.bookingCode || bookingCode);
            setIsDepositPaid(true);
            showToast("DP 50% berhasil dibayar. Kode siap digunakan on-the-spot.");
          } catch (error: any) {
            showToast(error?.message ?? "Pembayaran DP gagal diproses.");
          }
        }}
      />
      <AddPetModal isOpen={addPetModal.isOpen} onClose={addPetModal.close} onSave={booking.addPet} />
    </div>
  );
}