import type { ReactNode } from "react";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { SearchField } from "@/components/ui/SearchField";
import { StarRating } from "@/components/ui/StarRating";
import {
  BRAND_OPTIONS,
  CATEGORY_OPTIONS,
  DIET_OPTIONS,
  PRICE_RANGE,
  RATING_OPTIONS,
} from "@/data/products";
import type { useProductCatalog } from "@/hooks/useProductCatalog";
import { cn } from "@/utils/classNames";
import { formatRupiah } from "@/utils/format";

type CatalogState = ReturnType<typeof useProductCatalog>;

interface CatalogFilterSidebarProps {
  filters: CatalogState["filters"];
  onFilterChange: CatalogState["updateFilter"];
  onToggleDiet: CatalogState["toggleDiet"];
  onToggleBrand: CatalogState["toggleBrand"];
  onToggleMinRating: CatalogState["toggleMinRating"];
  onReset: () => void;
}

function FilterPanel({ children }: { children: ReactNode }) {
  return (
    <Card padding="md" className="space-y-space-sm">
      {children}
    </Card>
  );
}

export function CatalogFilterSidebar({
  filters,
  onFilterChange,
  onToggleDiet,
  onToggleBrand,
  onToggleMinRating,
  onReset,
}: CatalogFilterSidebarProps) {
  return (
    <aside className="space-y-space-md lg:col-span-4">
      <Card padding="md" className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Icon name="tune" className="text-primary" />
          <span className="text-headline-sm text-on-surface">Filter Katalog</span>
        </div>
        <button type="button" onClick={onReset} className="text-label-md text-primary hover:underline">
          Reset Semua
        </button>
      </Card>

      <FilterPanel>
        <label htmlFor="catalog-search" className="block text-title-md text-on-surface">
          Pencarian Cepat
        </label>
        <SearchField
          id="catalog-search"
          value={filters.search}
          onChange={(event) => onFilterChange("search", event.target.value)}
          placeholder="Ketik nama makanan, resep..."
        />
      </FilterPanel>

      <FilterPanel>
        <div className="flex items-center justify-between">
          <h3 className="text-title-md text-on-surface">Kategori Produk</h3>
          <Icon name="expand_less" className="text-outline" />
        </div>
        <div className="space-y-2 pt-2">
          {CATEGORY_OPTIONS.map((option) => {
            const isActive = filters.category === option.value;
            return (
              <label
                key={option.value}
                className="flex cursor-pointer items-center justify-between rounded-lg p-2 transition-colors hover:bg-surface-container-low"
              >
                <span className="flex items-center gap-3">
                  <input
                    type="radio"
                    name="productCategory"
                    checked={isActive}
                    onChange={() => onFilterChange("category", option.value)}
                    className="h-4 w-4 accent-secondary"
                  />
                  <span className={cn(isActive ? "text-body-bold text-on-surface" : "text-body-md text-on-surface-variant")}>
                    {option.label}
                  </span>
                </span>
                <span className="text-label-sm text-outline">{option.count}</span>
              </label>
            );
          })}
        </div>
      </FilterPanel>

      <FilterPanel>
        <div className="flex items-center justify-between">
          <h3 className="text-title-md text-on-surface">Rentang Harga</h3>
          <span className="text-label-md font-bold text-primary">Maks: {formatRupiah(filters.maxPrice)}</span>
        </div>
        <div className="pt-2">
          <input
            type="range"
            aria-label="Harga maksimum"
            min={PRICE_RANGE.min}
            max={PRICE_RANGE.max}
            step={PRICE_RANGE.step}
            value={filters.maxPrice}
            onChange={(event) => onFilterChange("maxPrice", Number(event.target.value))}
            className="h-2 w-full cursor-pointer appearance-none rounded-lg bg-surface-container-high accent-primary"
          />
          <div className="mt-2 flex items-center justify-between text-label-sm text-outline">
            <span>{formatRupiah(PRICE_RANGE.min)}</span>
            <span>{formatRupiah(PRICE_RANGE.max)}+</span>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-2 pt-2">
          <div className="rounded-xl bg-surface-container-low p-2 text-center">
            <span className="block text-label-sm text-outline">Min</span>
            <span className="text-body-bold text-on-surface">{formatRupiah(PRICE_RANGE.min)}</span>
          </div>
          <div className="rounded-xl bg-surface-container-low p-2 text-center">
            <span className="block text-label-sm text-outline">Maks</span>
            <span className="text-body-bold text-primary">{formatRupiah(filters.maxPrice)}</span>
          </div>
        </div>
      </FilterPanel>

      <FilterPanel>
        <div className="flex items-center gap-2">
          <Icon name="health_and_safety" className="text-sm text-secondary" />
          <h3 className="text-title-md text-on-surface">Kebutuhan Medis & Diet</h3>
        </div>
        <div className="space-y-2 pt-2">
          {DIET_OPTIONS.map((option) => (
            <label
              key={option.value}
              className="flex cursor-pointer items-center gap-3 rounded-lg p-2 hover:bg-surface-container-low"
            >
              <input
                type="checkbox"
                checked={filters.diets.includes(option.value)}
                onChange={() => onToggleDiet(option.value)}
                className="h-4 w-4 rounded accent-secondary"
              />
              <div className="text-left">
                <span className="block text-body-bold text-on-surface">{option.label}</span>
                <span className="text-label-sm text-outline">{option.caption}</span>
              </div>
            </label>
          ))}
        </div>
      </FilterPanel>

      <FilterPanel>
        <h3 className="text-title-md text-on-surface">Merek Resmi Terverifikasi</h3>
        <div className="grid grid-cols-2 gap-2 pt-2">
          {BRAND_OPTIONS.map((brand) => (
            <label
              key={brand.value}
              className="flex cursor-pointer items-center gap-2 rounded-xl bg-surface-container-low p-2 hover:bg-surface-container"
            >
              <input
                type="checkbox"
                checked={filters.brands.includes(brand.value)}
                onChange={() => onToggleBrand(brand.value)}
                className="h-4 w-4 rounded accent-primary"
              />
              <span className="text-body-bold text-on-surface">{brand.label}</span>
            </label>
          ))}
        </div>
      </FilterPanel>

      <FilterPanel>
        <h3 className="text-title-md text-on-surface">Rating Ulasan Pembeli</h3>
        <div className="space-y-1.5 pt-1">
          {RATING_OPTIONS.map((option) => (
            <button
              key={option.minRating}
              type="button"
              aria-pressed={filters.minRating === option.minRating}
              onClick={() => onToggleMinRating(option.minRating)}
              className={cn(
                "flex w-full items-center justify-between rounded-xl p-2 text-left transition-colors hover:bg-surface-container-low",
                filters.minRating === option.minRating && "bg-surface-container-low",
              )}
            >
              <div className="flex items-center gap-1.5">
                <StarRating rating={option.minRating} starClassName="text-base" />
                <span className="ml-1 text-body-bold text-on-surface">{option.label}</span>
              </div>
              <span className="text-label-sm text-outline">{option.reviewCount}</span>
            </button>
          ))}
        </div>
      </FilterPanel>
    </aside>
  );
}
