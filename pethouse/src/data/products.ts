import { IMAGES } from "@/constants/images";
import type {
  BrandId,
  CatalogProduct,
  DietType,
  PetSpecies,
  ProductCategory,
  SelectOption,
  SortCriteria,
} from "@/types";

export const PRICE_RANGE = { min: 25_000, max: 1_500_000, step: 25_000 } as const;

export const CATALOG_PRODUCTS: readonly CatalogProduct[] = [
  {
    id: "royal-canin-renal-feline",
    name: "Royal Canin Renal Feline Special Dry Food",
    brand: "royal-canin",
    brandLabel: "Royal Canin Veterinary",
    netto: "Netto: 2.0 kg",
    description:
      "Mendukung fungsi ginjal kucing dewasa dengan kandungan fosfor rendah dan antioksidan kompleks.",
    image: IMAGES.productRenalCat,
    species: "cat",
    category: "dry-food",
    diet: "renal",
    discountPercent: 15,
    popularity: 98,
    price: 385_000,
    originalPrice: 450_000,
    rating: 4.9,
    reviewCount: 234,
    badges: [
      { label: "Dokter Rekomendasi", tone: "secondaryContainer", icon: "verified" },
      { label: "Hemat 15%", tone: "primary" },
    ],
  },
  {
    id: "pro-plan-medium-puppy",
    name: "Pro Plan Medium Puppy with OptiStart Kolostrum",
    brand: "pro-plan",
    brandLabel: "Purina Pro Plan",
    netto: "Netto: 3.0 kg",
    description:
      "Kandungan antibodi alami kolostrum sapi untuk imunitas anak anjing usia 2 - 12 bulan.",
    image: IMAGES.productPuppyProPlan,
    species: "dog",
    category: "dry-food",
    diet: "puppy",
    discountPercent: 10,
    popularity: 92,
    price: 540_000,
    originalPrice: 600_000,
    rating: 4.8,
    reviewCount: 185,
    badges: [{ label: "Best Seller Puppy", tone: "secondary" }],
  },
  {
    id: "orijen-original-cat",
    name: "Orijen Original Grain-Free Cat & Kitten 85% Daging Asli",
    brand: "orijen",
    brandLabel: "Orijen WholePrey",
    netto: "Netto: 1.8 kg",
    description:
      "Resep biologis dengan ayam kampung segar, kalkun, telur sarang, dan ikan tangkapan liar.",
    image: IMAGES.productOrijenCat,
    species: "cat",
    category: "dry-food",
    diet: "grain-free",
    discountPercent: 5,
    popularity: 96,
    price: 780_000,
    originalPrice: 820_000,
    rating: 5.0,
    reviewCount: 312,
    badges: [{ label: "100% Grain-Free", tone: "secondaryContainer", icon: "eco" }],
  },
  {
    id: "hills-prescription-cd-urinary",
    name: "Hill's Prescription Diet c/d Multicare Urinary Feline",
    brand: "hills",
    brandLabel: "Hill's Science Diet",
    netto: "Netto: 1.5 kg",
    description:
      "Teruji secara klinis melarutkan batu struvit hanya dalam kurun waktu 7 hari pengobatan teratur.",
    image: IMAGES.productHillsUrinary,
    species: "cat",
    category: "dry-food",
    diet: "renal",
    discountPercent: 20,
    popularity: 88,
    price: 425_000,
    originalPrice: 530_000,
    rating: 4.9,
    reviewCount: 142,
    badges: [
      { label: "Promo 20%", tone: "primary" },
      { label: "Klinis Urologi", tone: "secondaryContainer" },
    ],
  },
  {
    id: "whiskas-pouch-salmon",
    name: "Whiskas Pouch Makanan Basah Ikan Salmon Panggang",
    brand: "whiskas",
    brandLabel: "Whiskas Selections",
    netto: "Netto: 6 x 85 gr",
    description:
      "Potongan daging ikan segar dengan kuah gravy beraroma tinggi, kaya akan kelembapan dan mineral.",
    image: IMAGES.productWhiskasPouch,
    species: "cat",
    category: "wet-food",
    diet: "puppy",
    discountPercent: 0,
    popularity: 80,
    price: 48_000,
    rating: 4.6,
    reviewCount: 520,
    badges: [{ label: "Multipack 6x85g", tone: "neutral" }],
  },
  {
    id: "virbac-nutri-plus-gel",
    name: "Virbac Nutri-Plus Gel Suplemen Energi & Nafsu Makan",
    brand: "pro-plan",
    brandLabel: "Virbac Farmasi",
    netto: "Netto: 120.5 gr",
    description:
      "Pasta nutrisi kaya energi untuk pemulihan pasca operasi atau hewan dengan kondisi sakit lemas.",
    image: IMAGES.productNutriPlusGel,
    species: "cat",
    category: "med-vitamin",
    diet: "weight",
    discountPercent: 10,
    popularity: 85,
    price: 135_000,
    originalPrice: 150_000,
    rating: 4.9,
    reviewCount: 640,
    badges: [{ label: "Recovery Medis", tone: "secondaryContainer" }],
  },
  {
    id: "oxbow-western-timothy-hay",
    name: "Oxbow Western Timothy Hay Premium Hay Alami",
    brand: "orijen",
    brandLabel: "Oxbow Animal Health",
    netto: "Netto: 1.13 kg",
    description:
      "Serat kasar murni berkualitas tinggi penting untuk saluran pencernaan dan mengasah gigi kelinci.",
    image: IMAGES.productTimothyHay,
    species: "rabbit",
    category: "dry-food",
    diet: "grain-free",
    discountPercent: 0,
    popularity: 75,
    price: 195_000,
    rating: 4.9,
    reviewCount: 98,
    badges: [{ label: "Kelinci & Guinea Pig", tone: "secondaryContainer" }],
  },
  {
    id: "royal-canin-satiety-canine",
    name: "Royal Canin Satiety Weight Management Canine",
    brand: "royal-canin",
    brandLabel: "Royal Canin Veterinary",
    netto: "Netto: 3.0 kg",
    description:
      "Membantu penurunan berat badan yang sehat dan mempertahankan rasa kenyang lebih lama.",
    image: IMAGES.productSatietyDog,
    species: "dog",
    category: "dry-food",
    diet: "weight",
    discountPercent: 18,
    popularity: 90,
    price: 620_000,
    originalPrice: 756_000,
    rating: 4.7,
    reviewCount: 110,
    badges: [
      { label: "Diskon 18%", tone: "primary" },
      { label: "Kontrol Obesitas", tone: "secondaryContainer" },
    ],
  },
];

