import type { ImageAsset } from "./common";

export type BreedSpecies = "canine" | "feline";
export type BreedFilter = "all" | BreedSpecies;
export type BreedingRole = "stud" | "dam";

export interface BreedingCandidate {
  readonly id: string;
  readonly species: BreedSpecies;
  readonly role: BreedingRole;
  readonly certificationBadge: string;
  readonly name: string;
  readonly breedName: string;
  readonly breedDescription: string;
  readonly age: string;
  readonly image: ImageAsset;
  readonly microchip: string;
  readonly geneticStatus: string;
  readonly certificate: string;
}

export interface BreedingStage {
  readonly step: string;
  readonly icon: string;
  readonly category: string;
  readonly title: string;
  readonly description: string;
  readonly highlight: string;
}

export interface BreedingServiceOption {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly defaultChecked: boolean;
}

export interface FaqItem {
  readonly question: string;
  readonly answer: string;
}
