import { api } from "@/utils/api";

export interface CashierTicket {
  id: string;
  bookingCode: string;
  petName: string;
  ownerName: string;
  serviceName: string;
  scheduledAt: string;
  estimatedTotal: number;
  depositPaid: number;
  depositStatus: "unpaid" | "pending" | "paid" | "forfeited";
  settlementStatus: "unpaid" | "paid";
  finalAmount: number | null;
  status: "pending" | "confirmed" | "in_progress" | "completed" | "paid" | "cancelled" | "expired";
}

export function fetchCashierTickets() {
  return api.get<{ tickets: CashierTicket[] }>("/cashier/tickets");
}

export function updateCashierTicket(id: string, status: CashierTicket["status"], finalAmount?: number) {
  return api.patch<{ ticket: CashierTicket }>(`/cashier/tickets/${id}`, { status, finalAmount });
}
