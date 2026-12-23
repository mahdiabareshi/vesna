"use client";

import Link from "next/link";
import { categories } from "@/lib/data";
import { faNum } from "@/lib/utils";
import Reveal from "./anim/Reveal";

/**
 * دسته‌بندی‌ها — موبایل: اسکرول افقی با اسنپ
 * لپ‌تاپ: گرید ۸ ستونی که کل عرض صفحه را پر می‌کند
 */
export default function CategoryRow() {
  return (
    <Reveal className="relative mx-auto max-w-7xl px-4 md:px-8">
      <div className="no-scrollbar flex gap-3.5 overflow-x-auto py-2 snap-x snap-mandatory md:grid md:grid-cols-8 md:gap-3">
        {categories.map((c) => (
          <Link
            key={c.id}
            href={`/products?cat=${c.id}`}
            className="snap-start shrink-0 w-36 md:w-auto group"
          >
            <div className="chip-soft rounded-[1.8rem] p-2 pb-3 transition-all duration-500 group-hover:-translate-y-1.5 group-hover:shadow-soft group-hover:bg-cream">
              <div className="overflow-hidden rounded-[1.4rem]">
                <img
                  src={c.image}
                  alt={c.name}
                  loading="lazy"
                  className="w-full h-20 object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <p className="mt-2.5 text-center text-[13px] font-bold text-ink group-hover:text-olive transition-colors">
                {c.name}
              </p>
              <p className="mt-0.5 text-center text-[10px] text-muted">
                {faNum(c.count)} محصول
              </p>
            </div>
          </Link>
        ))}
      </div>
    </Reveal>
  );
}
