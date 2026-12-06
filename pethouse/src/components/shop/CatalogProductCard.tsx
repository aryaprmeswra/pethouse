import { Link } from "react-router-dom";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { StarRating } from "@/components/ui/StarRating";
import { getProductPath } from "@/constants/routes";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import type { CatalogProduct } from "@/types";
import { catalogProductToCartItem } from "@/utils/cart";
import { BadgeList } from "./BadgeList";
import { PriceTag } from "./PriceTag";
import { WishlistButton } from "./WishlistButton";

export function CatalogProductCard({ product }: { product: CatalogProduct }) {
  const { addItem } = useCart();
  const { showToast } = useToast();
  const detailPath = getProductPath(product.slug || product.id);

  const handleAddToCart = () => {
    addItem(catalogProductToCartItem(product));
    showToast(`'${product.name}' ditambahkan ke keranjang belanja!`);
  };

  return (
    <Card as="article" interactive className="group flex flex-col justify-between">
      <div>
        <div className="relative mb-space-sm flex h-56 w-full items-center justify-center overflow-hidden rounded-xl bg-surface-container-low">
          <Link to={detailPath} aria-label={`Lihat detail ${product.name}`} className="block h-full w-full">
            <img
              src={product.image.src}
              alt={product.image.alt}
              className="h-full w-full object-contain p-4 transition-transform duration-300 group-hover:scale-105"
            />
          </Link>
          <div className="pointer-events-none absolute left-3 top-3 flex flex-col gap-1">
            <BadgeList badges={product.badges} />
          </div>
          <WishlistButton className="absolute right-3 top-3" />
        </div>

        <div className="space-y-1">
          <div className="flex items-center justify-between text-label-sm">
            <span className="font-bold uppercase tracking-wide text-primary">{product.brandLabel}</span>
            <span className="font-medium text-outline">{product.netto}</span>
          </div>
          <h3 className="line-clamp-2 text-title-md text-on-surface transition-colors group-hover:text-primary">
            <Link to={detailPath}>{product.name}</Link>
          </h3>
          <p className="line-clamp-2 text-body-md text-on-surface-variant">{product.description}</p>
          <div className="flex items-center gap-1.5 pt-1">
            <StarRating rating={product.rating} />
            <span className="text-body-bold text-on-surface">{product.rating.toFixed(1)}</span>
            <span className="text-label-sm text-outline">({product.reviewCount} ulasan)</span>
          </div>
        </div>
      </div>

      <div className="mt-space-sm flex items-center justify-between pt-space-md">
        <PriceTag price={product.price} originalPrice={product.originalPrice} layout="stacked" />
        <Button size="sm" icon="add_shopping_cart" className="gap-1.5 px-space-md py-2.5" onClick={handleAddToCart}>
          + Keranjang
        </Button>
      </div>
    </Card>
  );
}
