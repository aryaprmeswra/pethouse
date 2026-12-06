import { useCallback, useMemo, useState } from "react";
import { PRICE_RANGE } from "@/data/products";
import type {
  BrandId,
  CatalogFilters,
  CatalogProduct,
  DietType,
  SortCriteria,
} from "@/types";
import { filterProducts, sortProducts, toggleListValue } from "@/utils/productCatalog";

const INITIAL_FILTERS: CatalogFilters = {
  search: "",
  species: "all",
  category: "all",
  maxPrice: PRICE_RANGE.max,
  diets: [],
  brands: [],
  minRating: 0,
};

export function useProductCatalog(products: readonly CatalogProduct[]) {
  const [filters, setFilters] = useState<CatalogFilters>(INITIAL_FILTERS);
  const [sortCriteria, setSortCriteria] = useState<SortCriteria>("popular");

  const updateFilter = useCallback(
    <K extends keyof CatalogFilters>(key: K, value: CatalogFilters[K]) => {
      setFilters((previous) => ({ ...previous, [key]: value }));
    },
    [],
  );

  const toggleDiet = useCallback((diet: DietType) => {
    setFilters((previous) => ({ ...previous, diets: toggleListValue(previous.diets, diet) }));
  }, []);

  const toggleBrand = useCallback((brand: BrandId) => {
    setFilters((previous) => ({ ...previous, brands: toggleListValue(previous.brands, brand) }));
  }, []);

  /** Klik rating yang sama dua kali akan menghapus filter. */
  const toggleMinRating = useCallback((minRating: number) => {
    setFilters((previous) => ({
      ...previous,
      minRating: previous.minRating === minRating ? 0 : minRating,
    }));
  }, []);

  const resetFilters = useCallback(() => {
    setFilters(INITIAL_FILTERS);
    setSortCriteria("popular");
  }, []);

  const visibleProducts = useMemo(
    () => sortProducts(filterProducts(products, filters), sortCriteria),
    [products, filters, sortCriteria],
  );

  return {
    filters,
    sortCriteria,
    visibleProducts,
    updateFilter,
    toggleDiet,
    toggleBrand,
    toggleMinRating,
    setSortCriteria,
    resetFilters,
  };
}
