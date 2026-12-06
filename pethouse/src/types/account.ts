import type { ImageAsset } from "./common";

export type ReservationStatus = "upcoming" | "completed" | "cancelled";

export interface ReservationRecord {
  readonly id: string;
  readonly code: string;
  readonly petName: string;
  readonly serviceLabel: string;
  readonly packageName: string;
  readonly scheduleLabel: string;
  readonly specialistName: string;
  readonly price: number;
  readonly status: ReservationStatus;
}

export type OrderStatus = "processing" | "shipped" | "delivered";

export interface OrderLine {
  readonly name: string;
  readonly quantity: number;
}

export interface OrderRecord {
  readonly id: string;
  readonly code: string;
  readonly dateLabel: string;
  readonly status: OrderStatus;
  readonly lines: readonly OrderLine[];
  readonly total: number;
}

export interface UserProfile {
  readonly fullName: string;
  readonly email: string;
  readonly phone: string;
  readonly address: string;
  readonly memberSince: string;
  readonly membershipLabel: string;
  /** Foto profil pengguna. Kosong = tampilkan ikon profil default. */
  readonly avatar?: ImageAsset;
}
