"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { collections } from "@/lib/data";
import { faNum } from "@/lib/utils";

/** کارت‌های مجموعه‌های ویژه با ظاهرشدن آرام هنگام اسکرول (CSS سبک — بدون GSAP) */
export default function CollectionsGrid() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("rv-on");
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={root} className="col-grid grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {collections.map((c, i) => (
        <Link
          key={c.id}
          href={`/products`}
          className="col-card group relative block overflow-hidden rounded-[2.6rem] bg-cream2 shadow-soft transition-all duration-500 hover:shadow-card hover:-translate-y-1.5"
          style={{ transitionDelay: `${(i % 3) * 0.12}s` }}
        >
          {/* تصویر */}
          <div className="relative h-56 md:h-64 overflow-hidden">
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              decoding="async"
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-[1.07]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/55 via-burgundy-deep/5 to-transparent" />
            {/* شمارنده اقلام */}
            <span className="absolute top-5 left-5 bg-cream/90 text-[11px] font-bold text-olive-deep px-3.5 py-1.5 rounded-full">
              {faNum(c.items)} قلم کالا
            </span>
          </div>

          {/* متن روی تصویر */}
          <div className="absolute inset-x-0 bottom-0 p-6 pt-14 text-cream">
            <h3 className="text-xl font-extrabold">{c.name}</h3>
            <p className="mt-1.5 text-[12px] leading-6 text-cream/80 max-w-xs">{c.desc}</p>
            <span className="mt-3.5 inline-flex items-center gap-2 text-[13px] font-bold text-gold">
              مشاهده مجموعه
              <span className="grid place-items-center w-8 h-8 rounded-full bg-cream/15 border border-cream/25 transition-all duration-400 group-hover:bg-gold group-hover:text-olive-deep group-hover:-translate-x-1">
                <ArrowLeft size={14} />
              </span>
            </span>
          </div>
        </Link>
      ))}
    </div>
  );
}
