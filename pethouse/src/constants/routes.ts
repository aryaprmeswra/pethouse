export const ROUTES = {
  home: "/",
  petShop: "/pet-shop",
  clinic: "/klinik",
  breeding: "/breeding",
  cart: "/keranjang",
  checkout: "/checkout",
  doctors: "/dokter",
  account: "/akun",
  notifications: "/notifikasi",
  contact: "/kontak",
  education: "/edukasi",
  terms: "/syarat-ketentuan",
  medicalRecordPolicy: "/kebijakan-rekam-medis",
  login: "/login",
  register: "/register",
  cashier: "/kasir",
  admin: "/admin",
} as const;

export function getProductPath(productId: string): string {
  return `${ROUTES.petShop}/${productId}`;
}
