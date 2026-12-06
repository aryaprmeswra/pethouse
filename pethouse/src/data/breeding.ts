import { IMAGES } from "@/constants/images";
import type {
  BreedFilter,
  BreedingCandidate,
  BreedingServiceOption,
  BreedingStage,
  FaqItem,
  SelectOption,
  StatHighlight,
} from "@/types";

export const BREEDING_HERO_STATS: readonly Pick<StatHighlight, "value" | "label">[] = [
  { value: "0%", label: "Toleransi Inbreeding" },
  { value: "100%", label: "Uji DNA & Lab Organik" },
  { value: "24 Jam", label: "Intensive Vet Monitoring" },
];

export const BREEDING_STAGES: readonly BreedingStage[] = [
  {
    step: "01",
    icon: "biotech",
    category: "Skrining Genetik",
    title: "Uji Kelayakan & DNA",
    description:
      "Pemeriksaan menyeluruh organ reproduksi, profil darah lengkap, uji Canine/Feline Brucellosis, serta analisis silsilah 5 generasi guna meniadakan risiko mutasi gen resesif.",
    highlight: "Bebas Displasia & Kardiomiopati",
  },
  {
    step: "02",
    icon: "favorite",
    category: "Kopulasi Aman",
    title: "Pemacakan Terpantau Medis",
    description:
      "Pendampingan proses pemacakan alami beradab dalam ruang beriklim steril atau opsi Inseminasi Buatan (AI/TCI) bersertifikasi oleh dokter spesialis reproduksi tanpa paksaan fisik.",
    highlight: "Pemantauan Siklus Progesteron",
  },
  {
    step: "03",
    icon: "pregnant_woman",
    category: "Maternitas Steril",
    title: "USG & Bersalin 24 Jam",
    description:
      "Monitoring ultrasonografi (USG 4D) berkala menghitung detak jantung fetus, evaluasi panggul via X-Ray digital, serta kesiapan fasilitas operasi caesar darurat 24 jam.",
    highlight: "Ruang Bersalin Bebas Patogen",
  },
  {
    step: "04",
    icon: "verified",
    category: "Legalitas & Proteksi",
    title: "Microchip & Pedigree",
    description:
      "Injeksi microchip ISO 11784/11785 resmi, buku vaksinasi perdana lengkap, sertifikat deworming, dan fasilitasi pendaftaran silsilah stambum resmi IKK (Anjing) / ICA (Kucing).",
    highlight: "Dokumen Stambum Sah Nasional",
  },
];

export const BREED_FILTER_OPTIONS: readonly SelectOption<BreedFilter>[] = [
  { value: "all", label: "Semua Ras" },
  { value: "canine", label: "Anjing Terpilih" },
  { value: "feline", label: "Kucing Terpilih" },
];

export const BREEDING_CANDIDATES: readonly BreedingCandidate[] = [
  {
    id: "valkyrie",
    species: "canine",
    role: "stud",
    certificationBadge: "IKK Champion Bloodline",
    name: "Valkyrie von Silverfrost",
    breedName: "Siberian Husky",
    breedDescription: "Siberian Husky • Agouti & White Coat",
    age: "3.2 Tahun",
    image: IMAGES.breedHusky,
    microchip: "982009102488120",
    geneticStatus: "Bebas Displasia Pinggul (OFA Good)",
    certificate: "IKK No: 04-B3981-S21",
  },
  {
    id: "duchess-bella",
    species: "feline",
    role: "dam",
    certificationBadge: "ICA International Grand",
    name: "Duchess Bella of Velvet",
    breedName: "British Shorthair",
    breedDescription: "British Shorthair (BSH) • Solid Lilac",
    age: "2.4 Tahun",
    image: IMAGES.breedBritishShorthair,
    microchip: "981098234710293",
    geneticStatus: "PKD Negatif & HCM Normal",
    certificate: "ICA/FIFe ID-294022-F",
  },
  {
    id: "barnaby",
    species: "canine",
    role: "stud",
    certificationBadge: "IKK Registered Champion",
    name: "Barnaby of Royal Crest",
    breedName: "Welsh Corgi Pembroke",
    breedDescription: "Welsh Corgi Pembroke • Red & White",
    age: "2.8 Tahun",
    image: IMAGES.breedCorgi,
    microchip: "985112003891402",
    geneticStatus: "DM Clear & vWD1 Normal",
    certificate: "IKK No: 01-A4810-C22",
  },
  {
    id: "celeste",
    species: "feline",
    role: "dam",
    certificationBadge: "ICA Pedigree Certified",
    name: "Celeste Blue Whisper",
    breedName: "Ragdoll",
    breedDescription: "Ragdoll • Seal Point Bicolor",
    age: "2.1 Tahun",
    image: IMAGES.breedRagdoll,
    microchip: "982001928374619",
    geneticStatus: "HCM Negatif & FeLV/FIV Non-Reaktif",
    certificate: "ICA-CFA-REG-84729",
  },
  {
    id: "snow-prince",
    species: "feline",
    role: "stud",
    certificationBadge: "ICA Champion Sire",
    name: "Snow Prince of Persia",
    breedName: "Persian Peaknose",
    breedDescription: "Persian Peaknose • Pure Solid White",
    age: "3.5 Tahun",
    image: IMAGES.breedPersian,
    microchip: "981099238475819",
    geneticStatus: "DNA PKD Clear (UCDavis Certified)",
    certificate: "ICA No: 02-P82910-K20",
  },
];

