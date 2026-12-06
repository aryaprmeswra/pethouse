import type { BadgeData, ImageAsset } from "./common";

export type PetSpecies = "cat" | "dog" | "rabbit" | "bird";

export type ProductCategory =
  | "dry-food"
  | "wet-food"
  | "med-vitamin"
  | "accessories"
  | "hygiene";

export type DietType = "grain-free" | "renal" | "weight" | "puppy";

export type BrandId =
  | "royal-canin"
  | "pro-plan"
  | "hills"
  | "orijen"
  | "whiskas"
  | "happy-cat";

export type SortCriteria =
  | "popular"
  | "price-asc"
  | "price-desc"
  | "discount"
  | "rating";

export interface CatalogProduct {
  readonly id: string;
  readonly slug?: string;
  readonly name: string;
  readonly brand: BrandId;
  readonly brandLabel: string;
  readonly netto: string;
  readonly description: string;
  readonly image: ImageAsset;
  readonly species: PetSpecies;
  readonly category: ProductCategory;
  readonly diet: DietType;
  readonly discountPercent: number;
  readonly popularity: number;
  readonly price: number;
  readonly originalPrice?: number;
  readonly rating: number;
  readonly reviewCount: number;
  readonly badges: readonly BadgeData[];
}

export interface FlashSaleProduct {
  readonly id: string;
  readonly name: string;
  readonly tagline: string;
  readonly image: ImageAsset;
  readonly badge: BadgeData;
  readonly rating: number;
  readonly soldLabel: string;
  readonly price: number;
  readonly originalPrice: number;
}

export interface CatalogFilters {
  readonly search: string;
  readonly species: PetSpecies | "all";
  readonly category: ProductCategory | "all";
  readonly maxPrice: number;
  readonly diets: readonly DietType[];
  readonly brands: readonly BrandId[];
  readonly minRating: number;
}
