import { useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { BadgeList } from "@/components/shop/BadgeList";
import { CatalogProductCard } from "@/components/shop/CatalogProductCard";
import { PriceTag } from "@/components/shop/PriceTag";
import { WishlistButton } from "@/components/shop/WishlistButton";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/ui/Breadcrumb";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FeatureTile } from "@/components/ui/FeatureTile";
import { QuantityStepper } from "@/components/ui/QuantityStepper";
import { Section } from "@/components/ui/Section";
import { StarRating } from "@/components/ui/StarRating";
import { Icon } from "@/components/ui/Icon";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import { useProductDetail } from "@/hooks/useProductDetail";
import { useProducts } from "@/hooks/useProducts";
import type { CatalogProduct, IconTextItem } from "@/types";
import { catalogProductToCartItem } from "@/utils/cart";
import { formatRupiah } from "@/utils/format";
import {
  getCategoryLabel,
  getDietLabel,
  getNettoValue,
  getSpeciesLabel,
} from "@/utils/productLookup";

const PURCHASE_ASSURANCES: readonly IconTextItem[] = [
  { icon: "local_shipping", title: "Same-Day Delivery", description: "Jabodetabek s/d 20.00" },
  { icon: "verified", title: "Merek Resmi", description: "Terverifikasi PetHouse" },
  { icon: "stethoscope", title: "Tanya Dokter", description: "Konsultasi nutrisi gratis" },
];

const MAX_RELATED_PRODUCTS = 3;

function ProductDetailContent({ product }: { product: CatalogProduct }) {
  const navigate = useNavigate();
  const { addItem } = useCart();
  const { showToast } = useToast();
  const [quantity, setQuantity] = useState(1);

  const { products: relatedProducts } = useProducts({
    species: product.species,
    pageSize: 4,
  });

  const filteredRelated = relatedProducts.filter(
    (candidate) => candidate.id !== product.id,
  ).slice(0, MAX_RELATED_PRODUCTS);

  const specifications = [
    { label: "Merek", value: product.brandLabel },
    { label: "Netto", value: getNettoValue(product) },
    { label: "Untuk Hewan", value: getSpeciesLabel(product) },
    { label: "Kategori", value: getCategoryLabel(product) },
    { label: "Kebutuhan Diet", value: getDietLabel(product) },
  ];

  const handleAddToCart = () => {
    addItem(catalogProductToCartItem(product), quantity);
    showToast(`'${product.name}' ditambahkan ke keranjang belanja!`);
  };

  const handleBuyNow = () => {
    addItem(catalogProductToCartItem(product), quantity);
    navigate(ROUTES.cart);
  };

  return (
    <>
      <Section tone="background" spacing="py-space-lg">
        <Breadcrumb
          items={[
            { label: "Pet Shop", to: ROUTES.petShop },
            { label: getCategoryLabel(product) },
            { label: product.name },
          ]}
        />

        <div className="grid grid-cols-1 items-start gap-space-xl lg:grid-cols-12">
          <Card radius="3xl" padding="lg" className="relative lg:col-span-5">
            <div className="relative flex aspect-square items-center justify-center overflow-hidden rounded-2xl bg-surface-container-low">
              <img
                src={product.image.src}
                alt={product.image.alt}
                className="h-full w-full object-contain p-space-lg"
              />
              <div className="absolute left-3 top-3 flex flex-col gap-1">
                <BadgeList badges={product.badges} />
              </div>
              <WishlistButton className="absolute right-3 top-3 h-10 w-10" />
            </div>
          </Card>

          <div className="space-y-space-md lg:col-span-7">
            <div>
              <span className="text-label-md font-bold uppercase tracking-wider text-primary">
                {product.brandLabel}
              </span>
              <h1 className="mt-1 text-headline-lg-mobile text-on-surface md:text-headline-lg">{product.name}</h1>
              <div className="mt-space-sm flex flex-wrap items-center gap-x-space-sm gap-y-1">
                <StarRating rating={product.rating} starClassName="text-base" />
                <span className="text-body-bold text-on-surface">{product.rating.toFixed(1)}</span>
                <span className="text-body-md text-outline">({product.reviewCount} ulasan)</span>
                <span className="text-outline">•</span>
                <span className="text-body-md text-on-surface-variant">{product.netto}</span>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-space-sm rounded-2xl bg-surface-container-low p-space-md">
              <PriceTag price={product.price} originalPrice={product.originalPrice} />
              {product.discountPercent > 0 && (
                <Badge tone="error" className="px-3 py-1">
                  Hemat {product.discountPercent}%
                </Badge>
              )}
            </div>

            <p className="text-body-lg leading-relaxed text-on-surface-variant">{product.description}</p>

            <div className="flex flex-wrap items-center gap-space-md">
              <div>
                <span className="mb-1 block text-label-md uppercase tracking-wider text-on-surface-variant">
                  Jumlah
                </span>
                <QuantityStepper label={`Jumlah ${product.name}`} value={quantity} onChange={setQuantity} />
              </div>
              <div>
                <span className="mb-1 block text-label-md uppercase tracking-wider text-on-surface-variant">
                  Subtotal
                </span>
                <span className="text-headline-md text-primary">{formatRupiah(product.price * quantity)}</span>
              </div>
            </div>

            <div className="flex flex-col gap-space-sm sm:flex-row">
              <Button size="lg" icon="add_shopping_cart" className="flex-1" onClick={handleAddToCart}>
                Tambah ke Keranjang
              </Button>
              <Button size="lg" variant="outlineLight" icon="bolt" className="flex-1" onClick={handleBuyNow}>
                Beli Sekarang
              </Button>
            </div>

            <div className="grid grid-cols-1 gap-space-sm sm:grid-cols-3">
              {PURCHASE_ASSURANCES.map((item) => (
                <FeatureTile key={item.title} {...item} />
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="low" spacing="py-space-xl">
        <Card radius="3xl" padding="lg">
          <h2 className="mb-space-md text-headline-md text-on-surface">Informasi Produk</h2>
          <dl className="divide-y divide-outline-variant/30">
            {specifications.map((spec) => (
              <div key={spec.label} className="flex flex-col gap-1 py-3 sm:flex-row sm:items-center sm:gap-space-lg">
                <dt className="w-48 shrink-0 text-body-md text-on-surface-variant">{spec.label}</dt>
                <dd className="text-body-bold text-on-surface">{spec.value}</dd>
              </div>
            ))}
          </dl>
        </Card>
      </Section>

      {filteredRelated.length > 0 && (
        <Section tone="background">
          <div className="mb-space-lg flex items-end justify-between">
            <div>
              <span className="text-label-sm font-bold uppercase tracking-wider text-primary">
                Rekomendasi Lainnya
              </span>
              <h2 className="text-headline-lg text-on-surface">Produk Terkait</h2>
            </div>
            <ButtonLink to={ROUTES.petShop} variant="tonal" size="sm" icon="storefront">
              Lihat Katalog
            </ButtonLink>
          </div>
          <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2 lg:grid-cols-3">
            {filteredRelated.map((related) => (
              <CatalogProductCard key={related.id} product={related} />
            ))}
          </div>
        </Section>
      )}
    </>
  );
}

export function ProductDetailPage() {
  const { productId } = useParams<"productId">();
  const { product, loading, error } = useProductDetail(productId);

  if (loading) {
    return (
      <Section tone="background" spacing="py-space-xl">
        <div className="flex justify-center">
          <Icon name="progress_activity" className="animate-spin text-4xl text-primary" />
        </div>
      </Section>
    );
  }

  if (error || !product) {
    return (
      <Section tone="background" spacing="py-space-xl">
        <EmptyState
          icon="search_off"
          title="Produk tidak ditemukan"
          description={error || "Produk yang Anda cari mungkin sudah tidak tersedia atau tautannya keliru."}
          action={
            <ButtonLink to={ROUTES.petShop} icon="storefront">
              Kembali ke Katalog
            </ButtonLink>
          }
        />
      </Section>
    );
  }

  return (
    <div className="flex w-full flex-col">
      <ProductDetailContent key={product.id} product={product} />
    </div>
  );
}