export const BREED_SELECT_OPTIONS: readonly SelectOption[] = [
  { value: "dog-corgi", label: "Anjing - Welsh Corgi" },
  { value: "dog-husky", label: "Anjing - Siberian Husky" },
  { value: "dog-poodle", label: "Anjing - Toy Poodle" },
  { value: "cat-bsh", label: "Kucing - British Shorthair" },
  { value: "cat-ragdoll", label: "Kucing - Ragdoll" },
  { value: "cat-persian", label: "Kucing - Persian Peaknose" },
  { value: "other", label: "Ras Lainnya..." },
];

export const GENDER_OPTIONS: readonly SelectOption[] = [
  { value: "jantan", label: "Jantan" },
  { value: "betina", label: "Betina" },
];

export const BREEDING_SERVICE_OPTIONS: readonly BreedingServiceOption[] = [
  {
    id: "genetic-screening",
    title: "Skrining Genetik Pra-Breeding",
    description: "Cek organ reproduksi, darah & swab penyakit menular",
    defaultChecked: true,
  },
  {
    id: "mating-facilitation",
    title: "Fasilitasi Pemacakan Medis / AI",
    description: "Inseminasi atau pendampingan pemacakan alami beradab",
    defaultChecked: true,
  },
  {
    id: "ultrasound-delivery",
    title: "Paket USG & Rawat Bersalin 24 Jam",
    description: "Kamar inap persalinan steril dengan incubator siaga",
    defaultChecked: false,
  },
  {
    id: "microchip-pedigree",
    title: "Penerbitan Microchip & Silsilah",
    description: "Pendaftaran resmi sertifikasi IKK/ICA untuk anakan",
    defaultChecked: false,
  },
];

export const BREEDING_FAQS: readonly FaqItem[] = [
  {
    question: "Apa yang membedakan Ethical Breeding di PetHouse dengan Puppy/Kitten Mill?",
    answer:
      "Puppy/Kitten Mill berfokus pada volume komersial tanpa memedulikan kesehatan indukan—menyebabkan perkawinan sedarah (inbreeding) berisiko tinggi dan eksploitasi siklus estrus. Di PetHouse, setiap indukan dibatasi maksimal melahirkan 1 kali dalam setahun, wajib lulus uji DNA bebas kelainan kongenital, dan ditempatkan pada hunian berstandar medis dengan nutrisi klinis terpadu.",
  },
  {
    question: "Berapa usia minimal dan maksimal seekor indukan betina boleh dibiakkan?",
    answer:
      "Sesuai regulasi medis PDHI dan etika pembiakan internasional, anjing dan kucing betina baru boleh dibiakkan saat mencapai kematangan panggul dan siklus birahi kedua/ketiga (minimal usia 18 bulan untuk anjing ras sedang/besar, 12 bulan untuk kucing ras). Batas usia maksimal pensiun reproduksi adalah 5-6 tahun, di mana indukan wajib disterilisasi demi mencegah tumor mamae dan pyometra.",
  },
  {
    question: "Mengapa skrining genetik dan uji Brucellosis / FeLV-FIV menjadi syarat wajib?",
    answer:
      "Penyakit menular reproduksi seperti Canine Brucellosis pada anjing tidak hanya mematikan embrio, tetapi juga bersifat zoonosis (menular ke manusia). Sementara FIV dan FeLV pada kucing dapat menular vertikal ke anak kucing. Uji genetik memastikan anakan tidak menderita kelumpuhan dini akibat Degenerative Myelopathy atau gagal ginjal turunan PKD.",
  },
  {
    question: "Bagaimana proses pendaftaran Stambum / Pedigree resmi anakan yang baru lahir?",
    answer:
      "PetHouse mengurus administrasi pelaporan kelahiran resmi ke IKK (Perkin) untuk anjing atau ICA/FIFe/CFA untuk kucing. Tim kami melakukan pemasangan microchip identitas bersertifikat internasional dan pemeriksaan fisik lengkap saat anakan berusia 6-8 minggu sebelum sertifikat silsilah diserahkan kepada pemilik.",
  },
];
