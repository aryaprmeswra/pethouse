import { IMAGES } from "@/constants/images";
import type {
  DateOption,
  IconTextItem,
  PetProfile,
  ServiceCategory,
  ServiceType,
  TimeSlot,
} from "@/types";

export const SERVICE_CATEGORIES: Record<ServiceType, ServiceCategory> = {
  klinik: {
    type: "klinik",
    tabLabel: "1. Klinik & Vaksinasi",
    tabIcon: "stethoscope",
    title: "Pilih Paket Layanan Klinik",
    subtitle: "Dukungan peralatan medis mutakhir, farmasi lengkap, dan dokter spesialis ber-SIP",
    categoryName: "Klinik & Vaksinasi",
    badge: "Klinik Umum & Spesialis",
    specialistRole: "Dokter Hewan Bertugas",
    specialists: [
      {
        id: "sarah-paramitha",
        name: "drh. Sarah Paramitha, M.Si",
        role: "Spesialis Medis Feline & Vaksinologi",
        ratingLabel: "4.9 (420+ Pasien)",
        avatar: IMAGES.specialistSarahParamitha,
      },
      {
        id: "dimas-anggoro",
        name: "drh. Dimas Anggoro, Sp.B.Vet",
        role: "Bedah Lunak & Perawatan Gigi",
        ratingLabel: "4.8 (310+ Pasien)",
        avatar: IMAGES.specialistDimasAnggoro,
      },
    ],
    packages: [
      {
        id: "konsultasi-umum",
        name: "Konsultasi Dokter Umum",
        price: 150_000,
        duration: "30 Menit",
        description:
          "Pemeriksaan fisik komprehensif, cek vitalitas, suhu, telinga, mata, dan konsultasi nutrisi.",
        features: ["Stetoskop & Cek Detak Jantung", "Pemeriksaan Suhu & Berat", "Resep Obat & Saran Diet"],
      },
      {
        id: "vaksin-tahunan",
        name: "Vaksinasi Tahunan Lengkap",
        price: 320_000,
        duration: "45 Menit",
        description:
          "Imunisasi inti (F3/F4 untuk kucing atau DHPPi untuk anjing) beserta vitamin dan buku vaksin resmi.",
        features: [
          "Vaksin Inti Terdaftar Kementan",
          "Sertifikat Vaksin Resmi",
          "Pemeriksaan Kesehatan Pra-Suntik",
        ],
      },
      {
        id: "dental-scaling",
        name: "Pemeriksaan & Scaling Gigi",
        price: 450_000,
        duration: "60 Menit",
        description:
          "Pembersihan karang gigi ultrasonik dan perawatan gusi untuk mencegah bau mulut & stomatitis.",
        features: ["Ultrasonic Dental Scaler", "Poles Enamel Pelindung", "Pemeriksaan Gusi & Gigi Busuk"],
      },
      {
        id: "dermatologi-luka",
        name: "Perawatan Kulit & Dermatologi",
        price: 250_000,
        duration: "40 Menit",
        description:
          "Pengecekan kerokan kulit mikroskopis untuk jamur, tungau scabies, alergi atau pengobatan luka luar.",
        features: ["Tes Lampu Wood / Jamur", "Deep Cleansing Antiseptik", "Salep Terapi Medis"],
      },
    ],
  },
  grooming: {
    type: "grooming",
    tabLabel: "2. Grooming & Spa Salon",
    tabIcon: "content_cut",
    title: "Pilih Paket Perawatan Grooming & Spa",
    subtitle:
      "Menggunakan sampo hypoallergenic premium, pengeringan suhu hangat bebas stres, dan handuk sekali pakai",
    categoryName: "Grooming & Spa Salon",
    badge: "Salon Higienis",
    specialistRole: "Master Groomer Bertugas",
    specialists: [
      {
        id: "budi-setiawan",
        name: "Budi Setiawan, Certified Groomer",
        role: "Pemenang Asian Grooming Contest 2023 - Handling Kucing & Anjing Lembut",
        ratingLabel: "4.95 (580+ Anabul)",
      },
      {
        id: "rina-oktavia",
        name: "Rina Oktavia",
        role: "Stylist Khusus Poodle & Long-hair Cat Cut",
        ratingLabel: "4.88 (340+ Anabul)",
      },
    ],
    packages: [
      {
        id: "basic-bath",
        name: "Basic Fresh Bath",
        price: 95_000,
        duration: "45 Menit",
        description:
          "Mandi sampo herbal aroma berry, blow dry hangat, sisir bulu rontok, potong kuku, & bersihkan telinga.",
        features: ["Sampo pH Seimbang", "Gunting Kuku & Rapikan Bulu Kaki", "Pembersihan Telinga Organik"],
      },
      {
        id: "medicated-grooming",
        name: "Full Grooming Medicated",
        price: 175_000,
        duration: "75 Menit",
        description:
          "Terapi antikutu & antijamur menyeluruh dengan perendaman sampo antiseptik medis ketoconazole.",
        features: ["Sampo Medis Pembasmi Kutu/Jamur", "Pembersihan Kantung Anal", "Blow Dry Antiseptik"],
      },
      {
        id: "lion-cut-style",
        name: "Lion Cut / Breed Styling Cut",
        price: 230_000,
        duration: "90 Menit",
        description:
          "Cukur rapi model khas breed, merapikan gimbal kusut, serta perapian kumis dan area sanitari.",
        features: ["Pencukuran Higienis Lembut", "Style Kepala Singa / Teddy Bear", "Finishing Coat Mist"],
      },
      {
        id: "aromatherapy-spa",
        name: "Spa Aromaterapi & Masker Bulu",
        price: 270_000,
        duration: "80 Menit",
        description:
          "Perendaman air hangat berkhasiat chamomile/lavender, pijat relaksasi otot, dan kondisioner sutra.",
        features: ["Hydro-bath Massage", "Masker Bulu Lembut Ekstra Silk", "Aromaterapi Penenang Pikiran"],
      },
    ],
  },
  boarding: {
    type: "boarding",
    tabLabel: "3. Pet Hotel & Boarding",
    tabIcon: "holiday_village",
    title: "Pilih Tipe Kamar & Hotel Boarding",
    subtitle:
      "Fasilitas AC 24 jam dengan filter HEPA, akses kamera CCTV realtime pribadi, serta sesi bermain harian",
    categoryName: "Pet Hotel & Boarding",
    badge: "Kamar Mewah Bebas Stres",
    specialistRole: "Pet Care Supervisor",
    specialists: [
      {
        id: "ferry-nugroho",
        name: "Ferry Nugroho",
        role: "Kepala Fasilitas Boarding & Ahli Pengawasan Hewan",
        ratingLabel: "5.0 (400+ Hari Rawat)",
      },
      {
        id: "amalia",
        name: "drh. Amalia",
        role: "Dokter Penanggung Jawab Kebugaran Penitipan",
        ratingLabel: "4.9 (Siaga Ronda Malam)",
      },
    ],
    packages: [
      {
        id: "cat-condo-vip",
        name: "Cat Condo VIP (Khusus Kucing)",
        price: 120_000,
        priceUnit: "/ malam",
        duration: "Per 24 Jam",
        description:
          "Kandang bertingkat vertikal dengan garukan sisal, litter box pasir gumpal otomatis, & CCTV streaming 24 jam.",
        features: [
          "Akses CCTV Live di HP Anda",
          "Pemberian Makan Sesuai Jadwal",
          "Sesi Main Laser Pointer 2x Sehari",
        ],
      },
      {
        id: "deluxe-suite-ac",
        name: "Deluxe Suite AC (Anjing / Kucing)",
        price: 180_000,
        priceUnit: "/ malam",
        duration: "Per 24 Jam",
        description:
          "Kamar privat lapang dengan kasur ortopedi, suhu terkontrol 22°C, dan isolasi peredam suara.",
        features: ["Kasur Busa Memory Lembut", "Air Minum Filter Mengalir", "CCTV Kamera Pribadi 24 Jam"],
      },
      {
        id: "penthouse-playground",
        name: "Presidential Suite + Playground",
        price: 260_000,
        priceUnit: "/ malam",
        duration: "Per 24 Jam",
        description:
          "Kamar terluas dengan akses eksklusif taman rumput bermain, camilan organik, dan laporan video harian.",
        features: [
          "Taman Bermain Outdoor 45 Menit",
          "Laporan Foto & Video WhatsApp Tiap Pagi",
          "Free Sisir & Dry Grooming Sebelum Pulang",
        ],
      },
      {
        id: "daycare-fleksibel",
        name: "Daycare Harian (Transit 8 Jam)",
        price: 80_000,
        priceUnit: "/ sesi",
        duration: "Maks 8 Jam",
        description:
          "Penitipan cepat bagi Anda yang sedang bekerja atau bepergian seharian dengan pengawasan perawat.",
        features: ["Sosialisasi Terawasi di Playroom", "Camilan Sehat Sore Hari", "Tempat Istirahat Tenang"],
      },
    ],
  },
};

