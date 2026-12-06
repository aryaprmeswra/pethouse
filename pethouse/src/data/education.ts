import type { ArticleCategory, EducationArticle } from "@/types";

export interface ArticleCategoryOption {
  readonly value: ArticleCategory | "all";
  readonly label: string;
  readonly icon: string;
}

export const ARTICLE_CATEGORY_OPTIONS: readonly ArticleCategoryOption[] = [
  { value: "all", label: "Semua Topik", icon: "grid_view" },
  { value: "health", label: "Kesehatan", icon: "vaccines" },
  { value: "nutrition", label: "Nutrisi", icon: "restaurant" },
  { value: "grooming", label: "Perawatan", icon: "content_cut" },
  { value: "emergency", label: "Darurat", icon: "emergency" },
  { value: "boarding", label: "Penitipan", icon: "apartment" },
  { value: "breeding", label: "Breeding", icon: "pets" },
];

export const EDUCATION_ARTICLES: readonly EducationArticle[] = [
  {
    id: "jadwal-vaksinasi-dasar",
    category: "health",
    icon: "vaccines",
    title: "Memahami Jadwal Vaksinasi Dasar Kucing & Anjing",
    summary: "Mengapa vaksinasi berkala penting dan kapan sebaiknya anabul mulai divaksin.",
    readingMinutes: 4,
    paragraphs: [
      "Vaksinasi membantu tubuh hewan mengenali dan melawan penyakit menular berbahaya sebelum benar-benar terpapar. Anak kucing dan anak anjing umumnya mulai mendapat vaksin inti saat masih berusia beberapa minggu, kemudian diulang beberapa kali hingga kekebalannya terbentuk dengan baik.",
      "Setelah rangkaian awal selesai, vaksin penguat (booster) diberikan secara berkala. Jenis vaksin, jumlah dosis, dan jarak antar suntikan bergantung pada usia, riwayat kesehatan, serta lingkungan tempat anabul tinggal, sehingga jadwal terbaik selalu ditentukan oleh dokter hewan.",
      "Pastikan anabul dalam kondisi sehat saat divaksin. Dokter akan memeriksa suhu tubuh, nafsu makan, dan kondisi umum sebelum tindakan dilakukan.",
    ],
    keyPoints: [
      "Simpan buku vaksin dan bawa setiap kali berkunjung ke klinik",
      "Jangan menunda booster karena jadwal dapat bergeser",
      "Beri tahu dokter bila anabul pernah mengalami reaksi setelah vaksin",
      "Amati anabul selama 24 jam setelah vaksinasi",
    ],
  },
  {
    id: "tanda-darurat",
    category: "emergency",
    icon: "emergency",
    title: "Mengenali Tanda Darurat pada Hewan Peliharaan",
    summary: "Kondisi yang tidak boleh ditunda dan perlu segera dibawa ke dokter hewan.",
    readingMinutes: 3,
    paragraphs: [
      "Hewan sering menyembunyikan rasa sakit, sehingga perubahan perilaku yang tiba-tiba patut diwaspadai. Beberapa kondisi memerlukan penanganan segera, tanpa menunggu gejala membaik dengan sendirinya.",
      "Bila Anda ragu apakah kondisi anabul tergolong darurat, lebih aman menghubungi klinik terlebih dahulu. Tim triage dapat membantu menilai tingkat urgensi dan menyiapkan penanganan sebelum Anda tiba.",
    ],
    keyPoints: [
      "Sulit bernapas, napas terengah-engah, atau gusi tampak pucat/kebiruan",
      "Muntah atau diare terus-menerus, terutama disertai lemas",
      "Tidak dapat buang air kecil atau tampak kesakitan saat mencoba",
      "Kejang, pingsan, atau kelumpuhan mendadak",
      "Trauma akibat jatuh atau kecelakaan, serta dugaan keracunan",
    ],
  },
  {
    id: "memilih-pakan",
    category: "nutrition",
    icon: "restaurant",
    title: "Memilih Pakan yang Sesuai Usia dan Kondisi",
    summary: "Panduan umum membaca kebutuhan nutrisi anabul di tiap tahap kehidupan.",
    readingMinutes: 5,
    paragraphs: [
      "Kebutuhan nutrisi hewan berubah seiring usia. Anak kucing dan anak anjing membutuhkan pakan pertumbuhan dengan energi dan mineral yang lebih tinggi, sedangkan hewan dewasa memerlukan pakan pemeliharaan, dan hewan senior sering membutuhkan formula yang lebih ringan bagi sendi serta organ dalam.",
      "Hewan dengan kondisi khusus, misalnya sensitif pencernaan, alergi makanan, gangguan saluran kemih, atau berat badan berlebih, biasanya memerlukan pakan terapeutik. Pakan jenis ini sebaiknya dipilih berdasarkan saran dokter hewan, bukan hanya mengikuti tren.",
      "Saat berganti pakan, lakukan secara bertahap selama beberapa hari dengan mencampur pakan lama dan baru agar pencernaan beradaptasi.",
    ],
    keyPoints: [
      "Pilih pakan sesuai usia, ukuran ras, dan tingkat aktivitas",
      "Ikuti takaran pada kemasan lalu sesuaikan dengan kondisi tubuh anabul",
      "Pastikan air minum bersih selalu tersedia",
      "Konsultasikan pakan terapeutik dengan dokter hewan",
    ],
  },
  {
    id: "persiapan-pet-hotel",
    category: "boarding",
    icon: "apartment",
    title: "Persiapan Menitipkan Anabul di Pet Hotel",
    summary: "Daftar persiapan agar anabul nyaman dan aman selama Anda bepergian.",
    readingMinutes: 3,
    paragraphs: [
      "Perubahan lingkungan dapat membuat sebagian hewan stres. Persiapan yang baik membantu anabul beradaptasi lebih cepat dan memudahkan tim perawat menjaga rutinitasnya.",
      "Pastikan vaksinasi anabul masih berlaku dan informasikan kebiasaan makan, obat rutin, serta temperamennya sejak awal. Semakin lengkap informasinya, semakin mudah tim menyesuaikan perawatan harian.",
    ],
    keyPoints: [
      "Bawa buku vaksin dan catatan obat yang sedang dikonsumsi",
      "Sertakan pakan yang biasa dimakan untuk menghindari gangguan pencernaan",
      "Bawa selimut atau mainan yang berbau akrab",
      "Tinggalkan nomor kontak yang mudah dihubungi selama Anda pergi",
    ],
  },
  {
    id: "perawatan-bulu-kulit",
    category: "grooming",
    icon: "content_cut",
    title: "Perawatan Bulu dan Kulit di Rumah",
    summary: "Kebiasaan sederhana untuk menjaga bulu tetap sehat dan kulit bebas masalah.",
    readingMinutes: 4,
    paragraphs: [
      "Menyisir bulu secara rutin membantu membuang bulu rontok, mencegah gimbal, dan memberi kesempatan Anda memeriksa kondisi kulit. Frekuensinya bergantung pada jenis bulu; ras berbulu panjang umumnya membutuhkan perawatan lebih sering.",
      "Gunakan sampo khusus hewan karena pH kulit hewan berbeda dengan manusia. Bila anabul sering menggaruk, muncul kemerahan, rontok berlebihan, atau bau tidak sedap, sebaiknya periksakan ke dokter hewan untuk mengetahui penyebabnya.",
    ],
    keyPoints: [
      "Sisir bulu secara teratur sesuai jenis bulu",
      "Hindari sampo manusia untuk hewan peliharaan",
      "Keringkan bulu hingga benar-benar kering setelah mandi",
      "Periksa kulit, telinga, dan kuku secara berkala",
    ],
  },
  {
    id: "breeding-bertanggung-jawab",
    category: "breeding",
    icon: "pets",
    title: "Memahami Pembiakan yang Bertanggung Jawab",
    summary: "Hal-hal yang perlu dipertimbangkan sebelum merencanakan pembiakan anabul.",
    readingMinutes: 5,
    paragraphs: [
      "Pembiakan yang bertanggung jawab mengutamakan kesehatan dan kesejahteraan indukan serta anakan, bukan jumlah keturunan. Indukan sebaiknya sudah cukup dewasa, sehat secara menyeluruh, dan melalui pemeriksaan sebelum dikawinkan.",
      "Pemeriksaan umumnya mencakup kondisi organ reproduksi, tes penyakit menular, serta skrining kelainan genetik sesuai ras. Dokter spesialis reproduksi dapat membantu menentukan waktu yang tepat dan memantau kehamilan.",
      "Siapkan pula rencana untuk anakan, mulai dari perawatan awal, vaksinasi, hingga pencarian pemilik baru yang siap bertanggung jawab.",
    ],
    keyPoints: [
      "Lakukan skrining kesehatan dan genetik sebelum pemacakan",
      "Batasi frekuensi kelahiran demi kesehatan indukan",
      "Pantau kehamilan bersama dokter hewan",
      "Pastikan anakan mendapat vaksinasi dan dokumen yang sesuai",
    ],
  },
];
