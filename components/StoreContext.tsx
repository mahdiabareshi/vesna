"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import type { ReactNode } from "react";
import { products as staticProducts, sampleOrders, articles as staticArticles } from "@/lib/data";
import type { Product, Order, Article } from "@/lib/data";
import { sampleUsers } from "@/lib/adminData";
import type { AdminUser } from "@/lib/adminData";

/* ── انواع داده ── */
export type CartItem = { id: string; qty: number };
export type User = { name: string; phone: string; email: string };

type StoreCtx = {
  /* سبد خرید */
  cart: CartItem[];
  cartCount: number;
  cartTotal: number;
  addToCart: (id: string, name?: string, qty?: number) => void;
  setQty: (id: string, qty: number) => void;
  removeFromCart: (id: string) => void;
  clearCart: () => void;
  /* علاقه‌مندی‌ها */
  wishlist: Set<string>;
  toggleWish: (id: string) => void;
  /* محصولات (قابل مدیریت از پنل ادمین) */
  products: Product[];
  addProduct: (p: Product) => void;
  updateProduct: (p: Product) => void;
  deleteProduct: (id: string) => void;
  resetProducts: () => void;
  /* حساب کاربری */
  user: User | null;
  login: (u: User) => void;
  logout: () => void;
  /* مودال جزئیات محصول — باز شدن در همان صفحه */
  activeProduct: Product | null;
  openProduct: (id: string) => void;
  closeProduct: () => void;
  /* کاربران فروشگاه (پنل ادمین) */
  users: AdminUser[];
  addUser: (u: AdminUser) => void;
  toggleBlockUser: (id: string) => void;
  removeUser: (id: string) => void;
  /* مقالات مجله (پنل ادمین) */
  articles: Article[];
  addArticle: (a: Article) => void;
  updateArticle: (a: Article) => void;
  deleteArticle: (id: string) => void;
  resetArticles: () => void;
  /* سفارش‌ها */
  orders: Order[];
  placeOrder: () => string | null;
  /* اعلان */
  toast: string | null;
  showToast: (msg: string) => void;
  /* آماده شدن خواندن localStorage */
  hydrated: boolean;
};

const Ctx = createContext<StoreCtx | null>(null);

/* کلیدهای ذخیره‌سازی محلی */
const LS = {
  cart: "vesna-cart",
  wish: "vesna-wish",
  products: "vesna-products",
  user: "vesna-user",
  orders: "vesna-orders",
  users: "vesna-users",
  articles: "vesna-articles",
};

