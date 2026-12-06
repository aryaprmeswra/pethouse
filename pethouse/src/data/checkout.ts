import type { PaymentMethod, SelectOption, ShippingMethod, Voucher } from "@/types";

export const VOUCHERS: readonly Voucher[] = [
  { code: "PETHOUSE10", description: "Diskon 10% semua produk", type: "percent", value: 10 },
  { code: "ONGKIRGRATIS", description: "Gratis ongkir semua kurir", type: "free-shipping", value: 0 },
];

export const SHIPPING_METHODS: readonly ShippingMethod[] = [
  {
    id: "instant",
    label: "Same-Day Instant",
    estimate: "Tiba 2 - 4 jam (Jabodetabek)",
    note: "Gratis untuk belanja min. Rp 150.000",
    icon: "bolt",
    fee: 25_000,
    freeAboveThreshold: true,
  },
  {
    id: "regular",
    label: "Reguler Next-Day",
    estimate: "Tiba 1 - 2 hari kerja",
    note: "Pilihan hemat untuk kebutuhan tidak mendesak",
    icon: "local_shipping",
    fee: 12_000,
    freeAboveThreshold: false,
  },
];

export const PAYMENT_METHODS: readonly PaymentMethod[] = [
  {
    id: "bank-transfer",
    label: "Transfer Bank / Virtual Account",
    description: "Nomor virtual account dikirim via WhatsApp",
    icon: "account_balance",
  },
  {
    id: "e-wallet",
    label: "E-Wallet & QRIS",
    description: "Pindai QRIS atau pilih e-wallet favorit Anda",
    icon: "qr_code_2",
  },
  {
    id: "cash-on-delivery",
    label: "Bayar di Tempat (COD)",
    description: "Bayar tunai saat kurir tiba",
    icon: "payments",
  },
];

export const CITY_OPTIONS: readonly SelectOption[] = [
  "Jakarta Utara",
  "Jakarta Selatan",
  "Jakarta Barat",
  "Jakarta Timur",
  "Jakarta Pusat",
  "Tangerang",
  "Tangerang Selatan",
  "Bekasi",
  "Depok",
  "Bogor",
].map((label) => ({ value: label, label }));
