"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Heart, Search, ShoppingCart, User } from "lucide-react";
import gsap from "gsap";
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
  const badgeRef = useRef<HTMLSpanElement>(null);
  const wishRef = useRef<HTMLSpanElement>(null);
  const toastRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLElement>(null);

  /* ── ورود استگر عناصر هدر هنگام بارگذاری صفحه ── */
  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".hd-part",
        { y: -16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.7, stagger: 0.05, ease: "power3.out" }
      );
    }, headerRef);
    return () => ctx.revert();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  /* پاپ نشان سبد خرید هنگام افزودن */
  useEffect(() => {
    if (cartCount > 0 && badgeRef.current) {
      gsap.fromTo(
        badgeRef.current,
        { scale: 0.4 },
        { scale: 1, duration: 0.55, ease: "elastic.out(1, 0.5)" }
      );
    }
  }, [cartCount]);

  /* پاپ نشان علاقه‌مندی‌ها */
  useEffect(() => {
    if (wishlist.size > 0 && wishRef.current) {
      gsap.fromTo(
        wishRef.current,
        { scale: 0.4 },
        { scale: 1, duration: 0.55, ease: "elastic.out(1, 0.5)" }
      );
    }
  }, [wishlist.size]);

  /* انیمیشن توست */
  useEffect(() => {
    if (toast && toastRef.current) {
      gsap.fromTo(
        toastRef.current,
        { y: 24, opacity: 0, scale: 0.94 },
        { y: 0, opacity: 1, scale: 1, duration: 0.45, ease: "power3.out" }
      );
    }
  }, [toast]);

  return (
    <>
      <header
        ref={headerRef}
        className={cx(
          "fixed top-0 inset-x-0 z-50 transition-all duration-500",
          scrolled
            ? "bg-cream/85 backdrop-blur-xl shadow-[0_10px_30px_-18px_rgb(70_55_30/0.35)]"
            : "bg-transparent"
        )}
      >
        <div className="mx-auto max-w-7xl px-4 md:px-8 h-16 md:h-20 flex items-center justify-between gap-4">
          {/* لوگو */}
          <div className="hd-part">
            <Logo />
          </div>

          {/* منوی اصلی — دسکتاپ */}
          <nav className="hidden md:flex items-center gap-7">
            {links.map((l) => {
              const active = pathname === l.href;
              return (
                <Link
                  key={l.href}
                  href={l.href}
                  className={cx(
                    "hd-part relative text-[0.92rem] font-semibold transition-colors duration-300",
                    active ? "text-burgundy" : "text-ink/70 hover:text-olive"
                  )}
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
          <div className="hd-part flex items-center gap-1.5 md:gap-2">
            <IconBtn label="جست‌وجو" onClick={() => setSearchOpen(true)}>
              <Search size={19} strokeWidth={1.7} />
            </IconBtn>
            <IconBtn label="علاقه‌مندی‌ها" href="/favorites">
              <Heart size={19} strokeWidth={1.7} />
              {wishlist.size > 0 && (
                <span
                  ref={wishRef}
                  className="absolute -top-1 -right-1 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-rose-cream text-burgundy-deep text-[10px] font-bold"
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
                  ref={badgeRef}
                  className="absolute -top-1 -right-1 grid place-items-center min-w-5 h-5 px-1 rounded-full bg-burgundy text-cream text-[10px] font-bold"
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
        <div
          ref={toastRef}
          className="fixed bottom-24 md:bottom-8 right-1/2 translate-x-1/2 z-[60] bg-olive-deep text-cream text-sm font-semibold px-5 py-3 rounded-full shadow-card whitespace-nowrap"
        >
          {toast}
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
