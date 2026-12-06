const rupiahFormatter = new Intl.NumberFormat("id-ID", {
  style: "currency",
  currency: "IDR",
  maximumFractionDigits: 0,
});

/** 285000 -> "Rp 285.000" */
export function formatRupiah(amount: number): string {
  return rupiahFormatter.format(amount).replace(/\u00a0/g, " ");
}

export function padTwoDigits(value: number): string {
  return value.toString().padStart(2, "0");
}

/** "Rp 120.000 / malam" bila paket memiliki satuan harga. */
export function formatPackagePrice(servicePackage: { price: number; priceUnit?: string }): string {
  const base = formatRupiah(servicePackage.price);
  return servicePackage.priceUnit ? `${base} ${servicePackage.priceUnit}` : base;
}