export const SERVICE_TYPES: readonly ServiceType[] = ["klinik", "grooming", "boarding"];

/**
 * Paket "Konsultasi Dokter Umum" dipakai sebagai tujuan jalur Konsultasi Cepat — pemilik
 * hewan yang belum tahu masalah spesifik anabulnya tidak perlu memilih jenis tindakan apa pun.
 */
export const GENERAL_CONSULT_PACKAGE_ID = "konsultasi-umum";

/** Paket klinik selain konsultasi umum — ditampilkan hanya saat pengguna tahu kebutuhan spesifik. */
export function getSpecificClinicPackages() {
  return SERVICE_CATEGORIES.klinik.packages.filter((item) => item.id !== GENERAL_CONSULT_PACKAGE_ID);
}

/** Tanggal & jam tercepat yang masih tersedia, dipakai jalur Konsultasi Cepat. */
export function getEarliestAvailableSlot(): { dateId: string; time: string } {
  const earliestDate = DATE_OPTIONS[0];
  const earliestTime = TIME_SLOTS.find((slot) => slot.available) ?? TIME_SLOTS[0];
  return { dateId: earliestDate.id, time: earliestTime.time };
}

export const INITIAL_PETS: readonly PetProfile[] = [
  {
    id: "mochi",
    name: "Mochi",
    breed: "British Shorthair",
    speciesLabel: "Kucing (Feline)",
    weightLabel: "4.2 kg",
    recordLabel: "Sehat",
    recordStatus: "healthy",
    avatar: IMAGES.petMochi,
  },
  {
    id: "bruno",
    name: "Bruno",
    breed: "Golden Retriever",
    speciesLabel: "Anjing (Canine)",
    weightLabel: "28.5 kg",
    recordLabel: "Vaksin Segera",
    recordStatus: "due",
    avatar: IMAGES.petBruno,
  },
];

