import { CartItemRow } from "@/components/cart/CartItemRow";
import { FreeShippingProgress } from "@/components/cart/FreeShippingProgress";
import { OrderSummaryCard } from "@/components/cart/OrderSummaryCard";
import { VoucherBox } from "@/components/cart/VoucherBox";
import { Button, ButtonLink } from "@/components/ui/Button";
import { EmptyState } from "@/components/ui/EmptyState";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ROUTES, getProductPath } from "@/constants/routes";
import { useCart } from "@/context/CartContext";
import { useToast } from "@/context/ToastContext";
import type { CartItem } from "@/types";
import { calculateOrderSummary } from "@/utils/cart";
import { findCatalogProduct } from "@/utils/productLookup";

export function CartPage() {
  const { items, itemCount, subtotal, voucher, updateQuantity, removeItem, clearCart, applyVoucher, removeVoucher } =
    useCart();
  const { showToast } = useToast();
  const summary = calculateOrderSummary(subtotal, voucher, null);

  const handleRemove = (item: CartItem) => {
    removeItem(item.id);
    showToast(`'${item.name}' dihapus dari keranjang.`);
  };

  const handleClear = () => {
    clearCart();
    showToast("Keranjang belanja dikosongkan.");
  };

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Keranjang Belanja"
        eyebrowIcon="shopping_bag"
        title={
          <>
            Keranjang <span className="text-primary">Belanja</span> Anda
          </>
        }
        description="Periksa kembali pilihan Anda, gunakan voucher, lalu lanjutkan ke checkout."
      />

      <Section tone="background">
        {items.length === 0 ? (
          <EmptyState
            icon="shopping_basket"
            title="Keranjang Anda masih kosong"
            description="Temukan pakan, suplemen, dan perlengkapan terbaik untuk anabul kesayangan di katalog Pet Shop."
            action={
              <ButtonLink to={ROUTES.petShop} icon="storefront">
                Mulai Belanja
              </ButtonLink>
            }
          />
        ) : (
          <div className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
            <div className="space-y-space-md lg:col-span-8">
              <FreeShippingProgress subtotal={subtotal} />
              {items.map((item) => (
                <CartItemRow
                  key={item.id}
                  item={item}
                  detailPath={findCatalogProduct(item.id) ? getProductPath(item.id) : undefined}
                  onQuantityChange={updateQuantity}
                  onRemove={handleRemove}
                />
              ))}
              <div className="flex flex-wrap items-center justify-between gap-space-sm">
                <ButtonLink to={ROUTES.petShop} variant="outlineLight" size="sm" icon="arrow_back">
                  Lanjut Belanja
                </ButtonLink>
                <Button variant="tonal" size="sm" icon="delete_sweep" onClick={handleClear}>
                  Kosongkan Keranjang
                </Button>
              </div>
            </div>

            <div className="sticky top-28 lg:col-span-4">
              <OrderSummaryCard
                title="Ringkasan Belanja"
                summary={summary}
                itemCount={itemCount}
                footer={
                  <ButtonLink to={ROUTES.checkout} size="lg" fullWidth icon="arrow_forward">
                    Lanjut ke Checkout
                  </ButtonLink>
                }
              >
                <div>
                  <span className="mb-1 block text-label-md uppercase tracking-wider text-on-surface-variant">
                    Kode Voucher
                  </span>
                  <VoucherBox appliedVoucher={voucher} onApply={applyVoucher} onRemove={removeVoucher} />
                </div>
              </OrderSummaryCard>
            </div>
          </div>
        )}
      </Section>
    </div>
  );
}
