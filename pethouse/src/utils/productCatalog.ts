import type { CatalogFilters, CatalogProduct, SortCriteria } from "@/types";

export function filterProducts(
  products: readonly CatalogProduct[],
  filters: CatalogFilters,
): CatalogProduct[] {
  const keyword = filters.search.trim().toLowerCase();

  return products.filter((product) => {
    const matchesSpecies = filters.species === "all" || product.species === filters.species;
    const matchesCategory = filters.category === "all" || product.category === filters.category;
    const matchesPrice = product.price <= filters.maxPrice;
    const matchesSearch = !keyword || product.name.toLowerCase().includes(keyword);
    const matchesBrand = filters.brands.length === 0 || filters.brands.includes(product.brand);
    const matchesDiet = filters.diets.length === 0 || filters.diets.includes(product.diet);
    const matchesRating = product.rating >= filters.minRating;

    return (
      matchesSpecies &&
      matchesCategory &&
      matchesPrice &&
      matchesSearch &&
      matchesBrand &&
      matchesDiet &&
      matchesRating
    );
  });
}

const SORT_COMPARATORS: Record<SortCriteria, (a: CatalogProduct, b: CatalogProduct) => number> = {
  popular: (a, b) => b.popularity - a.popularity,
  "price-asc": (a, b) => a.price - b.price,
  "price-desc": (a, b) => b.price - a.price,
  discount: (a, b) => b.discountPercent - a.discountPercent,
  rating: (a, b) => b.rating - a.rating || b.reviewCount - a.reviewCount,
};

export function sortProducts(
  products: readonly CatalogProduct[],
  criteria: SortCriteria,
): CatalogProduct[] {
  return [...products].sort(SORT_COMPARATORS[criteria]);
}

/** Menambah / menghapus nilai dari daftar pilihan (untuk checkbox group). */
export function toggleListValue<T>(list: readonly T[], value: T): T[] {
  return list.includes(value) ? list.filter((item) => item !== value) : [...list, value];
}
