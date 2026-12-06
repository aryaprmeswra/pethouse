import { api } from "@/utils/api";

export interface ServiceCategoryDto {
  id: string;
  tabLabel: string;
  tabIcon: string;
  title: string;
  subtitle: string;
  categoryName: string;
  badge: string;
  specialistRole: string;
}

export interface ServicePackageDto {
  id: string;
  slug: string;
  name: string;
  price: number;
  priceUnit: string | null;
  durationLabel: string;
  description: string;
  isGeneralConsult: boolean;
  features: string[];
}

export interface DoctorDto {
  id: string;
  name: string;
  title: string;
  roleDescription: string | null;
  rating: number | null;
  ratingCountLabel: string | null;
  avatarUrl: string | null;
}

export interface SlotDto {
  id: string;
  slotDate: string;
  slotTime: string;
  capacity: number;
  remaining: number;
}

export interface BookingDto {
  id: string;
  bookingCode: string;
  petName: string;
  serviceCategoryId: string;
  packageName: string;
  priceAtBooking: number;
  doctorName: string;
  slotDate: string;
  slotTime: string;
  mode: string;
  isPackageAuto: boolean;
  isScheduleAuto: boolean;
  notes: string;
  status: string;
  createdAt: Date;
}

export async function fetchClinicCategories() {
  return api.get<{ categories: ServiceCategoryDto[] }>("/clinic/categories");
}

export async function fetchClinicCategory(categoryId: string) {
  return api.get<{ category: ServiceCategoryDto }>(`/clinic/categories/${categoryId}`);
}

export async function fetchClinicPackages(categoryId: string) {
  // Support both GET /clinic/categories/:categoryId/packages and fallback
  try {
    return await api.get<{ packages: ServicePackageDto[] }>(`/clinic/categories/${categoryId}/packages`);
  } catch (err) {
    return await api.get<{ packages: ServicePackageDto[] }>("/clinic/packages", { categoryId });
  }
}

export async function fetchClinicDoctors(categoryId: string) {
  try {
    return await api.get<{ doctors: DoctorDto[] }>(`/clinic/categories/${categoryId}/doctors`);
  } catch (err) {
    return await api.get<{ doctors: DoctorDto[] }>("/clinic/doctors", { categoryId });
  }
}

export async function fetchEarliestClinicSlot(categoryId: string) {
  return api.get<{ slot: SlotDto }>(`/clinic/categories/${categoryId}/earliest-slot`);
}

export async function fetchClinicSlots(categoryId: string, date: string, doctorId?: string, petId?: string) {
  const params: Record<string, string> = { date };
  if (doctorId) params.doctorId = doctorId;
  if (petId) params.petId = petId;
  try {
    return await api.get<{ slots: SlotDto[] }>(`/clinic/categories/${categoryId}/slots`, params);
  } catch (err) {
    return await api.get<{ slots: SlotDto[] }>("/clinic/slots", { categoryId, ...params });
  }
}

export async function fetchClinicBookings() {
  return api.get<{ bookings: BookingDto[] }>("/clinic/bookings");
}

export async function fetchClinicBookingById(bookingId: string) {
  return api.get<{ booking: BookingDto }>(`/clinic/bookings/${bookingId}`);
}

export async function payClinicDeposit(bookingId: string) {
  return api.post<{ status: string; bookingCode: string }>(`/clinic/bookings/${bookingId}/deposit`, {});
}

export async function cancelClinicBooking(bookingId: string) {
  return api.post<{ booking: { id: string; bookingCode: string; status: string } }>(`/clinic/bookings/${bookingId}/cancel`, {});
}

export async function createClinicBooking(payload: {
  petId: string;
  serviceCategoryId: string;
  servicePackageId: string;
  doctorId?: string;
  slotId: string;
  mode: "fast" | "scheduled";
  isPackageAuto: boolean;
  isScheduleAuto: boolean;
  notes?: string;
  checkInDate?: string;
  checkOutDate?: string;
}) {
  return api.post<{ booking: BookingDto }>("/clinic/bookings", payload);
}