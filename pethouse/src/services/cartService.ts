import { api } from '@/utils/api';

export interface CartItemDto {
  productId: string;
  quantity: number;
}

export interface CheckoutInput {
  addressId: string;
  shippingMethod: 'standard' | 'express' | 'instant';
  paymentMethod: 'bank_transfer' | 'e_wallet' | 'credit_card';
}

export async function fetchCartItems() {
  return api.get('/cart');
}

export async function addToCart(productId: string, quantity: number = 1) {
  return api.post('/cart/items', { productId, quantity });
}

export async function updateCartItem(productId: string, quantity: number) {
  return api.patch(`/cart/items/${productId}`, { quantity });
}

export async function removeFromCart(productId: string) {
  return api.delete(`/cart/items/${productId}`);
}

export async function clearCart() {
  return api.delete('/cart');
}

export async function processCheckout(data: CheckoutInput) {
  return api.post('/orders', data);
}