export const DATE_OPTIONS: readonly DateOption[] = [
  { id: "2025-10-28", weekday: "Sen", day: "28", month: "Okt", label: "Hari Ini, 28 Okt" },
  { id: "2025-10-29", weekday: "Sel", day: "29", month: "Okt", label: "Selasa, 29 Okt" },
  { id: "2025-10-30", weekday: "Rab", day: "30", month: "Okt", label: "Rabu, 30 Okt" },
  { id: "2025-10-31", weekday: "Kam", day: "31", month: "Okt", label: "Kamis, 31 Okt" },
];

export const TIME_SLOTS: readonly TimeSlot[] = [
  { time: "09:00 WIB", available: true },
  { time: "10:30 WIB", available: true },
  { time: "13:00 WIB", available: true },
  { time: "14:30 WIB", available: true },
  { time: "16:00 WIB", available: true },
  { time: "18:30 WIB", available: false },
];

export const HYGIENE_FEATURES: readonly IconTextItem[] = [
  { icon: "air", title: "HEPA 14 Air Filter", description: "Sirkulasi steril bebas kuman" },
  { icon: "cleaning_services", title: "Disinfeksi UV-C", description: "Sterilisasi berkala tiap sesi" },
  { icon: "hearing", title: "Acoustic Shielding", description: "Bebas suara gonggongan" },
];

export const DEFAULT_BOOKING = {
  serviceType: "klinik" as ServiceType,
  petId: "mochi",
  dateId: "2025-10-28",
  time: "10:30 WIB",
};
