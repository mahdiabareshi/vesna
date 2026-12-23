"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { collections } from "@/lib/data";
import { faNum } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

/** کارت‌های مجموعه‌های ویژه با پارالاکس تصویر و ورود پلکانی */
export default function CollectionsGrid() {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const cards = Array.from(el.querySelectorAll<HTMLElement>(".col-card"));

      /* ورود کارت‌ها با IntersectionObserver */
      gsap.set(cards, { y: 56, opacity: 0, scale: 0.96, filter: "blur(6px)" });
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const idx = cards.indexOf(entry.target as HTMLElement);
              gsap.to(entry.target, {
                y: 0,
                opacity: 1,
                scale: 1,
                filter: "blur(0px)",
                duration: 0.9,
                delay: (idx % 3) * 0.12,
                ease: "power3.out",
              });
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.15, rootMargin: "0px 0px -6% 0px" }
      );
      cards.forEach((c) => io.observe(c));

      /* پارالاکس ملایم تصاویر — وابسته به موقعیت اسکرول */
      el.querySelectorAll<HTMLElement>(".col-img").forEach((img) => {
        gsap.fromTo(
          img,
          { yPercent: -7 },
          {
            yPercent: 7,
            ease: "none",
            scrollTrigger: {
              trigger: img.closest(".col-card"),
              start: "top bottom",
              end: "bottom top",
              scrub: 1,
            },
          }
        );
      });

      return () => io.disconnect();
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={root} className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {collections.map((c) => (
        <Link
          key={c.id}
          href={`/products`}
          className="col-card group relative block overflow-hidden rounded-[2.6rem] bg-cream2 shadow-soft transition-all duration-500 hover:shadow-card hover:-translate-y-1.5"
        >
          {/* تصویر */}
          <div className="relative h-56 md:h-64 overflow-hidden">
            <img
              src={c.image}
              alt={c.name}
              loading="lazy"
              className="col-img w-full h-full object-cover scale-[1.18] transition-transform duration-700 group-hover:scale-[1.24]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/55 via-burgundy-deep/5 to-transparent" />
            {/* شمارنده اقلام */}
            <span className="absolute top-5 left-5 bg-cream/90 backdrop-blur text-[11px] font-bold text-olive-deep px-3.5 py-1.5 rounded-full">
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
