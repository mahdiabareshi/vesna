"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { featuredIds } from "@/lib/data";
import { useStore } from "./StoreContext";
import ProductCard from "./ProductCard";
import Reveal from "./anim/Reveal";

/** منتخب‌های وسنا — از محصولات زنده فروشگاه (قابل مدیریت از پنل ادمین) */
export default function FeaturedProducts() {
  const { products } = useStore();

  const featured = products.filter((p) => featuredIds.includes(p.id));
  const list = featured.length > 0 ? featured : products.slice(0, 4);

  return (
    <section className="mt-14 md:mt-20 mx-auto max-w-7xl px-4 md:px-8">
      <Reveal className="flex items-end justify-between mb-7">
        <div className="flex flex-col gap-2">
          <span className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            پرطرفدارترین‌ها
          </span>
          <h2 className="text-2xl md:text-[2rem] font-extrabold text-olive-deep leading-snug">
            منتخب‌های وسنا
          </h2>
        </div>
        <Link
          href="/products"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-olive hover:text-burgundy transition-colors"
        >
          همه محصولات
          <ArrowLeft size={16} />
        </Link>
      </Reveal>
      <Reveal className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6" stagger={0.1}>
        {list.map((p) => (
          <ProductCard key={p.id} product={p} />
        ))}
      </Reveal>
    </section>
  );
}