/* خواندن امن از localStorage */
function lsGet<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export function StoreProvider({ children }: { children: ReactNode }) {
  /* ── وضعیت‌ها ── */
  const [cart, setCart] = useState<CartItem[]>([]);
  const [wishlist, setWishlist] = useState<Set<string>>(new Set());
  const [products, setProducts] = useState<Product[]>(staticProducts);
  const [user, setUser] = useState<User | null>(null);
  const [orders, setOrders] = useState<Order[]>(sampleOrders);
  const [users, setUsers] = useState<AdminUser[]>(sampleUsers);
  const [articles, setArticles] = useState<Article[]>(staticArticles);
  const [activeProductId, setActiveProductId] = useState<string | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const [hydrated, setHydrated] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  /* ── خواندن اولیه از localStorage (فقط سمت مرورگر) ── */
  useEffect(() => {
    setCart(lsGet<CartItem[]>(LS.cart, []));
    setWishlist(new Set(lsGet<string[]>(LS.wish, [])));
    setProducts(lsGet<Product[]>(LS.products, staticProducts));
    setUser(lsGet<User | null>(LS.user, null));
    setOrders(lsGet<Order[]>(LS.orders, sampleOrders));
    setUsers(lsGet<AdminUser[]>(LS.users, sampleUsers));
    setArticles(lsGet<Article[]>(LS.articles, staticArticles));
    setHydrated(true);
  }, []);

  /* ── ذخیره پس از هر تغییر ── */
  useEffect(() => {
    if (hydrated) window.localStorage.setItem(LS.cart, JSON.stringify(cart));
  }, [cart, hydrated]);
  useEffect(() => {
    if (hydrated)
      window.localStorage.setItem(LS.wish, JSON.stringify([...wishlist]));
  }, [wishlist, hydrated]);
  useEffect(() => {
    if (hydrated)
      window.localStorage.setItem(LS.products, JSON.stringify(products));
  }, [products, hydrated]);
  useEffect(() => {
    if (hydrated) window.localStorage.setItem(LS.user, JSON.stringify(user));
  }, [user, hydrated]);
  useEffect(() => {
    if (hydrated)
      window.localStorage.setItem(LS.orders, JSON.stringify(orders));
  }, [orders, hydrated]);
  useEffect(() => {
    if (hydrated) window.localStorage.setItem(LS.users, JSON.stringify(users));
  }, [users, hydrated]);
  useEffect(() => {
    if (hydrated) window.localStorage.setItem(LS.articles, JSON.stringify(articles));
  }, [articles, hydrated]);

  /* ── اعلان کوتاه ── */
  const showToast = useCallback((msg: string) => {
    setToast(msg);
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 2400);
  }, []);

  /* ── سبد خرید ── */
  const addToCart = useCallback(
    (id: string, name?: string, qty = 1) => {
      setCart((prev) => {
        const found = prev.find((i) => i.id === id);
        if (found)
          return prev.map((i) => (i.id === id ? { ...i, qty: i.qty + qty } : i));
        return [...prev, { id, qty }];
      });
      showToast(name ? `«${name}» به سبد خرید اضافه شد` : "به سبد خرید اضافه شد");
    },
    [showToast]
  );

  const setQty = useCallback((id: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((i) => i.id !== id)
        : prev.map((i) => (i.id === id ? { ...i, qty } : i))
    );
  }, []);

  const removeFromCart = useCallback((id: string) => {
    setCart((prev) => prev.filter((i) => i.id !== id));
  }, []);

  const clearCart = useCallback(() => setCart([]), []);

  const cartCount = useMemo(
    () => cart.reduce((s, i) => s + i.qty, 0),
    [cart]
  );

  const cartTotal = useMemo(
    () =>
      cart.reduce((s, i) => {
        const p = products.find((pp) => pp.id === i.id);
        return s + (p ? p.price * i.qty : 0);
      }, 0),
    [cart, products]
  );

  /* ── علاقه‌مندی‌ها ── */
  const toggleWish = useCallback(
    (id: string) => {
      setWishlist((prev) => {
        const next = new Set(prev);
        if (next.has(id)) {
          next.delete(id);
          showToast("از علاقه‌مندی‌ها حذف شد");
        } else {
          next.add(id);
          showToast("به علاقه‌مندی‌ها اضافه شد");
        }
        return next;
      });
    },
    [showToast]
  );

  /* ── مدیریت محصولات (پنل ادمین) ── */
  const addProduct = useCallback(
    (p: Product) => {
      setProducts((prev) => [{ ...p }, ...prev]);
      showToast(`محصول «${p.name}» ثبت شد`);
    },
    [showToast]
  );

  const updateProduct = useCallback(
    (p: Product) => {
      setProducts((prev) => prev.map((x) => (x.id === p.id ? { ...p } : x)));
      showToast(`محصول «${p.name}» به‌روزرسانی شد`);
    },
    [showToast]
  );

  const deleteProduct = useCallback(
    (id: string) => {
      setProducts((prev) => {
        const target = prev.find((x) => x.id === id);
        if (target) showToast(`محصول «${target.name}» حذف شد`);
        return prev.filter((x) => x.id !== id);
      });
    },
    [showToast]
  );

  const resetProducts = useCallback(() => {
    setProducts(staticProducts);
    showToast("فهرست محصولات به حالت اولیه بازگشت");
  }, [showToast]);

  /* ── حساب کاربری ── */
  const login = useCallback(
    (u: User) => {
      setUser(u);
      showToast(`${u.name} عزیز، خوش آمدید!`);
    },
    [showToast]
  );

  const logout = useCallback(() => {
    setUser(null);
    showToast("از حساب خود خارج شدید");
  }, [showToast]);

  /* ── مودال جزئیات محصول ── */
  const activeProduct = useMemo(
    () => products.find((p) => p.id === activeProductId) ?? null,
    [products, activeProductId]
  );

  const openProduct = useCallback(
    (id: string) => {
      setActiveProductId(id);
    },
    []
  );

  const closeProduct = useCallback(() => setActiveProductId(null), []);

  /* ── کاربران فروشگاه (پنل ادمین) ── */
  const addUser = useCallback(
    (u: AdminUser) => {
      setUsers((prev) => [u, ...prev]);
      showToast(`کاربر «${u.name}» ثبت شد`);
    },
    [showToast]
  );

  const toggleBlockUser = useCallback(
    (id: string) => {
      setUsers((prev) => {
        const next = prev.map((u) => (u.id === id ? { ...u, blocked: !u.blocked } : u));
        const target = next.find((u) => u.id === id);
        if (target) showToast(target.blocked ? "کاربر مسدود شد" : "کاربر فعال شد");
        return next;
      });
    },
    [showToast]
  );

  const removeUser = useCallback(
    (id: string) => {
      setUsers((prev) => {
        const target = prev.find((u) => u.id === id);
        if (target) showToast(`کاربر «${target.name}» حذف شد`);
        return prev.filter((u) => u.id !== id);
      });
    },
    [showToast]
  );

  /* ── مقالات مجله (پنل ادمین) ── */
  const addArticle = useCallback(
    (a: Article) => {
      setArticles((prev) => [a, ...prev]);
      showToast(`مقاله «${a.title}» ثبت شد`);
    },
    [showToast]
  );

  const updateArticle = useCallback(
    (a: Article) => {
      setArticles((prev) => prev.map((x) => (x.id === a.id ? { ...a } : x)));
      showToast(`مقاله «${a.title}» به‌روزرسانی شد`);
    },
    [showToast]
  );

  const deleteArticle = useCallback(
    (id: string) => {
      setArticles((prev) => {
        const target = prev.find((x) => x.id === id);
        if (target) showToast(`مقاله «${target.title}» حذف شد`);
        return prev.filter((x) => x.id !== id);
      });
    },
    [showToast]
  );

  const resetArticles = useCallback(() => {
    setArticles(staticArticles);
    showToast("فهرست مقالات به حالت اولیه بازگشت");
  }, [showToast]);

  /* ── ثبت سفارش از سبد خرید ── */
  const placeOrder = useCallback((): string | null => {
    if (cart.length === 0) return null;
    const items = cart
      .map((i) => ({
        name: products.find((p) => p.id === i.id)?.name ?? i.id,
        qty: i.qty,
      }))
      .filter((i) => i.qty > 0);
    const total = cartTotal;
    const id = `VS-${1043 + orders.length - sampleOrders.length}`;
    const order: Order = {
      id,
      customer: user?.name ?? "میهمان",
      phone: user?.phone ?? "—",
      items,
      total,
      status: "در انتظار تایید",
      date: new Intl.DateTimeFormat("fa-IR").format(new Date()),
    };
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    return id;
  }, [cart, cartTotal, products, user, orders.length]);

  const value = useMemo(
    () => ({
      cart,
      cartCount,
      cartTotal,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWish,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      resetProducts,
      user,
      login,
      logout,
      orders,
      placeOrder,
      activeProduct,
      openProduct,
      closeProduct,
      users,
      addUser,
      toggleBlockUser,
      removeUser,
      articles,
      addArticle,
      updateArticle,
      deleteArticle,
      resetArticles,
      toast,
      showToast,
      hydrated,
    }),
    [
      cart,
      cartCount,
      cartTotal,
      addToCart,
      setQty,
      removeFromCart,
      clearCart,
      wishlist,
      toggleWish,
      products,
      addProduct,
      updateProduct,
      deleteProduct,
      resetProducts,
      user,
      login,
      logout,
      orders,
      placeOrder,
      activeProduct,
      openProduct,
      closeProduct,
      users,
      addUser,
      toggleBlockUser,
      removeUser,
      articles,
      addArticle,
      updateArticle,
      deleteArticle,
      resetArticles,
      toast,
      showToast,
      hydrated,
    ]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useStore باید داخل StoreProvider استفاده شود");
  return ctx;
}
