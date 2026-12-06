import { MAX_ITEM_QUANTITY } from "@/constants/commerce";
import type { CartItem, CartItemInput } from "@/types";

export function clampQuantity(quantity: number): number {
  return Math.min(Math.max(Math.floor(quantity), 1), MAX_ITEM_QUANTITY);
}

/** Menambah item baru, atau menambah jumlah bila produk sudah ada di keranjang. */
export function addCartItem(
  items: readonly CartItem[],
  input: CartItemInput,
  quantity: number,
): CartItem[] {
  const existing = items.find((item) => item.id === input.id);
  if (!existing) return [...items, { ...input, quantity: clampQuantity(quantity) }];

  return items.map((item) =>
    item.id === input.id ? { ...item, quantity: clampQuantity(item.quantity + quantity) } : item,
  );
}

export function setCartItemQuantity(
  items: readonly CartItem[],
  itemId: string,
  quantity: number,
): CartItem[] {
  return items.map((item) => (item.id === itemId ? { ...item, quantity: clampQuantity(quantity) } : item));
}

export function removeCartItem(items: readonly CartItem[], itemId: string): CartItem[] {
  return items.filter((item) => item.id !== itemId);
}

export function countCartItems(items: readonly CartItem[]): number {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function sumCartSubtotal(items: readonly CartItem[]): number {
  return items.reduce((total, item) => total + item.unitPrice * item.quantity, 0);
}
