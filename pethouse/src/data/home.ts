import { IMAGES } from "@/constants/images";
import { ROUTES } from "@/constants/routes";
import type {
  FlashSaleProduct,
  IconTextItem,
  SelectOption,
  ServicePillar,
  StatHighlight,
  Testimonial,
  TrustHighlight,
  Veterinarian,
} from "@/types";

export const HERO_TRUST_HIGHLIGHTS: readonly TrustHighlight[] = [
  { icon: "verified_user", tone: "primary", title: "15+ Spesialis", caption: "Dokter Hewan SIP" },
  { icon: "medical_services", tone: "secondary", title: "UGD 24 Jam", caption: "Siaga Ambulans" },
  { icon: "award_star", tone: "primary", title: "ISO Medis", caption: "Sterilisasi Ketat" },
];

export const HOME_STATS: readonly StatHighlight[] = [
  { value: "12.000+", label: "Anabul Terawat", caption: "Kucing, anjing & eksotik", tone: "primary" },
  { value: "15", label: "Dokter Spesialis", caption: "Bedah, radiologi & gigi", tone: "secondary" },
  { value: "99.4%", label: "Tingkat Kepuasan", caption: "Evaluasi owner terverifikasi", tone: "primary" },
  { value: "5", label: "Cabang Terpadu", caption: "Jabodetabek & Bandung", tone: "secondary" },
];

export const SERVICE_PILLARS: readonly ServicePillar[] = [
  {
    id: "klinik",
    icon: "local_hospital",
    tone: "primary",
    statusLabel: "Dokter Aktif Sekarang",
    statusTone: "secondary",
    title: "Klinik & UGD Medis",
    description: "Vaksinasi rutin, sterilisasi, bedah ortopedi, USG 4D, & rawat inap steril.",
    footerLabel: "24 Jam Standby",
    to: ROUTES.clinic,
  },
  {
    id: "pet-shop",
    icon: "shopping_basket",
    tone: "secondary",
    statusLabel: "2.400+ SKU Siap Kirim",
    statusTone: "secondary",
    title: "Pet Shop Premium",
    description: "Pakan holistik, vitamin terapeutik, resep dokter, suplemen, dan aksesoris steril.",
    footerLabel: "Same-Day Delivery",
    to: ROUTES.petShop,
  },
  {
    id: "grooming",
    icon: "content_cut",
    tone: "primary",
    statusLabel: "Slot Hari Ini Tersedia",
    statusTone: "primary",
    title: "Grooming & Spa",
    description: "Mandi kutu/jamur medis, spa ozon aroma, potong kuku, & pembersihan telinga teliti.",
    footerLabel: "Groomer Bersertifikasi",
    to: `${ROUTES.clinic}?layanan=grooming`,
  },
  {
    id: "boarding",
    icon: "apartment",
    tone: "secondary",
    statusLabel: "Kamar Ber-AC & CCTV",
    statusTone: "secondary",
    title: "Pet Boarding Hotel",
    description: "Penitipan aman ber-AC bebas stres dengan laporan video harian & dokter jaga.",
    footerLabel: "Kamar Sanitasi Hepa",
    to: `${ROUTES.clinic}?layanan=boarding`,
  },
  {
    id: "breeding",
    icon: "pets",
    tone: "primary",
    statusLabel: "Pedigree Resmi IKK / ICA",
    statusTone: "secondary",
    title: "Breeding Terpadu",
    description: "Program adopsi trah murni, cek genetik bebas kelainan, serta microchip terdaftar.",
    footerLabel: "Sertifikat Resmi",
    to: ROUTES.breeding,
  },
];

export const VETERINARIANS: readonly Veterinarian[] = [
  {
    id: "sarah-amanda",
    name: "drh. Sarah Amanda, Sp.B.V.",
    firstName: "Sarah",
    specialty: "Bedah Jaringan Lunak & Ortopedi",
    specialtyTone: "primaryFixed",
    bio: "12 tahun pengalaman bedah emergensi hewan kecil, trauma pasca kecelakaan, dan laparoskopi minimal invasif.",
    image: IMAGES.vetSarahAmanda,
    ratingLabel: "4.9 (540+ Pasien)",
    sipNumber: "SIP: 503/SIP-DH/JAKUT/2021",
    practiceDays: ["Sen", "Sel", "Rab", "Kam"],
    practiceHours: "09.00 - 17.00",
  },
  {
    id: "dimas-arya",
    name: "drh. Dimas Arya, M.Si.",
    firstName: "Dimas",
    specialty: "Penyakit Dalam & Kardiologi",
    specialtyTone: "secondaryContainer",
    bio: "Pakar kardiologi kucing dan anjing usia lanjut, penanganan gagal ginjal kronis, serta evaluasi ekokardiografi.",
    image: IMAGES.vetDimasArya,
    ratingLabel: "5.0 (680+ Pasien)",
    sipNumber: "SIP: 412/SIP-DH/JAKSEL/2019",
    practiceDays: ["Sel", "Rab", "Kam", "Jum", "Sab"],
    practiceHours: "13.00 - 21.00",
  },
  {
    id: "nadia-pratiwi",
    name: "drh. Nadia Pratiwi",
    firstName: "Nadia",
    specialty: "Dermatologi & Alergi Hewan",
    specialtyTone: "primaryFixed",
    bio: "Fokus terapi alergi dermatitis atopik kronis, infeksi jamur mikroskopik, serta pengobatan kulit anabul sensitif.",
    image: IMAGES.vetNadiaPratiwi,
    ratingLabel: "4.9 (420+ Pasien)",
    sipNumber: "SIP: 781/SIP-DH/JAKUT/2023",
    practiceDays: ["Rab", "Kam", "Jum", "Sab", "Min"],
    practiceHours: "10.00 - 18.00",
  },
];

