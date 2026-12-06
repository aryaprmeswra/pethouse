import { api } from '@/utils/api';

export interface CheckoutRequest {
  addressId: string;
  shippingMethod: 'standard' | 'express' | 'instant';
  paymentMethod: 'bank_transfer' | 'e_wallet' | 'credit_card';
}

export interface OrderItemDto {
  productId: string | null;
  name: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
}

export interface OrderDto {
  id: string;
  orderCode: string;
  recipientName: string;
  recipientPhone: string;
  shippingAddress: string;
  paymentMethod: string;
  subtotal: number;
  shippingFee: number;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItemDto[];
}

export async function processCheckout(data: CheckoutRequest) {
  return api.post('/orders', data);
}

export async function fetchOrders() {
  return api.get<{ orders: OrderDto[] }>('/orders');
}

export async function fetchOrderDetails(orderId: string) {
  return api.get<{ order: OrderDto }>(`/orders/${orderId}`);
}
