"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Newspaper, Phone, ShoppingBag } from "lucide-react";
import gsap from "gsap";
import { cx } from "@/lib/utils";

/**
 * منوی پایین موبایل — مستطیل گردگوشه با بوردر،
 * هر آیتم: آیکن + نام کوچک بخش در زیر آن
 */
const items = [
  { href: "/", label: "خانه", icon: Home },
  { href: "/products", label: "محصولات", icon: ShoppingBag },
  { href: "/collections", label: "مجموعه‌ها", icon: LayoutGrid },
  { href: "/magazine", label: "مجله", icon: Newspaper },
  { href: "/contact", label: "تماس", icon: Phone },
];

export default function BottomNav() {
  const pathname = usePathname();
  const ref = useRef<HTMLDivElement>(null);
  const first = useRef(true);

  /* ورود نرم نوار در اولین بارگذاری */
  useEffect(() => {
    if (!ref.current) return;
    if (first.current) {
      first.current = false;
      gsap.fromTo(
        ref.current,
        { y: 90, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.9, delay: 0.35, ease: "power3.out" }
      );
    }
  }, [pathname]);

  /* پاپ کوچک هنگام تغییر مسیر */
  useEffect(() => {
    if (!ref.current || first.current) return;
    gsap.fromTo(
      ref.current.querySelectorAll("a"),
      { scale: 0.9 },
      { scale: 1, duration: 0.4, stagger: 0.04, ease: "back.out(2.2)" }
    );
  }, [pathname]);

  return (
    <nav
      aria-label="منوی اصلی"
      className="md:hidden fixed bottom-3 inset-x-3 z-50"
      ref={ref}
    >
      <div
        className="rounded-2xl border border-sand2/70 bg-cream/90 backdrop-blur-xl shadow-card px-2 py-2"
        style={{ WebkitBackdropFilter: "blur(18px)" }}
      >
        <ul className="flex items-stretch justify-between">
          {items.map(({ href, label, icon: Icon }) => {
            const active = pathname === href;
            return (
              <li key={href} className="flex-1">
                <Link
                  href={href}
                  className={cx(
                    "relative flex flex-col items-center gap-1 rounded-xl py-1.5 transition-colors duration-300",
                    active ? "text-cream" : "text-ink/60"
                  )}
                >
                  {/* قرص پس‌زمینه‌ی فعال */}
                  {active && (
                    <span className="absolute inset-x-1 inset-y-0 rounded-xl bg-olive" />
                  )}
                  <span className="relative">
                    <Icon size={20} strokeWidth={active ? 2 : 1.6} />
                  </span>
                  <span className="relative text-[10px] font-semibold leading-none">
                    {label}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
}
