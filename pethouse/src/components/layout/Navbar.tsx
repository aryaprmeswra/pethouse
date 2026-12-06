import { Link, useLocation } from "react-router-dom";
import { SearchField } from "@/components/ui/SearchField";
import { Icon } from "@/components/ui/Icon";
import { IconBadge } from "@/components/ui/IconBadge";
import { ROUTES } from "@/constants/routes";
import { useAuth } from "@/context/AuthContext";
import { useCart } from "@/context/CartContext";
import { useNotifications } from "@/context/NotificationContext";

export function Navbar() {
  const location = useLocation();
  const { user, logout } = useAuth();
  const { itemCount } = useCart();
  const { unreadCount } = useNotifications();

  const navItems = [
    { label: "Beranda", icon: "home", path: ROUTES.home, active: location.pathname === ROUTES.home },
    { label: "Pet Shop", icon: "store", path: ROUTES.petShop, active: location.pathname.startsWith(ROUTES.petShop) },
    { label: "Klinik", icon: "stethoscope", path: ROUTES.clinic, active: location.pathname === ROUTES.clinic },
    { label: "Breeding", icon: "family_restroom", path: ROUTES.breeding, active: location.pathname === ROUTES.breeding },
    { label: "Dokter", icon: "person", path: ROUTES.doctors, active: location.pathname === ROUTES.doctors },
    { label: "Edukasi", icon: "menu_book", path: ROUTES.education, active: location.pathname === ROUTES.education },
    { label: "Kontak", icon: "contact_support", path: ROUTES.contact, active: location.pathname === ROUTES.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-surface-container shadow-sm">
      <div className="mx-auto max-w-7xl px-4">
        <div className="flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to={ROUTES.home} className="flex items-center gap-2">
            <IconBadge icon="pets" tone="primarySoft" size="md" shape="square" />
            <span className="text-headline-sm font-semibold text-on-surface">PetHouse</span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-2 md:flex">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={`flex items-center gap-1 rounded-lg px-3 py-2 text-label-lg transition-colors ${
                  item.active
                    ? "bg-primary-container text-on-primary-container"
                    : "text-on-surface-variant hover:bg-surface-container-high hover:text-on-surface"
                }`}
              >
                <Icon name={item.icon as any} />
                {item.label}
              </Link>
            ))}
          </nav>

          {/* Search & Actions */}
          <div className="flex items-center gap-4">
            <div className="hidden sm:block">
              <SearchField placeholder="Cari produk atau layanan..." />
            </div>

            {/* Desktop Action Icons */}
            <div className="hidden items-center gap-2 md:flex">
              {user ? (
                <>
                  <Link
                    to={ROUTES.notifications}
                    className="relative rounded-full p-2 text-on-surface hover:bg-surface-container-high"
                  >
                    <Icon name="notifications" />
                    {unreadCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-error text-label-sm text-on-error">
                        {unreadCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    to={ROUTES.cart}
                    className="relative rounded-full p-2 text-on-surface hover:bg-surface-container-high"
                  >
                    <Icon name="shopping_cart" />
                    {itemCount > 0 && (
                      <span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary text-label-sm text-on-primary">
                        {itemCount}
                      </span>
                    )}
                  </Link>

                  <Link
                    to={ROUTES.account}
                    className="flex items-center gap-2 rounded-full bg-surface-container-high p-2 hover:bg-surface-container"
                  >
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary text-label-lg text-on-primary">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <span className="hidden text-label-lg text-on-surface lg:inline">{user.name}</span>
                  </Link>

                  <button
                    onClick={logout}
                    className="flex items-center gap-2 rounded-lg bg-error-container px-3 py-2 text-label-lg font-medium text-error hover:bg-error hover:text-on-error transition-colors"
                    title="Keluar dari akun"
                  >
                    <Icon name="logout" />
                    <span className="hidden lg:inline">Keluar</span>
                  </button>
                </>
              ) : (
                <>
                  <Link
                    to={`${ROUTES.login}?mode=login`}
                    className="rounded-lg bg-primary-container px-4 py-2 text-label-lg font-medium text-on-primary-container"
                  >
                    Masuk
                  </Link>
                  <Link
                    to={`${ROUTES.login}?mode=register`}
                    className="rounded-lg bg-primary px-4 py-2 text-label-lg font-medium text-on-primary"
                  >
                    Daftar
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Navigation Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-40 flex items-center justify-around border-t bg-surface-container py-2 md:hidden">
        {navItems.slice(0, 5).map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex flex-col items-center rounded-lg px-3 py-1 ${item.active ? "text-primary" : "text-on-surface-variant"}`}
          >
            <Icon name={item.icon as any} />
            <span className="text-label-xs mt-1">{item.label}</span>
          </Link>
        ))}
        <Link
          to={user ? ROUTES.account : `${ROUTES.login}?mode=login`}
          className="flex flex-col items-center rounded-lg px-3 py-1 text-on-surface-variant"
        >
          <Icon name={user ? "person" : "login"} />
          <span className="text-label-xs mt-1">{user ? "Akun" : "Masuk"}</span>
        </Link>
      </div>
    </header>
  );
}
