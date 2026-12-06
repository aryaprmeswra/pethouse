import { FREE_SHIPPING_THRESHOLD } from "@/constants/commerce";
import type {
  CartItemInput,
  CatalogProduct,
  FlashSaleProduct,
  OrderSummary,
  ShippingMethod,
  Voucher,
} from "@/types";

export function catalogProductToCartItem(product: CatalogProduct): CartItemInput {
  return {
    id: product.id,
    name: product.name,
    subtitle: product.brandLabel,
    image: product.image,
    unitPrice: product.price,
  };
}

export function flashSaleProductToCartItem(product: FlashSaleProduct): CartItemInput {
  return {
    id: product.id,
    name: product.name,
    subtitle: product.tagline,
    image: product.image,
    unitPrice: product.price,
  };
}

export function calculateDiscount(subtotal: number, voucher: Voucher | null): number {
  if (!voucher || voucher.type !== "percent") return 0;
  return Math.round((subtotal * voucher.value) / 100);
}

/** Ongkir efektif setelah promo gratis ongkir & voucher diperhitungkan. */
export function getShippingFee(
  method: ShippingMethod,
  subtotal: number,
  voucher: Voucher | null,
): number {
  if (voucher?.type === "free-shipping") return 0;
  if (method.freeAboveThreshold && subtotal >= FREE_SHIPPING_THRESHOLD) return 0;
  return method.fee;
}

export function calculateOrderSummary(
  subtotal: number,
  voucher: Voucher | null,
  shippingFee: number | null,
): OrderSummary {
  const discount = calculateDiscount(subtotal, voucher);
  const total = Math.max(subtotal - discount + (shippingFee ?? 0), 0);
  return { subtotal, discount, shippingFee, total };
}
