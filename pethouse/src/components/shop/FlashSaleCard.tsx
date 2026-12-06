import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Icon } from "@/components/ui/Icon";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import type { FlashSaleProduct } from "@/types";
import { flashSaleProductToCartItem } from "@/utils/cart";
import { PriceTag } from "./PriceTag";

export function FlashSaleCard({ product }: { product: FlashSaleProduct }) {
  const { addItem } = useCart();
  const { showToast } = useToast();

  const handleBuy = () => {
    addItem(flashSaleProductToCartItem(product));
    showToast(`'${product.name}' ditambahkan ke keranjang belanja!`);
  };

  return (
    <Card as="article" interactive className="group flex flex-col justify-between">
      <div>
        <div className="relative mb-space-md aspect-square overflow-hidden rounded-xl bg-surface-container">
          <Badge tone={product.badge.tone} className="absolute left-2 top-2 z-10 px-2 py-0.5">
            {product.badge.label}
          </Badge>
          <img
            src={product.image.src}
            alt={product.image.alt}
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <div className="mb-1 flex items-center gap-1 text-xs text-primary">
          <Icon name="star" filled className="text-sm" />
          <span className="font-bold text-on-surface">{product.rating.toFixed(1)}</span>
          <span className="text-outline">{product.soldLabel}</span>
        </div>
        <h3 className="mb-1 line-clamp-2 text-title-md text-on-surface transition-colors group-hover:text-primary">
          {product.name}
        </h3>
        <p className="mb-space-md text-label-sm text-outline">{product.tagline}</p>
      </div>
      <div>
        <div className="mb-space-md">
          <PriceTag price={product.price} originalPrice={product.originalPrice} />
        </div>
        <Button variant="secondary" size="sm" fullWidth icon="add_shopping_cart" onClick={handleBuy}>
          Beli Sekarang
        </Button>
      </div>
    </Card>
  );
}
