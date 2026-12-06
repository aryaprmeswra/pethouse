import type { OrderRecord, ReservationRecord, UserProfile } from "@/types";

/** Data contoh untuk tampilan akun (belum terhubung ke backend). */
export const USER_PROFILE: UserProfile = {
  fullName: "Budi Santoso",
  email: "budi.santoso@email.com",
  phone: "0812-3456-7890",
  address: "Jl. Kelapa Hybrida Raya No. 8, Kelapa Gading, Jakarta Utara",
  memberSince: "Maret 2024",
  membershipLabel: "PetHouse Member",
};

export const INITIAL_RESERVATIONS: readonly ReservationRecord[] = [
  {
    id: "res-1",
    code: "PTH-20251028-089",
    petName: "Mochi",
    serviceLabel: "Klinik & Vaksinasi",
    packageName: "Vaksinasi Tahunan Lengkap",
    scheduleLabel: "Hari Ini, 28 Okt 2025 • 10:30 WIB",
    specialistName: "drh. Sarah Paramitha, M.Si",
    price: 320_000,
    status: "upcoming",
  },
  {
    id: "res-2",
    code: "PTH-20251014-212",
    petName: "Bruno",
    serviceLabel: "Grooming & Spa Salon",
    packageName: "Full Grooming Medicated",
    scheduleLabel: "Selasa, 14 Okt 2025 • 13:00 WIB",
    specialistName: "Budi Setiawan, Certified Groomer",
    price: 175_000,
    status: "completed",
  },
  {
    id: "res-3",
    code: "PTH-20251002-054",
    petName: "Mochi",
    serviceLabel: "Klinik & Vaksinasi",
    packageName: "Konsultasi Dokter Umum",
    scheduleLabel: "Kamis, 2 Okt 2025 • 09:00 WIB",
    specialistName: "drh. Dimas Anggoro, Sp.B.Vet",
    price: 150_000,
    status: "completed",
  },
];

export const ORDER_HISTORY: readonly OrderRecord[] = [
  {
    id: "ord-1",
    code: "PH-20251026-1187",
    dateLabel: "26 Okt 2025",
    status: "shipped",
    lines: [
      { name: "Whiskas Pouch Makanan Basah Ikan Salmon Panggang", quantity: 2 },
      { name: "Virbac Nutri-Plus Gel Suplemen Energi & Nafsu Makan", quantity: 1 },
    ],
    total: 231_000,
  },
  {
    id: "ord-2",
    code: "PH-20251018-0932",
    dateLabel: "18 Okt 2025",
    status: "delivered",
    lines: [{ name: "Orijen Original Grain-Free Cat & Kitten 85% Daging Asli", quantity: 1 }],
    total: 780_000,
  },
  {
    id: "ord-3",
    code: "PH-20251005-0716",
    dateLabel: "5 Okt 2025",
    status: "delivered",
    lines: [{ name: "Royal Canin Satiety Weight Management Canine", quantity: 1 }],
    total: 620_000,
  },
];

export interface NotificationPreference {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly defaultEnabled: boolean;
}

export const NOTIFICATION_PREFERENCES: readonly NotificationPreference[] = [
  {
    id: "reservation-reminder",
    title: "Pengingat Reservasi via WhatsApp",
    description: "Dikirim H-1 jam sebelum jadwal kunjungan",
    defaultEnabled: true,
  },
  {
    id: "vaccination-reminder",
    title: "Pengingat Vaksinasi & Kontrol",
    description: "Berdasarkan riwayat rekam medis anabul",
    defaultEnabled: true,
  },
  {
    id: "promo-info",
    title: "Info Promo & Flash Sale",
    description: "Penawaran pakan, suplemen, dan layanan",
    defaultEnabled: false,
  },
];