export interface SpeciesTab {
  readonly value: PetSpecies | "all";
  readonly label: string;
  readonly icon: string;
}

export const SPECIES_TABS: readonly SpeciesTab[] = [
  { value: "all", label: "Semua Peliharaan", icon: "grid_view" },
  { value: "cat", label: "Kucing (Feline)", icon: "pets" },
  { value: "dog", label: "Anjing (Canine)", icon: "sound_detection_dog_barking" },
  { value: "rabbit", label: "Kelinci & Small Pets", icon: "cruelty_free" },
  { value: "bird", label: "Burung & Unggas", icon: "flutter" },
];

export interface CategoryOption {
  readonly value: ProductCategory | "all";
  readonly label: string;
  readonly count: string;
}

export const CATEGORY_OPTIONS: readonly CategoryOption[] = [
  { value: "all", label: "Semua Kategori", count: "1.420" },
  { value: "dry-food", label: "Makanan Kering (Dry Kibble)", count: "584" },
  { value: "wet-food", label: "Makanan Basah & Pouch", count: "320" },
  { value: "med-vitamin", label: "Obat, Vitamin & Suplemen", count: "210" },
  { value: "accessories", label: "Aksesoris & Mainan Dental", count: "165" },
  { value: "hygiene", label: "Pasir Kucing, Litter & Hygiene", count: "141" },
];

export interface DietOption {
  readonly value: DietType;
  readonly label: string;
  readonly caption: string;
}

export const DIET_OPTIONS: readonly DietOption[] = [
  { value: "grain-free", label: "Grain-Free & Sensitif", caption: "Bebas alergen gandum/jagung" },
  { value: "renal", label: "Renal & Urinary Care", caption: "Kesehatan ginjal & saluran kemih" },
  { value: "weight", label: "Weight Management / Steril", caption: "Kalori terukur untuk pasca steril" },
  { value: "puppy", label: "Kitten & Puppy Growth", caption: "Kaya DHA & kalsium tulang" },
];

export const BRAND_OPTIONS: readonly SelectOption<BrandId>[] = [
  { value: "royal-canin", label: "Royal Canin" },
  { value: "pro-plan", label: "Pro Plan" },
  { value: "hills", label: "Hill's Science" },
  { value: "orijen", label: "Orijen" },
  { value: "whiskas", label: "Whiskas" },
  { value: "happy-cat", label: "Happy Cat" },
];

export const SORT_OPTIONS: readonly SelectOption<SortCriteria>[] = [
  { value: "popular", label: "Paling Populer" },
  { value: "price-asc", label: "Harga Terendah" },
  { value: "price-desc", label: "Harga Tertinggi" },
  { value: "discount", label: "Diskon Terbesar" },
  { value: "rating", label: "Rating Tertinggi" },
];

export interface RatingOption {
  readonly minRating: number;
  readonly label: string;
  readonly reviewCount: string;
}

export const RATING_OPTIONS: readonly RatingOption[] = [
  { minRating: 4.8, label: "4.8 ke atas", reviewCount: "(890)" },
  { minRating: 4.5, label: "4.5 ke atas", reviewCount: "(412)" },
];

export const CATALOG_TOTAL_PRODUCTS = "1.420";
