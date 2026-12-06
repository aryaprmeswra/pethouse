import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ChoiceRadioCard } from "@/components/cart/ChoiceRadioCard";
import { OrderSummaryCard } from "@/components/cart/OrderSummaryCard";
import { PaymentQrPanel } from "@/components/payment/PaymentQrPanel";
import { Button, ButtonLink } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { EmptyState } from "@/components/ui/EmptyState";
import { FormField, SelectInput, TextArea, TextInput } from "@/components/ui/FormControls";
import { Icon } from "@/components/ui/Icon";
import { PageHero } from "@/components/ui/PageHero";
import { Section } from "@/components/ui/Section";
import { ROUTES } from "@/constants/routes";
import { useCart } from "@/context/CartContext";
import { CITY_OPTIONS, PAYMENT_METHODS, SHIPPING_METHODS } from "@/data/checkout";
import { useFormFields } from "@/hooks/useFormFields";
import type { PaymentMethodId, ShippingMethodId } from "@/types";
import { generateOrderCode } from "@/utils/booking";
import { calculateOrderSummary, getShippingFee } from "@/utils/cart";
import { formatRupiah } from "@/utils/format";
import * as cartService from "@/services/cartService";

const INITIAL_VALUES = {
  recipientName: "",
  phone: "",
  address: "",
  city: CITY_OPTIONS[0].value,
  postalCode: "",
  notes: "",
};

interface PlacedOrder {
  code: string;
  total: number;
  shippingLabel: string;
  paymentLabel: string;
}

/** Tahap pembayaran: form checkout → panel QR dummy → pesanan selesai. */
type CheckoutStage = "form" | "payment";

function StepTitle({ step, title }: { step: number; title: string }) {
  return (
    <div className="mb-space-md flex items-center gap-3">
      <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-headline-sm text-on-primary">
        {step}
      </span>
      <h2 className="text-headline-sm text-on-surface">{title}</h2>
    </div>
  );
}

