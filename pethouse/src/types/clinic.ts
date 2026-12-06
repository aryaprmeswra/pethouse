import type { ImageAsset } from "./common";

export type ServiceType = "klinik" | "grooming" | "boarding";

export type PetRecordStatus = "healthy" | "due" | "new";

export interface ServicePackage {
  readonly id: string;
  readonly name: string;
  readonly price: number;
  /** Akhiran harga, mis. "/ malam". */
  readonly priceUnit?: string;
  readonly duration: string;
  readonly description: string;
  readonly features: readonly string[];
}

export interface Specialist {
  readonly id: string;
  readonly name: string;
  readonly role: string;
  readonly ratingLabel: string;
  readonly avatar?: ImageAsset;
}

export interface ServiceCategory {
  readonly type: ServiceType;
  readonly tabLabel: string;
  readonly tabIcon: string;
  readonly title: string;
  readonly subtitle: string;
  readonly categoryName: string;
  readonly badge: string;
  readonly specialistRole: string;
  readonly specialists: readonly Specialist[];
  readonly packages: readonly ServicePackage[];
}

export interface PetProfile {
  readonly id: string;
  readonly name: string;
  readonly breed: string;
  readonly speciesLabel: string;
  readonly weightLabel: string;
  readonly recordLabel: string;
  readonly recordStatus: PetRecordStatus;
  readonly avatar?: ImageAsset;
}

export interface DateOption {
  readonly id: string;
  readonly weekday: string;
  readonly day: string;
  readonly month: string;
  readonly label: string;
}

export interface TimeSlot {
  readonly time: string;
  readonly available: boolean;
}

/**
 * "fast"      : Konsultasi Cepat — tidak perlu tahu masalahnya, sistem memilihkan jadwal &
 *               dokter tercepat secara otomatis. Khusus kategori klinik.
 * "scheduled" : Reservasi terjadwal biasa — pengguna memilih paket/tindakan spesifik,
 *               tanggal, jam, dan dokter secara manual. Dipakai grooming, boarding, dan
 *               klinik ketika pengguna sudah tahu kebutuhan spesifiknya (vaksin, gigi, dll).
 * null        : Khusus klinik sebelum pengguna memilih salah satu di atas (tampilkan fork).
 */
export type BookingMode = "fast" | "scheduled" | null;

export interface BookingSelection {
  readonly serviceType: ServiceType;
  readonly mode: BookingMode;
  /** null = belum dikonfirmasi pengguna (wajib diisi eksplisit bila hewan terdaftar > 1). */
  readonly petId: string | null;
  readonly packageId: string;
  readonly dateId: string;
  readonly time: string;
  readonly specialistId: string;
  readonly notes: string;
  /** true selama paket/tindakan masih nilai bawaan sistem (belum pernah dipilih sendiri oleh pengguna). */
  readonly isPackageAuto: boolean;
  /**
   * true selama jadwal & dokter masih nilai bawaan sistem (belum pernah disentuh pengguna).
   * Dipakai UI untuk menandai baris sebagai "Otomatis" vs "Dikonfirmasi".
   */
  readonly isScheduleAuto: boolean;
}

export interface NewPetInput {
  readonly name: string;
  readonly breed: string;
  readonly weight: string;
  readonly age: string;
}
