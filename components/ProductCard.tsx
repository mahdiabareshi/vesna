"use client";

import { useEffect, useRef } from "react";
import { Heart, ShoppingCart, Star, Eye } from "lucide-react";
import gsap from "gsap";
import { useStore } from "./StoreContext";
import { faPrice } from "@/lib/utils";
import { cx } from "@/lib/utils";
import type { Product } from "@/lib/data";

export default function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWish, wishlist, openProduct } = useStore();
  const wished = wishlist.has(product.id);
  const tiltRef = useRef<HTMLButtonElement>(null);

  /* ── تیلت سه‌بعدی ظریف عکس با حرکت ماوس (فقط نشانگر دقیق) ── */
  useEffect(() => {
    const el = tiltRef.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const ctx = gsap.context(() => {
      gsap.set(el, { transformPerspective: 750 });
      const rx = gsap.quickTo(el, "rotationX", { duration: 0.55, ease: "power2.out" });
      const ry = gsap.quickTo(el, "rotationY", { duration: 0.55, ease: "power2.out" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        ry(dx * 7);
        rx(dy * -7);
      };
      const leave = () =>
        gsap.to(el, { rotationX: 0, rotationY: 0, duration: 0.8, ease: "power3.out" });
      el.addEventListener("mousemove", move);
      el.addEventListener("mouseleave", leave);
      return () => {
        el.removeEventListener("mousemove", move);
        el.removeEventListener("mouseleave", leave);
      };
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <article className="group relative card-soft p-3 pb-4 flex flex-col transition-all duration-500 hover:-translate-y-2 hover:shadow-card">
      {/* دکمه علاقه‌مندی */}
      <button
        type="button"
        aria-label={wished ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"}
        onClick={(e) => {
          e.stopPropagation();
          toggleWish(product.id);
        }}
        className={cx(
          "absolute top-5 right-5 z-10 grid place-items-center w-9 h-9 rounded-full transition-all duration-300",
          wished
            ? "bg-burgundy text-cream scale-110"
            : "bg-cream text-ink/60 hover:text-burgundy hover:scale-110"
        )}
      >
        <Heart size={16} strokeWidth={1.8} fill={wished ? "currentColor" : "none"} />
      </button>

      {/* برچسب */}
      {product.tag && (
        <span className="absolute top-5 left-5 z-10 bg-olive text-cream text-[10px] font-bold px-2.5 py-1 rounded-full">
          {product.tag}
        </span>
      )}

      {/* تصویر — کلیک: باز شدن پنجره‌ی جزئیات در همان صفحه */}
      <button
        ref={tiltRef}
        type="button"
        aria-label={`مشاهده جزئیات ${product.name}`}
        onClick={() => openProduct(product.id)}
        className="relative block w-full overflow-hidden rounded-[1.9rem] bg-cream cursor-pointer"
      >
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="w-full h-44 md:h-40 object-cover transition-transform duration-700 group-hover:scale-[1.07]"
        />
        {/* لایه‌ی «مشاهده جزئیات» هنگام هاور */}
        <span className="absolute inset-0 hidden md:flex items-center justify-center gap-2 bg-olive-deep/35 backdrop-blur-[2px] text-cream text-[13px] font-bold opacity-0 group-hover:opacity-100 transition-all duration-400">
          <Eye size={17} strokeWidth={1.8} />
          مشاهده جزئیات
        </span>
      </button>

      {/* متن */}
      <div className="mt-3 px-2 flex-1 flex flex-col">
        <h3
          onClick={() => openProduct(product.id)}
          className="text-[0.95rem] font-bold text-ink leading-6 cursor-pointer hover:text-burgundy transition-colors"
        >
          {product.name}
        </h3>
        <div className="mt-1 flex items-center gap-1 text-gold">
          <Star size={13} fill="currentColor" strokeWidth={0} />
          <span className="text-[11px] font-semibold text-muted">
            {product.rating.toLocaleString("fa-IR")}
          </span>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2">
          <p className="text-sm font-extrabold text-olive whitespace-nowrap">
            {faPrice(product.price)}
          </p>
          <button
            type="button"
            aria-label={`افزودن ${product.name} به سبد خرید`}
            onClick={(e) => {
              e.stopPropagation();
              addToCart(product.id, product.name);
            }}
            className="grid place-items-center w-11 h-10 rounded-2xl bg-olive text-cream transition-all duration-300 hover:bg-olive-deep hover:scale-105 active:scale-95"
          >
            <ShoppingCart size={17} strokeWidth={1.8} />
          </button>
        </div>
      </div>
    </article>
  );
}
