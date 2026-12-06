import {
  CATALOG_PRODUCTS,
  CATEGORY_OPTIONS,
  DIET_OPTIONS,
  SPECIES_TABS,
} from "@/data/products";
import type { CatalogProduct } from "@/types";

export function findCatalogProduct(productId: string | undefined): CatalogProduct | undefined {
  return CATALOG_PRODUCTS.find((product) => product.id === productId);
}

export function getSpeciesLabel(product: CatalogProduct): string {
  return SPECIES_TABS.find((tab) => tab.value === product.species)?.label ?? product.species;
}

export function getCategoryLabel(product: CatalogProduct): string {
  return CATEGORY_OPTIONS.find((option) => option.value === product.category)?.label ?? product.category;
}

export function getDietLabel(product: CatalogProduct): string {
  return DIET_OPTIONS.find((option) => option.value === product.diet)?.label ?? product.diet;
}

/** "Netto: 2.0 kg" -> "2.0 kg" */
export function getNettoValue(product: CatalogProduct): string {
  return product.netto.replace(/^Netto:\s*/, "");
}
