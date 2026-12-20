"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";
import type {
  BahamondeColorName,
  BahamondeSize,
  CartItem,
} from "@/content/bahamonde/types";
import { BAHAMONDE_SITE } from "@/content/bahamonde/site";

interface ToastMessage {
  id: number;
  text: string;
}

interface BahamondeStoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isSizeGuideOpen: boolean;
  isChatOpen: boolean;
  chatPrefill: string | null;
  waitlistProductSlug: string | null;
  toast: ToastMessage | null;
  subtotal: number;
  discountTotal: number;
  finalSubtotal: number;
  totalItems: number;
  remainingForFreeShipping: number;
  unlockedFreeShippingAndGift: boolean;
  openCart: () => void;
  closeCart: () => void;
  openSearch: () => void;
  closeSearch: () => void;
  openSizeGuide: () => void;
  closeSizeGuide: () => void;
  openChat: (prefill?: string) => void;
  closeChat: () => void;
  clearChatPrefill: () => void;
  openWaitlist: (slug: string) => void;
  closeWaitlist: () => void;
  addToCart: (item: Omit<CartItem, "id" | "quantity">, openDrawer?: boolean) => void;
  addBundleToCart: (items: Omit<CartItem, "id" | "quantity">[], discountPercent: number) => void;
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  toggleWishlist: (slug: string) => void;
  isWishlisted: (slug: string) => boolean;
  showToast: (text: string) => void;
}

const BahamondeStoreContext = createContext<BahamondeStoreContextValue | null>(null);

const CART_STORAGE_KEY = "bahamonde_demo_cart_v1";
const WISHLIST_STORAGE_KEY = "bahamonde_demo_wishlist_v1";

export function BahamondeStoreProvider({ children }: { children: React.ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [hydrated, setHydrated] = useState(false);

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isSizeGuideOpen, setIsSizeGuideOpen] = useState(false);
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [chatPrefill, setChatPrefill] = useState<string | null>(null);
  const [waitlistProductSlug, setWaitlistProductSlug] = useState<string | null>(null);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem(CART_STORAGE_KEY);
      const savedWishlist = localStorage.getItem(WISHLIST_STORAGE_KEY);
      if (savedCart) setCart(JSON.parse(savedCart));
      if (savedWishlist) setWishlist(JSON.parse(savedWishlist));
    } catch {
      // Ignore storage errors in private mode
    } finally {
      setHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // Ignore
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore
    }
  }, [wishlist, hydrated]);

  const showToast = useCallback((text: string) => {
    const id = Date.now();
    setToast({ id, text });
    window.setTimeout(() => {
      setToast((prev) => (prev && prev.id === id ? null : prev));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (
      item: {
        slug: string;
        name: string;
        price: number;
        color: BahamondeColorName;
        size: BahamondeSize;
        image: string;
        bundleDiscount?: number;
      },
      openDrawer = true
    ) => {
      const id = `${item.slug}__${item.color}__${item.size}`;
      setCart((prev) => {
        const existing = prev.find((c) => c.id === id);
        if (existing) {
          return prev.map((c) =>
            c.id === id ? { ...c, quantity: c.quantity + 1 } : c
          );
        }
        return [...prev, { ...item, id, quantity: 1 }];
      });
      if (openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast(`Añadido: ${item.name} (${item.color} · Talla ${item.size})`);
      }
    },
    [showToast]
  );

  const addBundleToCart = useCallback(
    (
      items: Omit<CartItem, "id" | "quantity">[],
      discountPercent: number
    ) => {
      setCart((prev) => {
        const next = [...prev];
        for (const item of items) {
          const id = `${item.slug}__${item.color}__${item.size}`;
          const discountPerUnit = Math.round((item.price * discountPercent) / 100);
          const idx = next.findIndex((c) => c.id === id);
          if (idx >= 0) {
            next[idx] = {
              ...next[idx],
              quantity: next[idx].quantity + 1,
              bundleDiscount: Math.max(next[idx].bundleDiscount ?? 0, discountPerUnit),
            };
          } else {
            next.push({
              ...item,
              id,
              quantity: 1,
              bundleDiscount: discountPerUnit,
            });
          }
        }
        return next;
      });
      setIsCartOpen(true);
      showToast(`Look completo añadido con ${discountPercent}% OFF`);
    },
    [showToast]
  );

  const updateQuantity = useCallback((id: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((c) => (c.id === id ? { ...c, quantity: c.quantity + delta } : c))
        .filter((c) => c.quantity > 0)
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((c) => c.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (slug: string) => {
      setWishlist((prev) => {
        const exists = prev.includes(slug);
        if (exists) {
          showToast("Quitado de tus favoritos");
          return prev.filter((s) => s !== slug);
        }
        showToast("Guardado en tus favoritos");
        return [...prev, slug];
      });
    },
    [showToast]
  );

  const isWishlisted = useCallback(
    (slug: string) => wishlist.includes(slug),
    [wishlist]
  );

  const subtotal = useMemo(
    () => cart.reduce((acc, item) => acc + item.price * item.quantity, 0),
    [cart]
  );

  const discountTotal = useMemo(
    () =>
      cart.reduce(
        (acc, item) => acc + (item.bundleDiscount ?? 0) * item.quantity,
        0
      ),
    [cart]
  );

  const finalSubtotal = Math.max(0, subtotal - discountTotal);
  const totalItems = useMemo(
    () => cart.reduce((acc, item) => acc + item.quantity, 0),
    [cart]
  );
  const remainingForFreeShipping = Math.max(
    0,
    BAHAMONDE_SITE.freeShippingThreshold - finalSubtotal
  );
  const unlockedFreeShippingAndGift =
    finalSubtotal >= BAHAMONDE_SITE.freeShippingThreshold;

  const value: BahamondeStoreContextValue = {
    cart,
    wishlist,
    isCartOpen,
    isSearchOpen,
    isSizeGuideOpen,
    isChatOpen,
    chatPrefill,
    waitlistProductSlug,
    toast,
    subtotal,
    discountTotal,
    finalSubtotal,
    totalItems,
    remainingForFreeShipping,
    unlockedFreeShippingAndGift,
    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),
    openSearch: () => setIsSearchOpen(true),
    closeSearch: () => setIsSearchOpen(false),
    openSizeGuide: () => setIsSizeGuideOpen(true),
    closeSizeGuide: () => setIsSizeGuideOpen(false),
    openChat: (prefill?: string) => {
      if (prefill) setChatPrefill(prefill);
      setIsChatOpen(true);
    },
    closeChat: () => setIsChatOpen(false),
    clearChatPrefill: () => setChatPrefill(null),
    openWaitlist: (slug) => setWaitlistProductSlug(slug),
    closeWaitlist: () => setWaitlistProductSlug(null),
    addToCart,
    addBundleToCart,
    updateQuantity,
    removeFromCart,
    clearCart,
    toggleWishlist,
    isWishlisted,
    showToast,
  };

  return (
    <BahamondeStoreContext.Provider value={value}>
      {children}
    </BahamondeStoreContext.Provider>
  );
}

export function useBahamondeStore() {
  const ctx = useContext(BahamondeStoreContext);
  if (!ctx) {
    throw new Error("useBahamondeStore must be used inside BahamondeStoreProvider");
  }
  return ctx;
}
