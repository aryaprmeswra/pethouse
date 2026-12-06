import { api } from "@/utils/api";

export async function fetchBreedingProfiles(gender?: "jantan" | "betina") {
  return api.get("/breeding/profiles", gender ? { gender } : undefined);
}

export async function fetchBreedingProfile(profileId: string) {
  return api.get(`/breeding/profiles/${profileId}`);
}

export async function createBreedingProfile(payload: {
  petId: string;
  gender: "jantan" | "betina";
  isPedigreeCertified?: boolean;
  certificateNumber?: string;
  studFee?: number;
  description?: string;
  photoUrl?: string;
}) {
  return api.post("/breeding/profiles", payload);
}

export async function createBreedingRequest(payload: {
  requesterProfileId: string;
  targetProfileId: string;
  message?: string;
  requestedDate?: string;
  requestedEndDate?: string;
}) {
  return api.post("/breeding/requests", payload);
}

export function respondToBreedingRequest(requestId: string, decision: "accepted" | "declined") {
  return api.patch(`/breeding/requests/${requestId}`, { status: decision });
}

export interface BreedingRequestDto {
  id: string;
  message: string;
  status: string;
  requestedDate?: string;
  requestedEndDate?: string;
  createdAt?: string;
  requesterName?: string;
  requesterPhone?: string;
}

export function fetchBreedingRequests() {
  return api.get<{ requests: BreedingRequestDto[] }>("/breeding/requests");
}
