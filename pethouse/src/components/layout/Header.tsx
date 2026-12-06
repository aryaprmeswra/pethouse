import { useState, type FormEvent } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { Icon } from "@/components/ui/Icon";
import { SearchField } from "@/components/ui/SearchField";
import { ROUTES } from "@/constants/routes";
import { NAV_ITEMS } from "@/constants/site";
import { useCart } from "@/context/CartContext";
import { useNotifications } from "@/context/NotificationContext";
import { cn } from "@/utils/classNames";
import { BrandLogo } from "./BrandLogo";

const ICON_BUTTON_CLASSES =
  "relative rounded-full p-2 text-on-surface-variant transition-colors hover:bg-surface-container hover:text-on-surface";

export function Header() {
  const navigate = useNavigate();
  const { itemCount } = useCart();
  const { unreadCount } = useNotifications();
  const [searchQuery, setSearchQuery] = useState("");

  const handleSearchSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const query = searchQuery.trim();
    navigate(query ? `${ROUTES.petShop}?cari=${encodeURIComponent(query)}` : ROUTES.petShop);
  };

  return (
    <header className="fixed top-0 z-50 w-full border-b border-outline-variant/30 bg-surface/90 shadow-[0_1px_8px_rgba(41,37,36,0.04)] backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-space-md px-margin">
        <div className="flex flex-shrink-0 items-center gap-space-lg">
          <BrandLogo asLink />
          <form role="search" onSubmit={handleSearchSubmit} className="hidden xl:block">
            <SearchField
              shape="pill"
              aria-label="Cari produk di Pet Shop"
              placeholder="Cari pakan, obat, dokter hewan..."
              value={searchQuery}
              onChange={(event) => setSearchQuery(event.target.value)}
              wrapperClassName="w-72"
            />
          </form>
        </div>

        <nav className="hidden flex-shrink-0 items-center gap-space-lg lg:flex" aria-label="Navigasi utama">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === ROUTES.home}
              className={({ isActive }) =>
                cn(
                  "py-2 text-body-bold transition-colors",
                  isActive
                    ? "border-b-2 border-primary text-primary"
                    : "text-on-surface-variant hover:text-primary",
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex flex-shrink-0 items-center gap-space-md">
          <div className="flex items-center gap-space-xs">
            <NavLink to={ROUTES.cart} className={ICON_BUTTON_CLASSES} aria-label={`Keranjang belanja, ${itemCount} barang`}>
              <Icon name="shopping_bag" className="text-xl" />
              <span className="absolute right-1 top-1 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-secondary px-1 text-[10px] font-bold text-on-secondary">
                {itemCount}
              </span>
            </NavLink>
            <NavLink
              to={ROUTES.notifications}
              className={ICON_BUTTON_CLASSES}
              aria-label={`Notifikasi, ${unreadCount} belum dibaca`}
            >
              <Icon name="notifications" className="text-xl" />
              {unreadCount > 0 && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />}
            </NavLink>
          </div>

          <NavLink
            to={ROUTES.account}
            aria-label="Profil akun"
            className="flex items-center gap-2 border-l border-outline-variant/40 pl-2"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-primary-fixed text-on-primary-fixed-variant ring-2 ring-primary/20">
              <Icon name="person" className="text-base" />
            </span>
            <Icon name="expand_more" className="hidden text-sm text-outline md:inline" />
          </NavLink>
        </div>
      </div>
    </header>
  );
}
