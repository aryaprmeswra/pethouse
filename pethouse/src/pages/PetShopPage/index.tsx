import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Container, Section } from "@/components/ui/Section";
import { Badge } from "@/components/ui/Badge";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { SelectInput } from "@/components/ui/FormControls";
import { StatusDot } from "@/components/ui/StatusDot";
import { ToggleGroup } from "@/components/ui/ToggleGroup";
import { CatalogFilterSidebar } from "@/components/shop/CatalogFilterSidebar";
import { CatalogProductCard } from "@/components/shop/CatalogProductCard";
import {
  SORT_OPTIONS,
  SPECIES_TABS,
} from "@/data/products";
import { useCart } from "@/context/CartContext";
import { ROUTES } from "@/constants/routes";
import { useProducts } from "@/hooks/useProducts";
import type { PetSpecies, SortCriteria } from "@/types";
import { formatRupiah } from "@/utils/format";

export function PetShopPage() {
  const { itemCount, subtotal } = useCart();
  const [searchParams] = useSearchParams();
  const searchFromUrl = searchParams.get("cari") ?? "";
  
  const [filters, setFilters] = useState({
    species: "all" as PetSpecies | "all",
    category: "all" as any,
    maxPrice: 1_500_000,
    diets: [] as string[],
    brands: [] as string[],
    search: searchFromUrl || "",
    minRating: 0,
    sort: "popular" as SortCriteria,
    page: 1,
    pageSize: 12,
  });

  const { products, pagination, loading, error } = useProducts({
    species: filters.species,
    category: filters.category,
    search: filters.search,
    sort: filters.sort,
    page: filters.page,
    pageSize: filters.pageSize,
  });

  useEffect(() => {
    if (searchFromUrl) {
      setFilters((prev) => ({ ...prev, search: searchFromUrl, page: 1 }));
    }
  }, [searchFromUrl]);

  return (
    <div className="flex w-full flex-col">
      <Section tone="low" spacing="py-space-lg">
        <div className="flex flex-col items-center justify-between gap-space-lg md:flex-row">
          <div className="max-w-xl space-y-space-xs">
            <Badge tone="secondaryContainer" icon="local_shipping" className="px-3">
              Gratis Ongkir Instant kurir se-Jabodetabek Min. Belanja Rp 150rb
            </Badge>
            <h1 className="text-display-lg-mobile tracking-tight text-on-surface sm:text-display-lg">
              Pilihan Nutrisi Medis & Perlengkapan Hewan Terpercaya
            </h1>
            <p className="text-body-lg text-on-surface-variant">
              Diformulasikan secara klinis dan direkomendasikan langsung oleh dewan dokter hewan
              PetHouse Indonesia.
            </p>
          </div>
          <Card padding="md" className="flex shrink-0 items-center gap-space-md shadow-md">
            <IconBadge icon="shopping_basket" tone="primarySoft" />
            <div>
              <span className="block text-label-md text-on-surface-variant">Pesanan Aktif Anda</span>
              <div className="flex items-baseline gap-2">
                <span className="text-headline-sm text-primary">{itemCount} Barang</span>
                <span className="text-label-sm text-outline">• {formatRupiah(subtotal)}</span>
              </div>
            </div>
            <ButtonLink to={ROUTES.cart} variant="tonal" size="sm">
              Lihat
            </ButtonLink>
          </Card>
        </div>
      </Section>

      <section className="sticky top-20 z-40 w-full bg-surface-container-lowest shadow-sm">
        <Container>
          <div className="no-scrollbar flex items-center justify-between gap-space-md overflow-x-auto py-space-sm">
            <ToggleGroup
              ariaLabel="Filter jenis hewan"
              options={SPECIES_TABS}
              value={filters.species}
              onChange={(species) => setFilters((prev) => ({ ...prev, species, page: 1 }))}
              className="flex shrink-0 items-center gap-space-xs"
            />
            <div className="hidden shrink-0 items-center gap-2 text-label-md text-on-surface-variant lg:flex">
              <StatusDot />
              <span>{pagination.total}+ Produk Siap Kirim Hari Ini</span>
            </div>
          </div>
        </Container>
      </section>

      <Container className="w-full py-space-xl">
        <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
          <CatalogFilterSidebar
            filters={{
              search: filters.search,
              species: filters.species,
              category: filters.category,
              maxPrice: filters.maxPrice,
              diets: filters.diets,
              brands: filters.brands,
              minRating: filters.minRating,
            } as any}
            onFilterChange={(key, value) => {
              if (key === 'search') setFilters((prev) => ({ ...prev, search: value as string, page: 1 }));
              if (key === 'category') setFilters((prev) => ({ ...prev, category: value as any, page: 1 }));
              if (key === 'maxPrice') setFilters((prev) => ({ ...prev, maxPrice: value as number, page: 1 }));
            }}
            onToggleDiet={(diet) => setFilters((prev) => ({
              ...prev,
              diets: prev.diets.includes(diet) ? prev.diets.filter(d => d !== diet) : [...prev.diets, diet],
              page: 1
            }))}
            onToggleBrand={(brand) => setFilters((prev) => ({
              ...prev,
              brands: prev.brands.includes(brand) ? prev.brands.filter(b => b !== brand) : [...prev.brands, brand],
              page: 1
            }))}
            onToggleMinRating={(minRating) => setFilters((prev) => ({
              ...prev,
              minRating: prev.minRating === minRating ? 0 : minRating,
              page: 1
            }))}
            onReset={() => setFilters({
              species: "all",
              category: "all",
              maxPrice: 1_500_000,
              diets: [],
              brands: [],
              search: "",
              minRating: 0,
              sort: "popular",
              page: 1,
              pageSize: 12,
            })}
          />

          <div className="flex flex-col gap-space-lg lg:col-span-8">
            <Card padding="md" className="flex flex-col items-center justify-between gap-space-md sm:flex-row">
              <div>
                <span className="block text-label-md uppercase tracking-wider text-outline">
                  Katalog Resmi PetHouse
                </span>
                <h2 className="flex items-center gap-2 text-headline-sm text-on-surface">
                  Menampilkan <span className="font-bold text-primary">{products.length}</span> Produk Pilihan
                </h2>
              </div>
              <div className="flex w-full items-center gap-space-sm sm:w-auto">
                <span className="whitespace-nowrap text-label-md text-on-surface-variant">Urutkan:</span>
                <SelectInput
                  variant="muted"
                  aria-label="Urutkan produk"
                  options={SORT_OPTIONS}
                  value={filters.sort}
                  onChange={(event) => setFilters((prev) => ({ ...prev, sort: event.target.value as SortCriteria, page: 1 }))}
                  className="w-full cursor-pointer text-body-bold sm:w-48"
                />
              </div>
            </Card>

            {loading ? (
              <div className="flex justify-center py-20">
                <Icon name="progress_activity" className="animate-spin text-4xl text-primary" />
              </div>
            ) : error ? (
              <Card padding="lg" className="flex flex-col items-center gap-space-sm text-center">
                <Icon name="error" className="text-4xl text-error" />
                <p className="text-title-md text-on-surface">{error}</p>
                <Button variant="tonal" size="sm" onClick={() => setFilters((prev) => ({ ...prev }))}>
                  Coba Lagi
                </Button>
              </Card>
            ) : products.length > 0 ? (
              <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                {products.map((product) => (
                  <CatalogProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <Card padding="lg" className="flex flex-col items-center gap-space-sm text-center">
                <Icon name="search_off" className="text-4xl text-outline" />
                <p className="text-title-md text-on-surface">Produk tidak ditemukan</p>
                <p className="text-body-md text-on-surface-variant">
                  Coba ubah kata kunci atau reset filter katalog.
                </p>
                <Button variant="tonal" size="sm" onClick={() => setFilters({
                  species: "all",
                  category: "all",
                  maxPrice: 1_500_000,
                  diets: [],
                  brands: [],
                  search: "",
                  minRating: 0,
                  sort: "popular",
                  page: 1,
                  pageSize: 12,
                })}>
                  Reset Filter
                </Button>
              </Card>
            )}

            {!loading && products.length > 0 && (
              <Card padding="md" className="flex items-center justify-between">
                <span className="text-body-md text-on-surface-variant">
                  Halaman {pagination.page} dari {pagination.totalPages}
                </span>
                <div className="flex items-center gap-2">
                  <PaginationButton
                    icon="chevron_left"
                    disabled={pagination.page === 1}
                    onClick={() => setFilters((prev) => ({ ...prev, page: prev.page - 1 }))}
                  />
                  {Array.from({ length: Math.min(pagination.totalPages, 5) }).map((_, i) => (
                    <PaginationButton
                      key={i}
                      label={(i + 1).toString()}
                      active={pagination.page === i + 1}
                      onClick={() => setFilters((prev) => ({ ...prev, page: i + 1 }))}
                    />
                  ))}
                  {pagination.totalPages > 5 && <span className="px-1 text-body-md text-outline">...</span>}
                  <PaginationButton
                    icon="chevron_right"
                    disabled={pagination.page === pagination.totalPages}
                    onClick={() => setFilters((prev) => ({ ...prev, page: prev.page + 1 }))}
                  />
                </div>
              </Card>
            )}
          </div>
        </div>
      </Container>

    </div>
  );
}

interface PaginationButtonProps {
  label?: string;
  icon?: string;
  active?: boolean;
  disabled?: boolean;
  onClick?: () => void;
}

function PaginationButton({ label, icon, active, disabled, onClick }: PaginationButtonProps) {
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      aria-current={active ? "page" : undefined}
      className={
        active
          ? "flex h-10 w-10 items-center justify-center rounded-full bg-primary text-body-bold text-on-primary shadow-sm"
          : "flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-low text-body-bold text-on-surface-variant transition-colors hover:bg-surface-container disabled:opacity-50"
      }
    >
      {icon ? <Icon name={icon} className="text-sm" /> : label}
    </button>
  );
}
