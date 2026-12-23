"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { heroSlides } from "@/lib/data";
import { cx } from "@/lib/utils";
import Magnetic from "./anim/Magnetic";

/**
 * بنر «مجموعه‌ی ویژه» — شروع سایت؛ حباب زرشکی + عکس مبل + انیمیشن‌های CSS سبک
 * ورود تدریجی، کراس‌فید اسلایدها، پخش خودکار
 */
export default function HeroSlider() {
  const [idx, setIdx] = useState(0);
  const [paused, setPaused] = useState(false);

  /* ── تعویض اسلاید: کراس‌فید تصویر با transition در CSS
     (متن با key={idx} دوباره mount می‌شود و انیمیشن CSS اجرا می‌شود) */

  /* ── پخش خودکار ── */
  useEffect(() => {
    if (paused) return;
    const t = setTimeout(() => setIdx((i) => (i + 1) % heroSlides.length), 6500);
    return () => clearTimeout(t);
  }, [idx, paused]);

  const slide = heroSlides[idx];

  return (
    <section
      className="mx-auto max-w-7xl px-4 md:px-8 pt-24 md:pt-28"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* سرتیتر بخش */}
      <div className="flex items-end justify-between mb-6">
        <div className="flex flex-col gap-2">
          <span className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-gold" />
            کالکشن‌های منتخب
          </span>
          <h2 className="text-2xl md:text-[2rem] font-extrabold text-olive-deep leading-snug">
            مجموعه‌ی ویژه
          </h2>
        </div>
        <Link
          href="/collections"
          className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold text-olive hover:text-burgundy transition-colors"
        >
          همه‌ی مجموعه‌ها
          <ArrowLeft size={16} />
        </Link>
      </div>

      <div className="hero-shell relative rounded-[2.6rem] md:rounded-[3rem] overflow-hidden shadow-card bg-cream2 md:h-[550px]">
        {/* ── تصاویر اسلایدها ── */}
        <div className="relative md:absolute md:left-0 md:top-0 md:h-full md:w-[54%] h-64 w-full z-[1]">
          {heroSlides.map((s, i) => (
            <div
              key={s.id}
              className="hero-photo absolute inset-0 rounded-t-[2.6rem] md:rounded-t-none md:rounded-e-[4.5rem] overflow-hidden"
              style={{ opacity: i === idx ? 1 : 0 }}
            >
              <img
                src={s.image}
                alt={s.titleA}
                loading={i === 0 ? "eager" : "lazy"}
                fetchPriority={i === 0 ? "high" : "auto"}
                className={cx("hero-img w-full h-full object-cover", i === idx ? "hi-active" : "hi-idle")}
              />
              {/* پوشش گرم */}
              <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/25 via-transparent to-transparent" />
            </div>
          ))}
        </div>

        {/* ── حباب زرشکی + متن ── */}
        <div className="relative md:absolute md:right-0 md:top-0 md:h-full md:w-[52%] z-[2]">
          {/* لایه‌ی پس‌زمینه‌ی دوم برای عمق */}
          <div className="hero-blob hero-blob-in absolute inset-0 md:inset-y-3 md:right-2 bg-burgundy-soft/50 rounded-t-[2.8rem] md:rounded-t-none md:rounded-ss-[5rem]" style={{ borderRadius: undefined }} />
          <div
            className="hero-blob hero-blob-in absolute inset-0 bg-burgundy text-cream md:inset-y-0 md:right-0 md:w-full px-7 md:px-12 lg:px-14 py-10 md:py-0 md:flex md:flex-col md:justify-center"
            style={{
              borderRadius:
                "2.6rem 2.6rem 1.4rem 1.4rem / 2.6rem 2.6rem 1.4rem 1.4rem",
            }}
          >
            <div className="md:hidden absolute inset-0 md:hidden" />
            <div className="slide-text relative md:max-w-[26rem]" key={idx}>
              <span className="hero-part inline-flex items-center gap-2 text-[11px] font-bold text-rose-cream/90 bg-cream/10 border border-cream/15 rounded-full px-3.5 py-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-gold" />
                {slide.badge}
              </span>
              <h1 className="hero-part mt-4 text-3xl md:text-[2.6rem] font-extrabold leading-[1.35] text-cream">
                {slide.titleA}
                <br />
                <span className="text-rose-cream">{slide.titleB}</span>
              </h1>
              <p className="hero-part mt-3 text-[13px] md:text-sm leading-7 text-cream/70 max-w-xs">
                {slide.desc}
              </p>
              <div className="hero-part mt-6">
                <Magnetic>
                  <Link href={slide.href} className="btn-oval bg-cream text-olive-deep hover:bg-white">
                    {slide.cta}
                    <span className="btn-arrow grid place-items-center w-8 h-8 rounded-full bg-olive text-cream">
                      <ArrowLeft size={15} />
                    </span>
                  </Link>
                </Magnetic>
              </div>

              {/* نقطه‌های اسلاید */}
              <div className="hero-part mt-7 md:mt-10 flex items-center gap-2">
                {heroSlides.map((s, i) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`اسلاید ${i + 1}`}
                    onClick={() => setIdx(i)}
                    className={cx(
                      "h-2.5 rounded-full transition-all duration-500",
                      i === idx ? "w-8 bg-gold" : "w-2.5 bg-cream/35 hover:bg-cream/60"
                    )}
                  />
                ))}
                <span className="ms-3 text-[10px] text-cream/50 font-semibold">
                  {(idx + 1).toLocaleString("fa-IR")} / {heroSlides.length.toLocaleString("fa-IR")}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
