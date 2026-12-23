"use client";

import Link from "next/link";
import { ArrowLeft, BookOpen } from "lucide-react";
import { useStore } from "./StoreContext";
import Reveal from "./anim/Reveal";

type Props = {
  /** تعداد مقالات نمایش‌داده‌شده */
  limit?: number;
  showCta?: boolean;
};

/** بخش «مجله مبلمان و دکوراسیون» + بنر سبز لوبیایی «الهام‌بخش فضای زندگی شما» */
export default function BlogSection({ limit = 3, showCta = true }: Props) {
  const { articles } = useStore();
  /* فقط مقالات منتشرشده */
  const list = articles.filter((a) => a.published !== false).slice(0, limit);

  return (
    <section>
      <Reveal className="flex items-end justify-between mb-7">
        <div className="flex flex-col gap-2">
          <span className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            مجله وسنا
          </span>
          <h2 className="text-2xl md:text-[2rem] font-extrabold text-olive-deep leading-snug">
            مجله مبلمان و دکوراسیون
          </h2>
        </div>
        <Link
          href="/magazine"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-olive hover:text-burgundy transition-colors"
        >
          همه مقالات
          <ArrowLeft size={16} />
        </Link>
      </Reveal>

      <div className="grid gap-6 lg:grid-cols-[1fr_290px] items-stretch">
        {/* کارت‌های مقاله — در RTL سمت راست */}
        <Reveal
          className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3"
          stagger={0.12}
        >
          {list.map((a) => (
            <Link
              key={a.id}
              href="/magazine"
              className="group card-soft overflow-hidden flex flex-col transition-all duration-500 hover:-translate-y-1.5 hover:shadow-card"
            >
              <div className="relative overflow-hidden rounded-t-[2.4rem]">
                <img
                  src={a.image}
                  alt={a.title}
                  loading="lazy"
                  className="w-full h-44 object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-4 right-4 bg-cream/90 backdrop-blur text-[10px] font-bold text-olive-deep px-3 py-1 rounded-full">
                  {a.category}
                </span>
              </div>
              <div className="p-5 pt-4 flex flex-col flex-1">
                <h3 className="text-[15px] font-bold text-ink leading-7 group-hover:text-olive transition-colors">
                  {a.title}
                </h3>
                <p className="mt-1.5 text-xs leading-6 text-muted line-clamp-2">{a.excerpt}</p>
                <div className="mt-auto pt-4 flex items-center gap-1.5 text-[11px] font-semibold text-muted">
                  <BookOpen size={14} strokeWidth={1.6} className="text-olive" />
                  {a.minutes.toLocaleString("fa-IR")} دقیقه مطالعه
                </div>
              </div>
            </Link>
          ))}
        </Reveal>

        {/* بنر سبز لوبیایی — در RTL سمت چپ */}
        {showCta && (
          <Reveal>
            <div className="relative h-full min-h-[220px] bg-olive text-cream overflow-hidden rounded-[2.6rem] rounded-ss-[6rem] px-7 py-9 flex flex-col justify-center items-start">
              <svg
                className="absolute -top-6 -left-8 w-40 h-40 text-cream/10"
                viewBox="0 0 100 100"
                fill="currentColor"
                aria-hidden
              >
                <path d="M50 8 C74 20 88 44 84 66 C80 86 62 94 46 92 C28 90 12 78 14 58 C16 36 30 14 50 8 Z" />
              </svg>
              <p className="text-2xl font-extrabold leading-relaxed">
                الهام‌بخش
                <br />
                فضای زندگی شما
              </p>
              <Link href="/magazine" className="btn-oval mt-5 bg-cream text-olive-deep text-sm hover:bg-white">
                مشاهده مقالات
                <span className="btn-arrow grid place-items-center w-7 h-7 rounded-full bg-olive text-cream">
                  <ArrowLeft size={14} />
                </span>
              </Link>
            </div>
          </Reveal>
        )}
      </div>
    </section>
  );
}
