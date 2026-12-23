"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Search, ShoppingCart, User } from "lucide-react";
import Logo from "./Logo";
import SearchModal from "./SearchModal";
import { useStore } from "./StoreContext";
import { cx } from "@/lib/utils";

const links = [
  { href: "/", label: "خانه" },
  { href: "/products", label: "محصولات" },
  { href: "/collections", label: "مجموعه‌ها" },
  { href: "/magazine", label: "مجله ما" },
  { href: "/contact", label: "تماس با ما" },
];

export default function Header() {
  const pathname = usePathname();
  const { cartCount, wishlist, toast } = useStore();
  const [scrolled, setScrolled] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <>
      <header
        className={cx(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-cream/95 shadow-[0_10px_30px_-18px_rgb(70_55_30/0.35)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* لوگو */}
          <div className="fx-down" style={{ animationDelay: "0.05s" }}>
            <Logo />
          </div>

          {/* منوی اصلی — دسکتاپ */}
          <nav className="hidden md:flex items-center gap-7">
            {links.map((l, i) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cx(
                    "fx-down relative text-[0.92rem] font-semibold transition-colors duration-300",
                    active ? "text-burgundy" : "text-ink/70 hover:text-olive"
                  )}
                  style={{ animationDelay: `${0.1 + i * 0.05}s` }}
                >
                  {l.label}
                  <span
                    className={cx(
                      "absolute -bottom-2 right-1/2 translate-x-1/2 h-[3px] rounded-full bg-burgundy transition-all duration-500",
                      active ? "w-6 opacity-100" : "w-0 opacity-0"
                    )}
                  />
                </Link>
              );
            })}
          </nav>

          {/* آیکن‌ها */}
          <div className="fx-down flex items-center gap-1.5 md:gap-2" style={{ animationDelay: "0.4s" }}>
            <IconBtn label="جست‌وجو" onClick={() => setSearchOpen(true)}>
              <Search size={19} strokeWidth={1.7} />
            </IconBtn>
            <IconBtn label="علاقه‌مندی‌ها" href="/favorites">
              <Heart size={19} strokeWidth={1.7} />
              {wishlist.size > 0 && (
                <span
                  key={wishlist.size}
                  className="fx-badge absolute -top-1 -right-1 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-rose-cream text-burgundy-deep text-[10px] font-bold"
                >
                  {wishlist.size.toLocaleString("fa-IR")}
                </span>
              )}
            </IconBtn>
            <IconBtn label="حساب کاربری" href="/account">
              <User size={19} strokeWidth={1.7} />
            </IconBtn>
            <IconBtn label="سبد خرید" href="/cart">
              <ShoppingCart size={19} strokeWidth={1.7} />
              {cartCount > 0 && (
                <span
                  key={cartCount}
                  className="fx-badge absolute -top-1 -right-1 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-burgundy text-cream text-[10px] font-bold"
                >
                  {cartCount.toLocaleString("fa-IR")}
                </span>
              )}
            </IconBtn>
          </div>
        </div>
      </header>

      {/* مودال جست‌وجو */}
      <SearchModal open={searchOpen} onClose={() => setSearchOpen(false)} />

      {/* توست اعلان */}
      {toast && (
        <div className="fixed bottom-24 md:bottom-8 right-1/2 translate-x-1/2 z-[60]">
          <div
            key={toast}
            className="fx-up bg-olive-deep text-cream text-sm font-semibold px-5 py-3 rounded-full shadow-card whitespace-nowrap"
            style={{ "--ay": "18px" } as React.CSSProperties}
          >
            {toast}
          </div>
        </div>
      )}
    </>
  );
}

function IconBtn({
  children,
  label,
  href,
  onClick,
  className,
}: {
  children: React.ReactNode;
  label: string;
  href?: string;
  onClick?: () => void;
  className?: string;
}) {
  const cls = cx(
    "relative grid place-items-center w-10 h-10 rounded-full bg-cream2/80 text-ink/75 hover:text-olive hover:bg-sand/70 transition-all duration-300 hover:scale-105",
    className
  );
  if (href)
    return (
      <Link href={href} aria-label={label} className={cls}>
        {children}
      </Link>
    );
  return (
    <button aria-label={label} className={cls} type="button" onClick={onClick}>
      {children}
    </button>
  );
}
