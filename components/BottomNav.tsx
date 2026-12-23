"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, LayoutGrid, Newspaper, Phone, ShoppingBag } from "lucide-react";
import { cx } from "@/lib/utils";

/**
 * منوی پایین موبایل — مستطیل گردگوشه با بوردر،
 * هر آیتم: آیکن + نام کوچک بخش در زیر آن.
 * انیمیشن‌ها کاملاً CSS (بدون GSAP) و بدون backdrop-blur برای روانی اسکرول.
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

  return (
    <nav
      aria-label="منوی اصلی"
      className="fx-navin md:hidden fixed bottom-3 inset-x-3 z-50"
    >
      <div className="rounded-2xl border border-sand2/70 bg-cream/95 shadow-card px-2 py-2">
        <ul className="stag-pop flex items-stretch justify-between" key={pathname}>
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
