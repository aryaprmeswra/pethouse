import type { LegalDocument } from "@/types";

export const TERMS_DOCUMENT: LegalDocument = {
  eyebrow: "Dokumen Layanan",
  icon: "gavel",
  title: "Syarat & Ketentuan Rawat Inap",
  lastUpdated: "28 Oktober 2025",
  intro:
    "Ketentuan berikut berlaku untuk seluruh layanan rawat inap, pet hotel, dan penitipan harian di PetHouse. Dengan menyerahkan hewan peliharaan untuk dirawat, pemilik dianggap telah membaca dan menyetujui ketentuan ini.",
  sections: [
    {
      id: "ruang-lingkup",
      heading: "Ruang Lingkup Layanan",
      paragraphs: [
        "Layanan rawat inap meliputi perawatan medis di bawah pengawasan dokter hewan, sedangkan layanan pet hotel dan daycare meliputi penitipan dengan pengawasan perawat hewan terlatih.",
        "Rincian paket, fasilitas, dan biaya mengikuti informasi yang tertera pada saat reservasi dikonfirmasi.",
      ],
    },
    {
      id: "persyaratan-kesehatan",
      heading: "Persyaratan Kesehatan Hewan",
      paragraphs: [
        "Demi keselamatan seluruh hewan yang dirawat, PetHouse berhak memeriksa kondisi hewan saat kedatangan dan menolak atau menunda penerimaan apabila ditemukan tanda penyakit menular.",
      ],
      bullets: [
        "Vaksinasi dasar hewan harus masih berlaku dan dibuktikan dengan buku vaksin",
        "Hewan bebas dari kutu, jamur, dan penyakit menular pada saat check-in",
        "Pemilik wajib menyampaikan riwayat alergi, penyakit, dan obat yang sedang dikonsumsi",
      ],
    },
    {
      id: "check-in-check-out",
      heading: "Check-in, Check-out & Biaya",
      paragraphs: [
        "Waktu check-in dan check-out mengikuti jadwal yang disepakati saat reservasi. Keterlambatan penjemputan dapat dikenakan biaya tambahan sesuai tarif harian.",
        "Biaya layanan dihitung berdasarkan paket yang dipilih. Tindakan medis tambahan di luar paket akan dikomunikasikan terlebih dahulu kepada pemilik.",
      ],
    },
    {
      id: "pengawasan-fasilitas",
      heading: "Pengawasan & Fasilitas",
      paragraphs: [
        "Hewan ditempatkan pada ruangan yang sesuai dengan jenis dan kebutuhannya. Pemilik dapat memperoleh laporan perkembangan sesuai fasilitas pada paket yang dipilih, misalnya akses CCTV atau laporan foto dan video.",
      ],
    },
    {
      id: "kondisi-darurat",
      heading: "Kondisi Darurat Medis",
      paragraphs: [
        "Apabila hewan mengalami kondisi darurat selama perawatan, dokter jaga berhak melakukan tindakan penyelamatan yang diperlukan. PetHouse akan berupaya menghubungi pemilik secepat mungkin melalui nomor yang terdaftar.",
        "Pemilik wajib memastikan nomor kontak yang diberikan aktif dan dapat dihubungi selama hewan berada dalam perawatan.",
      ],
    },
    {
      id: "barang-bawaan",
      heading: "Barang Bawaan",
      paragraphs: [
        "Pemilik dianjurkan membawa pakan yang biasa dikonsumsi serta barang pribadi hewan. PetHouse akan menjaga barang tersebut dengan baik, namun tidak bertanggung jawab atas kerusakan wajar akibat pemakaian oleh hewan.",
      ],
    },
    {
      id: "pembatalan",
      heading: "Pembatalan & Perubahan Jadwal",
      paragraphs: [
        "Perubahan atau pembatalan jadwal dapat diajukan melalui akun pelanggan atau tim layanan pelanggan. Pengajuan sebaiknya dilakukan sedini mungkin agar slot dapat dialokasikan kepada pelanggan lain.",
      ],
    },
    {
      id: "tanggung-jawab",
      heading: "Batas Tanggung Jawab",
      paragraphs: [
        "PetHouse berkomitmen memberikan perawatan terbaik sesuai standar profesi. Namun, kondisi kesehatan hewan dapat berubah di luar kendali, terutama pada hewan dengan penyakit penyerta atau usia lanjut. Hal ini akan dikomunikasikan secara terbuka kepada pemilik.",
      ],
    },
  ],
};

export const MEDICAL_RECORD_POLICY_DOCUMENT: LegalDocument = {
  eyebrow: "Privasi & Data",
  icon: "medical_information",
  title: "Kebijakan Rekam Medis",
  lastUpdated: "28 Oktober 2025",
  intro:
    "Kebijakan ini menjelaskan bagaimana PetHouse mencatat, menyimpan, dan melindungi rekam medis hewan serta data pemiliknya. Kami memperlakukan setiap data sebagai informasi yang harus dijaga kerahasiaannya.",
  sections: [
    {
      id: "data-yang-dicatat",
      heading: "Data yang Kami Catat",
      paragraphs: ["Untuk memberikan layanan yang tepat, kami mencatat informasi berikut."],
      bullets: [
        "Identitas hewan: nama, spesies, ras, usia, berat badan, dan nomor microchip bila ada",
        "Riwayat kesehatan: vaksinasi, diagnosis, tindakan, hasil laboratorium, dan resep",
        "Data pemilik: nama, nomor telepon, email, dan alamat untuk keperluan layanan",
      ],
    },
    {
      id: "tujuan-penggunaan",
      heading: "Tujuan Penggunaan Data",
      paragraphs: [
        "Data digunakan untuk menegakkan diagnosis, menentukan tindakan, mengirim pengingat vaksinasi dan jadwal kunjungan, serta memproses transaksi. Kami tidak menjual data pelanggan kepada pihak mana pun.",
      ],
    },
    {
      id: "penyimpanan-keamanan",
      heading: "Penyimpanan & Keamanan",
      paragraphs: [
        "Rekam medis disimpan pada sistem yang akses penggunanya dibatasi sesuai peran. Hanya tenaga medis dan staf yang berkepentingan yang dapat melihat data terkait layanan yang sedang berjalan.",
      ],
    },
    {
      id: "hak-pemilik",
      heading: "Hak Pemilik Hewan",
      paragraphs: ["Pemilik berhak atas hal-hal berikut terkait rekam medis hewannya."],
      bullets: [
        "Mengakses dan meminta salinan rekam medis hewan peliharaan",
        "Meminta koreksi apabila terdapat data yang tidak akurat",
        "Menanyakan bagaimana data digunakan melalui tim layanan pelanggan",
      ],
    },
    {
      id: "berbagi-data",
      heading: "Berbagi Data dengan Pihak Lain",
      paragraphs: [
        "Rekam medis hanya dibagikan kepada dokter hewan atau fasilitas lain atas persetujuan pemilik, misalnya untuk keperluan rujukan. Data juga dapat diungkapkan bila diwajibkan oleh ketentuan peraturan perundang-undangan yang berlaku.",
      ],
    },
    {
      id: "masa-penyimpanan",
      heading: "Masa Penyimpanan",
      paragraphs: [
        "Rekam medis disimpan selama diperlukan untuk kepentingan perawatan hewan dan sesuai dengan ketentuan yang berlaku. Setelah tidak diperlukan, data akan dihapus atau dianonimkan secara aman.",
      ],
    },
  ],
};
