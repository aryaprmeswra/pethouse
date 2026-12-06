import type { AccentTone, Branch, SelectOption } from "@/types";
import { ROUTES } from "./routes";

export const SITE = {
  name: "PetHouse",
  legalName: "PT PetHouse Sejahtera Ekosistem",
  description:
    "Pusat ekosistem dan perawatan hewan terpadu di Indonesia. Menghadirkan dokter hewan bersertifikasi, nutrisi premium, dan fasilitas rawat inap berstandar medis.",
  emergencyPhone: { display: "(021) 555-1234", href: "tel:+62215551234" },
  whatsapp: { display: "+62 811-9876-5432", href: "https://wa.me/6281198765432" },
  email: "care@pethouse.co.id",
  mapsUrl: "https://maps.google.com",
  copyright:
    "© 2025 PT PetHouse Sejahtera Ekosistem. Berizin Kemenkes & Dinas Pertanian & Ketahanan Pangan RI.",
} as const;

export interface NavItem {
  readonly label: string;
  readonly to: string;
}

export const NAV_ITEMS: readonly NavItem[] = [
  { label: "Beranda", to: ROUTES.home },
  { label: "Pet Shop", to: ROUTES.petShop },
  { label: "Klinik & Reservasi", to: ROUTES.clinic },
  { label: "Layanan Breeding", to: ROUTES.breeding },
];

export interface FooterLocation {
  readonly icon: string;
  readonly tone: AccentTone;
  readonly label?: string;
  readonly text: string;
}

export const FOOTER_LOCATIONS: readonly FooterLocation[] = [
  {
    icon: "location_on",
    tone: "primary",
    label: "Klinik Utama:",
    text: "Jl. Boulevard Barat Raya Blok LC No. 12, Kelapa Gading, Jakarta Utara",
  },
  {
    icon: "location_on",
    tone: "primary",
    label: "Cabang Selatan:",
    text: "Jl. Wijaya I No. 45, Kebayoran Baru, Jakarta Selatan",
  },
  {
    icon: "medical_services",
    tone: "secondary",
    text: "UGD Bedah, Farmasi Khusus, USG 4D & Digital X-Ray",
  },
];

export interface OperatingHour {
  readonly label: string;
  readonly value: string;
  readonly isEmergency?: boolean;
}

export const OPERATING_HOURS: readonly OperatingHour[] = [
  { label: "Poliklinik & Konsultasi:", value: "08.00 - 21.00 WIB" },
  { label: "Pet Grooming & Salon:", value: "09.00 - 18.00 WIB" },
  { label: "UGD & Rawat Darurat:", value: "24 Jam Siaga", isEmergency: true },
  { label: "Pengiriman Pet Shop:", value: "Setiap Hari s/d 20.00" },
];

export const FOOTER_LINKS: readonly NavItem[] = [
  { label: "Syarat & Ketentuan Rawat Inap", to: ROUTES.terms },
  { label: "Kebijakan Rekam Medis", to: ROUTES.medicalRecordPolicy },
  { label: "Pusat Edukasi Pemilik", to: ROUTES.education },
  { label: "Kontak & Cabang", to: ROUTES.contact },
];

export const BRANCHES: readonly Branch[] = [
  {
    id: "kelapa-gading",
    name: "PetHouse Kelapa Gading",
    area: "Jakarta Utara",
    optionLabel: "Kelapa Gading (Pusat - 24 Jam)",
    address: "Jl. Boulevard Barat Raya Blok LC No. 12, Kelapa Gading",
    isMain: true,
  },
  {
    id: "kebayoran-baru",
    name: "PetHouse Kebayoran Baru",
    area: "Jakarta Selatan",
    optionLabel: "Kebayoran Baru (Jakarta Selatan)",
    address: "Jl. Wijaya I No. 45, Kebayoran Baru",
  },
  { id: "bsd-city", name: "PetHouse BSD City", area: "Tangerang", optionLabel: "BSD City (Tangerang)" },
  {
    id: "puri-indah",
    name: "PetHouse Puri Indah",
    area: "Jakarta Barat",
    optionLabel: "Puri Indah (Jakarta Barat)",
  },
  {
    id: "dago-heritage",
    name: "PetHouse Dago Heritage",
    area: "Bandung",
    optionLabel: "Dago Heritage (Bandung)",
  },
];

export const BRANCH_OPTIONS: readonly SelectOption[] = BRANCHES.map((branch) => ({
  value: branch.optionLabel,
  label: branch.optionLabel,
}));
