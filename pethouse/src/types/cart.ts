import type { ImageAsset } from "./common";

export interface CartItem {
  readonly id: string;
  readonly name: string;
  readonly subtitle: string;
  readonly image: ImageAsset;
  readonly unitPrice: number;
  readonly quantity: number;
}

export type CartItemInput = Omit<CartItem, "quantity">;

export type VoucherType = "percent" | "free-shipping";

export interface Voucher {
  readonly code: string;
  readonly description: string;
  readonly type: VoucherType;
  /** Persentase diskon; diabaikan untuk `free-shipping`. */
  readonly value: number;
}

export type ShippingMethodId = "instant" | "regular";

export interface ShippingMethod {
  readonly id: ShippingMethodId;
  readonly label: string;
  readonly estimate: string;
  readonly note: string;
  readonly icon: string;
  readonly fee: number;
  /** Gratis jika subtotal mencapai batas gratis ongkir. */
  readonly freeAboveThreshold: boolean;
}

export type PaymentMethodId = "bank-transfer" | "e-wallet" | "cash-on-delivery";

export interface PaymentMethod {
  readonly id: PaymentMethodId;
  readonly label: string;
  readonly description: string;
  readonly icon: string;
}

export interface OrderSummary {
  readonly subtotal: number;
  readonly discount: number;
  /** `null` = belum dipilih (halaman keranjang). */
  readonly shippingFee: number | null;
  readonly total: number;
}
