import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { VOUCHERS } from "@/data/checkout";
import { CATALOG_PRODUCTS } from "@/data/products";
import type { CartItem, CartItemInput, Voucher } from "@/types";
import { catalogProductToCartItem } from "@/utils/cart";
import {
  addCartItem,
  countCartItems,
  removeCartItem,
  setCartItemQuantity,
  sumCartSubtotal,
} from "@/utils/cartItems";
import { useAuth } from "@/context/AuthContext";
import * as cartService from "@/services/cartService";
import { IMAGES } from "@/constants/images";

const SEED_PRODUCT_IDS: readonly string[] = [
  "royal-canin-renal-feline",
  "whiskas-pouch-salmon",
  "virbac-nutri-plus-gel",
];

function createInitialItems(): CartItem[] {
  return CATALOG_PRODUCTS.filter((product) => SEED_PRODUCT_IDS.includes(product.id)).map(
    (product) => ({ ...catalogProductToCartItem(product), quantity: 1 }),
  );
}

// Map product slug to image from IMAGES constant
const PRODUCT_IMAGE_MAP: Record<string, typeof IMAGES[keyof typeof IMAGES]> = {
  'royal-canin-renal-feline': IMAGES.productRenalCat,
  'pro-plan-medium-puppy': IMAGES.productPuppyProPlan,
  'orijen-original-cat': IMAGES.productOrijenCat,
  'hills-prescription-cd-urinary': IMAGES.productHillsUrinary,
  'whiskas-pouch-salmon': IMAGES.productWhiskasPouch,
  'virbac-nutri-plus-gel': IMAGES.productNutriPlusGel,
  'oxbow-western-timothy-hay': IMAGES.productTimothyHay,
  'royal-canin-satiety-canine': IMAGES.productSatietyDog,
};

function getProductImage(slug: string): typeof IMAGES[keyof typeof IMAGES] {
  return PRODUCT_IMAGE_MAP[slug] || { src: 'https://via.placeholder.com/400x400?text=No+Image', alt: 'Product' };
}

// Convert backend CartItemDto to frontend CartItem
function backendCartItemToFrontend(item: any): CartItem {
  return {
    id: item.productId,
    name: item.name,
    subtitle: item.brandLabel,
    image: getProductImage(item.slug),
    unitPrice: item.price,
    quantity: item.quantity,
  };
}

interface CartContextValue {
  items: readonly CartItem[];
  /** Total kuantitas seluruh barang (badge keranjang). */
  itemCount: number;
  subtotal: number;
  voucher: Voucher | null;
  isLoading: boolean;
  addItem: (item: CartItemInput, quantity?: number) => void;
  updateQuantity: (itemId: string, quantity: number) => void;
  removeItem: (itemId: string) => void;
  clearCart: () => void;
  /** Mengembalikan `false` bila kode voucher tidak dikenal. */
  applyVoucher: (code: string) => boolean;
  removeVoucher: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const isAuthenticated = !!user;

  const [items, setItems] = useState<readonly CartItem[]>(createInitialItems);
  const [voucher, setVoucher] = useState<Voucher | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Sync cart from backend when user logs in; reset to seed data on logout
  useEffect(() => {
    if (isAuthenticated) {
      setIsLoading(true);
      cartService
        .fetchCartItems()
        .then((cart: any) => {
          setItems(cart.items.map(backendCartItemToFrontend));
        })
        .catch((error) => {
          console.error("Failed to fetch cart from backend:", error);
        })
        .finally(() => setIsLoading(false));
    } else {
      setItems(createInitialItems());
      setVoucher(null);
    }
  }, [isAuthenticated]);

  const addItem = useCallback(
    (input: CartItemInput, quantity = 1) => {
      // Optimistically update local state
      setItems((previous) => addCartItem(previous, input, quantity));

      if (isAuthenticated) {
        cartService
          .addToCart(input.id, quantity)
          .then((cart: any) => {
            setItems(cart.items.map(backendCartItemToFrontend));
          })
          .catch((error) => {
            console.error("Failed to add item to cart:", error);
            // Revert optimistic update on error
            setItems((previous) => removeCartItem(previous, input.id));
          });
      }
    },
    [isAuthenticated],
  );

  const updateQuantity = useCallback(
    (itemId: string, quantity: number) => {
      setItems((previous) => setCartItemQuantity(previous, itemId, quantity));

      if (isAuthenticated) {
        cartService
          .updateCartItem(itemId, quantity)
          .then((cart: any) => {
            setItems(cart.items.map(backendCartItemToFrontend));
          })
          .catch((error) => {
            console.error("Failed to update cart item:", error);
          });
      }
    },
    [isAuthenticated],
  );

  const removeItem = useCallback(
    (itemId: string) => {
      setItems((previous) => removeCartItem(previous, itemId));

      if (isAuthenticated) {
        cartService
          .removeFromCart(itemId)
          .then((cart: any) => {
            setItems(cart.items.map(backendCartItemToFrontend));
          })
          .catch((error) => {
            console.error("Failed to remove cart item:", error);
          });
      }
    },
    [isAuthenticated],
  );

  const handleClearCart = useCallback(() => {
    setItems([]);
    setVoucher(null);

    if (isAuthenticated) {
      cartService.clearCart().catch((error) => {
        console.error("Failed to clear cart:", error);
      });
    }
  }, [isAuthenticated]);

  const applyVoucher = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    const found = VOUCHERS.find((candidate) => candidate.code === normalized);
    if (!found) return false;
    setVoucher(found);
    return true;
  }, []);

  const removeVoucher = useCallback(() => setVoucher(null), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      itemCount: countCartItems(items),
      subtotal: sumCartSubtotal(items),
      voucher,
      isLoading,
      addItem,
      updateQuantity,
      removeItem,
      clearCart: handleClearCart,
      applyVoucher,
      removeVoucher,
    }),
    [items, voucher, isLoading, addItem, updateQuantity, removeItem, handleClearCart, applyVoucher, removeVoucher],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart harus dipakai di dalam <CartProvider>");
  return context;
}
