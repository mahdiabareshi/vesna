"use client";

import Link from "next/link";
import { Heart } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/components/StoreContext";

/** صفحه علاقه‌مندی‌ها — محصولاتی که کاربر قلب‌شان را زده است */
export default function FavoritesPage() {
  const { wishlist, products } = useStore();
  const list = products.filter((p) => wishlist.has(p.id));

  return (
    <main className="pb-6">
      <PageHeader
        title="علاقه‌مندی‌های من"
        desc="فهرست محبوب‌ترین‌های شما"
        crumbs={[{ label: "علاقه‌مندی‌ها" }]}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-8 mt-8">
        {list.length === 0 ? (
          <div className="card-soft py-16 text-center">
            <Heart size={52} strokeWidth={1.2} className="mx-auto text-sand2" />
            <p className="mt-4 font-extrabold text-ink">هنوز چیزی را لایک نکرده‌اید</p>
            <p className="mt-1.5 text-sm text-muted leading-7">
              روی قلب هر محصول بزنید تا اینجا ذخیره شود؛
              <br />
              علاقه‌مندی‌ها حتی بعد از بستن مرورگر هم می‌مانند.
            </p>
            <Link
              href="/products"
              className="btn-oval mt-6 bg-olive text-cream hover:bg-olive-deep"
            >
              دیدن محصولات
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {list.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
