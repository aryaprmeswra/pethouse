import { api } from "@/utils/api";

export interface UpdateProfilePayload {
  readonly fullName?: string;
  readonly email?: string;
  readonly phone?: string;
  readonly address?: string;
}

export interface UserProfileResponse {
  readonly id: string;
  readonly name: string;
  readonly email: string;
  readonly phone: string | null;
  readonly address?: string | null;
  readonly avatarUrl?: string | null;
  readonly loyaltyPoints?: number;
  readonly memberTier?: string;
  readonly role?: string;
  readonly createdAt?: string;
}

export async function updateProfile(data: UpdateProfilePayload) {
  return api.patch<{ user: UserProfileResponse }>("/users/me", data);
}

export async function fetchUserProfile() {
  return api.get<{ user: UserProfileResponse }>("/users/me");
}
