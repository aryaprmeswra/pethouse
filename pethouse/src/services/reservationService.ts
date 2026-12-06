import { api } from "@/utils/api";

export interface QuickReservationPayload {
  ownerName: string;
  whatsapp: string;
  petName: string;
  species: string;
  service: string;
  branch: string;
  visitDate: string;
  notes?: string;
}

export interface QuickReservationResponse {
  reservation: { id: string; reservationCode: string; status: string; estimatedMin: number; estimatedMax: number; depositAmount: number };
  payment?: { paymentUrl?: string; status: string };
}

export function createQuickReservation(payload: QuickReservationPayload) {
  return api.post<QuickReservationResponse>("/reservations/quick", payload);
}

export function payReservationDeposit(reservationId: string) {
  return api.post<{ paymentUrl?: string; status: string }>(`/reservations/${reservationId}/deposit`, {});
}
