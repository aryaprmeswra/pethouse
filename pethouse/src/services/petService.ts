import { api } from '@/utils/api';
import type { PetProfile } from '@/types';

export interface PetDto {
  id: string;
  name: string;
  breed: string;
  species: string;
  weight: number;
  birthDate?: string;
  avatarUrl?: string;
  healthStatus?: string;
  lastVaccinationDate?: string;
  createdAt: Date;
  updatedAt: Date;
}

export async function fetchMyPets() {
  return api.get<{ pets: PetDto[] }>('/pets');
}

export async function fetchPets() {
  return fetchMyPets();
}

export async function fetchMyPetById(petId: string) {
  return api.get<{ pet: PetDto }>(`/pets/${petId}`);
}

export async function createPet(payload: {
  name: string;
  breed: string;
  speciesLabel: string;
  weightLabel?: string;
  recordLabel?: string;
  recordStatus?: 'healthy' | 'due' | 'new';
  avatarUrl?: string;
}) {
  return api.post<{ pet: PetDto }>('/pets', payload);
}

export async function updatePet(petId: string, payload: {
  name?: string;
  breed?: string;
  species?: string;
  speciesLabel?: string;
  weight?: number;
  weightLabel?: string;
  birthDate?: string;
  avatarUrl?: string;
  healthStatus?: string;
  lastVaccinationDate?: string;
  recordLabel?: string;
  recordStatus?: 'healthy' | 'due' | 'new';
}) {
  return api.patch<{ pet: PetDto }>(`/pets/${petId}`, payload);
}

export async function deletePet(petId: string) {
  return api.delete<void>(`/pets/${petId}`);
}

/**
 * Transform backend PetDto to frontend PetProfile format
 */
export function transformToPetProfile(pet: PetDto): PetProfile {
  // Determine record status based on health status and vaccination
  let recordStatus: "healthy" | "due" | "new" = "healthy";
  if (pet.healthStatus === "due" || (pet.lastVaccinationDate && isVaccinationDue(pet.lastVaccinationDate))) {
    recordStatus = "due";
  } else if (!pet.lastVaccinationDate) {
    recordStatus = "new";
  }

  return {
    id: pet.id,
    name: pet.name,
    breed: pet.breed,
    speciesLabel: pet.species || "Unknown",
    weightLabel: `${pet.weight} kg`,
    recordLabel: 
      recordStatus === "due" ? "Vaksin Segera" :
      recordStatus === "new" ? "Baru Terdaftar" :
      "Sehat",
    recordStatus,
    avatar: pet.avatarUrl ? { src: pet.avatarUrl, alt: pet.name } : undefined,
  };
}

function isVaccinationDue(lastVaccinationDate: string): boolean {
  const lastVaccination = new Date(lastVaccinationDate);
  const oneYearAgo = new Date();
  oneYearAgo.setFullYear(oneYearAgo.getFullYear() - 1);
  return lastVaccination <= oneYearAgo;
}