export function CheckoutPage() {
  const { items, itemCount, subtotal, voucher, clearCart } = useCart();
  const { bind } = useFormFields(INITIAL_VALUES);
  const [shippingId, setShippingId] = useState<ShippingMethodId>("instant");
  const [paymentId, setPaymentId] = useState<PaymentMethodId>("bank-transfer");
  const [placedOrder, setPlacedOrder] = useState<PlacedOrder | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [stage, setStage] = useState<CheckoutStage>("form");
  const [pendingCode, setPendingCode] = useState("");

  const shippingMethod = SHIPPING_METHODS.find((method) => method.id === shippingId) ?? SHIPPING_METHODS[0];
  const paymentMethod = PAYMENT_METHODS.find((method) => method.id === paymentId) ?? PAYMENT_METHODS[0];
  const summary = calculateOrderSummary(subtotal, voucher, getShippingFee(shippingMethod, subtotal, voucher));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      // Call backend checkout API
      const checkoutData = {
        addressId: "default", // TODO: Replace with actual address ID from user selection
        shippingMethod: mapShippingIdToBackend(shippingId),
        paymentMethod: mapPaymentIdToBackend(paymentId),
      };

      await cartService.processCheckout(checkoutData);

      // Pesanan tersimpan di backend → lanjut ke tahap pembayaran QR (dummy).
      setPendingCode(generateOrderCode());
      setStage("payment");
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : "Gagal membuat pesanan. Silakan coba lagi.";
      setError(errorMessage);
      console.error("Checkout error:", err);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handlePaymentConfirmed = () => {
    setPlacedOrder({
      code: pendingCode || generateOrderCode(),
      total: summary.total,
      shippingLabel: shippingMethod.label,
      paymentLabel: paymentMethod.label,
    });
    setStage("form");
    clearCart();
  };

  // Map frontend shipping ID to backend enum
  function mapShippingIdToBackend(id: ShippingMethodId): "standard" | "express" | "instant" {
    const map: Record<ShippingMethodId, "standard" | "express" | "instant"> = {
      instant: "instant",
      regular: "standard",
    };
    return map[id] || "standard";
  }

  // Map frontend payment ID to backend enum
  function mapPaymentIdToBackend(id: PaymentMethodId): "bank_transfer" | "e_wallet" | "credit_card" {
    const map: Record<PaymentMethodId, "bank_transfer" | "e_wallet" | "credit_card"> = {
      "bank-transfer": "bank_transfer",
      "e-wallet": "e_wallet",
      "cash-on-delivery": "credit_card", // Fallback mapping
    };
    return map[id] || "bank_transfer";
  }

  const renderContent = () => {
    if (placedOrder) {
      const details = [
        { label: "Total Pembayaran", value: formatRupiah(placedOrder.total) },
        { label: "Pengiriman", value: placedOrder.shippingLabel },
        { label: "Metode Pembayaran", value: placedOrder.paymentLabel },
      ];

      return (
        <Card radius="3xl" padding="lg" className="mx-auto max-w-xl text-center shadow-md lg:p-space-xl">
          <div className="mx-auto mb-space-md flex h-16 w-16 items-center justify-center rounded-full bg-secondary-container text-on-secondary-container">
            <Icon name="task_alt" className="text-3xl" />
          </div>
          <h2 className="mb-2 text-headline-lg text-on-surface">Pesanan Berhasil Dibuat!</h2>
          <p className="mb-space-lg text-body-md leading-relaxed text-on-surface-variant">
            Kode Pesanan: <strong className="font-mono text-body-lg text-primary">{placedOrder.code}</strong>.
            <br />
            Rincian pesanan dan petunjuk pembayaran akan dikirim ke WhatsApp Anda.
          </p>
          <div className="mb-space-lg space-y-1.5 rounded-xl bg-surface-container-low p-4 text-left text-body-md">
            {details.map((detail) => (
              <div key={detail.label} className="flex justify-between gap-3">
                <span>{detail.label}</span>
                <strong className="text-right text-on-surface">{detail.value}</strong>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-space-sm sm:flex-row sm:justify-center">
            <ButtonLink to={`${ROUTES.account}?tab=orders`} icon="receipt_long">
              Lihat Pesanan Saya
            </ButtonLink>
            <ButtonLink to={ROUTES.petShop} variant="outlineLight" icon="storefront">
              Belanja Lagi
            </ButtonLink>
          </div>
        </Card>
      );
    }

    if (stage === "payment") {
      return (
        <Card radius="3xl" padding="lg" className="mx-auto max-w-xl shadow-md lg:p-space-xl">
          <div className="mb-space-lg text-center">
            <div className="mx-auto mb-space-md flex h-14 w-14 items-center justify-center rounded-full bg-primary/10 text-primary">
              <Icon name="payments" className="text-2xl" />
            </div>
            <h2 className="text-headline-lg text-on-surface">Selesaikan Pembayaran</h2>
            <p className="mt-1 text-body-md text-on-surface-variant">
              Pesanan <strong className="font-mono text-primary">{pendingCode}</strong> sudah dibuat. Silakan
              selesaikan pembayaran untuk memproses pengiriman.
            </p>
          </div>

          <PaymentQrPanel
            amount={summary.total}
            amountLabel="Total Pembayaran Pesanan"
            referenceCode={pendingCode}
            continueLabel="Saya Sudah Bayar, Selesaikan Pesanan"
            onContinue={handlePaymentConfirmed}
            className="p-space-md"
          />

          <button
            type="button"
            onClick={() => setStage("form")}
            className="mx-auto mt-space-md flex items-center gap-1 text-label-md text-outline hover:text-on-surface"
          >
            <Icon name="arrow_back" className="text-sm" /> Kembali ke rincian pesanan
          </button>
        </Card>
      );
    }

    if (items.length === 0) {
      return (
        <EmptyState
          icon="shopping_basket"
          title="Belum ada barang untuk di-checkout"
          description="Tambahkan produk ke keranjang terlebih dahulu sebelum melanjutkan ke pembayaran."
          action={
            <ButtonLink to={ROUTES.petShop} icon="storefront">
              Mulai Belanja
            </ButtonLink>
          }
        />
      );
    }

    return (
      <form onSubmit={handleSubmit} className="grid grid-cols-1 items-start gap-space-lg lg:grid-cols-12">
        <div className="space-y-space-lg lg:col-span-8">
          <Card padding="lg">
            <StepTitle step={1} title="Alamat Pengiriman" />
            <div className="space-y-space-md">
              <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                <FormField variant="outlined" label="Nama Penerima" htmlFor="recipient-name">
                  <TextInput
                    variant="outlined"
                    id="recipient-name"
                    required
                    autoComplete="name"
                    placeholder="Contoh: Budi Santoso"
                    {...bind("recipientName")}
                  />
                </FormField>
                <FormField variant="outlined" label="Nomor WhatsApp Aktif" htmlFor="recipient-phone">
                  <TextInput
                    variant="outlined"
                    id="recipient-phone"
                    type="tel"
                    required
                    autoComplete="tel"
                    placeholder="0812-xxxx-xxxx"
                    {...bind("phone")}
                  />
                </FormField>
              </div>
              <FormField variant="outlined" label="Alamat Lengkap" htmlFor="recipient-address">
                <TextArea
                  variant="outlined"
                  id="recipient-address"
                  rows={3}
                  required
                  placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, patokan"
                  {...bind("address")}
                />
              </FormField>
              <div className="grid grid-cols-1 gap-space-md sm:grid-cols-2">
                <FormField variant="outlined" label="Kota / Kabupaten" htmlFor="recipient-city">
                  <SelectInput variant="outlined" id="recipient-city" options={CITY_OPTIONS} {...bind("city")} />
                </FormField>
                <FormField variant="outlined" label="Kode Pos" htmlFor="recipient-postal-code">
                  <TextInput
                    variant="outlined"
                    id="recipient-postal-code"
                    required
                    inputMode="numeric"
                    pattern="[0-9]{5}"
                    maxLength={5}
                    placeholder="14240"
                    {...bind("postalCode")}
                  />
                </FormField>
              </div>
            </div>
          </Card>

          <Card padding="lg">
            <StepTitle step={2} title="Metode Pengiriman" />
            <div className="space-y-space-sm">
              {SHIPPING_METHODS.map((method) => {
                const fee = getShippingFee(method, subtotal, voucher);
                return (
                  <ChoiceRadioCard
                    key={method.id}
                    name="shippingMethod"
                    value={method.id}
                    checked={method.id === shippingId}
                    onChange={() => setShippingId(method.id)}
                    icon={method.icon}
                    title={method.label}
                    description={method.estimate}
                    note={method.note}
                    trailing={
                      <span className={fee === 0 ? "text-body-bold text-secondary" : "text-body-bold text-on-surface"}>
                        {fee === 0 ? "Gratis" : formatRupiah(fee)}
                      </span>
                    }
                  />
                );
              })}
            </div>
          </Card>

          <Card padding="lg">
            <StepTitle step={3} title="Metode Pembayaran" />
            <div className="space-y-space-sm">
              {PAYMENT_METHODS.map((method) => (
                <ChoiceRadioCard
                  key={method.id}
                  name="paymentMethod"
                  value={method.id}
                  checked={method.id === paymentId}
                  onChange={() => setPaymentId(method.id)}
                  icon={method.icon}
                  title={method.label}
                  description={method.description}
                />
              ))}
            </div>
            <div className="mt-space-md">
              <FormField variant="outlined" label="Catatan untuk Kurir / Penjual (Opsional)" htmlFor="order-notes">
                <TextArea
                  variant="outlined"
                  id="order-notes"
                  rows={2}
                  placeholder="Contoh: Titip ke satpam bila tidak ada orang di rumah"
                  {...bind("notes")}
                />
              </FormField>
            </div>
          </Card>
        </div>

        <div className="sticky top-28 lg:col-span-4">
          <OrderSummaryCard
            title="Ringkasan Pesanan"
            summary={summary}
            itemCount={itemCount}
            footer={
              <div className="space-y-space-sm">
                {error && (
                  <p className="rounded-lg bg-error-container p-3 text-center text-body-md text-on-error-container">
                    {error}
                  </p>
                )}
                <Button type="submit" size="lg" fullWidth icon="lock" disabled={isSubmitting}>
                  {isSubmitting ? "Memproses..." : "Buat Pesanan"}
                </Button>
                <p className="text-center text-label-sm text-outline">
                  Dengan melanjutkan, Anda menyetujui syarat layanan PetHouse.
                </p>
              </div>
            }
          >
            <div>
              <div className="mb-2 flex items-center justify-between">
                <span className="text-label-md uppercase tracking-wider text-on-surface-variant">Barang Pesanan</span>
                <Link to={ROUTES.cart} className="text-label-md text-primary hover:underline">
                  Ubah
                </Link>
              </div>
              <ul className="max-h-56 space-y-3 overflow-y-auto pr-1">
                {items.map((item) => (
                  <li key={item.id} className="flex items-center gap-3">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      className="h-12 w-12 shrink-0 rounded-lg bg-surface-container-low object-contain p-1"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="line-clamp-1 text-body-bold text-on-surface">{item.name}</p>
                      <p className="text-label-sm text-outline">
                        {item.quantity} × {formatRupiah(item.unitPrice)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
              {voucher && (
                <p className="mt-2 flex items-center gap-1 text-label-md text-secondary">
                  <Icon name="sell" className="text-sm" /> Voucher {voucher.code} diterapkan
                </p>
              )}
            </div>
          </OrderSummaryCard>
        </div>
      </form>
    );
  };

  return (
    <div className="flex w-full flex-col">
      <PageHero
        eyebrow="Checkout Pesanan"
        eyebrowIcon="lock"
        title={
          <>
            Selesaikan <span className="text-primary">Pesanan</span> Anda
          </>
        }
        description="Lengkapi alamat, pilih pengiriman, dan metode pembayaran favorit Anda."
      />
      <Section tone="background">{renderContent()}</Section>
    </div>
  );
}