export const FLASH_SALE_PRODUCTS: readonly FlashSaleProduct[] = [
  {
    id: "rc-urinary-so-cat",
    name: "Royal Canin Veterinary Diet Urinary S/O Cat 1.5kg",
    tagline: "Khusus Kucing Masalah Saluran Kemih",
    image: IMAGES.flashUrinaryCatFood,
    badge: { label: "-25%", tone: "error" },
    rating: 4.9,
    soldLabel: "(1.2k terjual)",
    price: 285_000,
    originalPrice: 380_000,
  },
  {
    id: "nordic-naturals-omega3",
    name: "Nordic Naturals Omega-3 Pet Alaskan Salmon Oil 237ml",
    tagline: "Pelebat Bulu & Penguat Imun Anjing/Kucing",
    image: IMAGES.flashSalmonOil,
    badge: { label: "BEST SELLER", tone: "secondary" },
    rating: 5.0,
    soldLabel: "(890 terjual)",
    price: 340_000,
    originalPrice: 410_000,
  },
  {
    id: "totw-sierra-mountain",
    name: "Taste of the Wild Sierra Mountain Canine Lamb 2kg",
    tagline: "Bebas Gandum Alergi untuk Semua Ras Anjing",
    image: IMAGES.flashLambDogFood,
    badge: { label: "-15%", tone: "error" },
    rating: 4.8,
    soldLabel: "(640 terjual)",
    price: 295_000,
    originalPrice: 350_000,
  },
  {
    id: "virbac-epi-otic",
    name: "Virbac Epi-Otic Advanced Ear Cleanser 120ml",
    tagline: "Pembersih Telinga Antiseptik Mencegah Otitis",
    image: IMAGES.flashEarCleanser,
    badge: { label: "RESEP MEDIS", tone: "primary" },
    rating: 4.9,
    soldLabel: "(2.1k terjual)",
    price: 175_000,
    originalPrice: 210_000,
  },
];

/** Durasi awal countdown flash sale: 05:42:19. */
export const FLASH_SALE_DURATION_SECONDS = 5 * 3600 + 42 * 60 + 19;

export const TESTIMONIALS: readonly Testimonial[] = [
  {
    id: "clarissa",
    quote:
      "Kucing Persia saya tersumbat saluran kemih jam 2 dini hari. Respon UGD PetHouse Kelapa Gading super cepat, langsung kateterisasi dan rawat inap steril. Stafnya sangat telaten kirim video update tiap 4 jam!",
    authorName: "Clarissa Wijaya",
    petLabel: "Owner of 'Snowy' (Persia 3 Thn)",
    avatar: IMAGES.testimonialClarissa,
  },
  {
    id: "hendro",
    quote:
      "Pet hotel terbaik di Jakarta! Saat saya dinas ke luar negeri selama seminggu, Golden saya tinggal di kamar VIP ber-AC. Fasilitas play area-nya bersih dan staf dokter selalu cek nafsu makan.",
    authorName: "Hendro Subroto",
    petLabel: "Owner of 'Rocky' (Golden Retriever)",
    avatar: IMAGES.testimonialHendro,
  },
  {
    id: "riani",
    quote:
      "Grooming salon di sini pakai shampoo medicated yang tepat untuk anjing saya yang alergi kulit. Drh. Nadia juga sangat teliti menjelaskan hasil tes sitologi. Nggak pernah pindah klinik lagi!",
    authorName: "Riani Maharani",
    petLabel: "Owner of 'Bruno' (French Bulldog)",
    avatar: IMAGES.testimonialRiani,
  },
];

export const RESERVATION_BENEFITS: readonly (IconTextItem & { tone: "secondaryContainer" | "primaryFixed" })[] = [
  {
    icon: "schedule",
    tone: "secondaryContainer",
    title: "Konfirmasi Cepat via WhatsApp",
    description: "Pengingat janji H-1 jam otomatis via WA.",
  },
  {
    icon: "medical_information",
    tone: "primaryFixed",
    title: "Sinkronisasi Rekam Medis",
    description: "Riwayat alergi, obat, dan vaksin tercatat aman.",
  },
];

export const RESERVATION_SPECIES_OPTIONS: readonly SelectOption[] = [
  "Kucing (Feline)",
  "Anjing (Canine)",
  "Kelinci / Eksotik",
].map((label) => ({ value: label, label }));

export const RESERVATION_SERVICE_OPTIONS: readonly SelectOption[] = [
  "Konsultasi Dokter Medis",
  "Vaksinasi & Microchip",
  "Grooming & Spa Ozon",
  "Check-in Pet Hotel",
  "Konsultasi Breeding",
].map((label) => ({ value: label, label }));

export const FACILITY_DETAILS: readonly (IconTextItem & { tone: "primary" | "secondary" })[] = [
  {
    icon: "location_on",
    tone: "primary",
    title: "PetHouse Kelapa Gading (Pusat & RS Hewan 24 Jam)",
    description: "Jl. Boulevard Barat Raya Blok LC No. 12, Kelapa Gading Barat, Jakarta Utara",
  },
  {
    icon: "local_parking",
    tone: "secondary",
    title: "Fasilitas Drop-off Nyaman",
    description: "Area parkir khusus ambulans, drop-off grooming cepat, dan kafe ramah anabul.",
  },
  {
    icon: "call",
    tone: "secondary",
    title: "Call Center 24 Jam",
    description: "(021) 555-1234 / 0811-9876-5432",
  },
];
