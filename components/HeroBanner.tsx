"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import gsap from "gsap";
import { withBase } from "@/lib/utils";

/**
 * هیروی جدید وسنا —
 * سمت چپ: عکس مبل شیک، رنگ زرشکی که کم‌کم به سمت راست کم‌رنگ می‌شود
 * و بیش از نیمه‌ی کادر سفید است؛ روی بخش سفید: نام برند و توضیح کوچک.
 * انیمیشن‌ها: ورود تدریجی با GSAP + پارالاکس ماوس روی عکس.
 */
export default function HeroBanner() {
  const root = useRef<HTMLDivElement>(null);

  /* ── انیمیشن ورود (یک‌بار) ── */
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });
      tl.fromTo(
        ".hb-card",
        { y: 60, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 1 }
      )
        /* عکس از لبه‌ی چپ به سمت راست باز می‌شود */
        .fromTo(
          ".hb-photo",
          { clipPath: "inset(0 100% 0 0)" },
          { clipPath: "inset(0 0% 0 0)", duration: 1.35, ease: "expo.out" },
          "-=0.7"
        )
        .fromTo(
          ".hb-haze",
          { opacity: 0 },
          { opacity: 1, duration: 1, ease: "power2.out" },
          "-=0.9"
        )
        .fromTo(
          ".hb-part",
          { y: 28, opacity: 0, filter: "blur(6px)" },
          {
            y: 0,
            opacity: 1,
            filter: "blur(0px)",
            duration: 0.8,
            stagger: 0.11,
            ease: "power3.out",
          },
          "-=0.85"
        )
        .fromTo(
          ".hb-gold",
          { scaleX: 0, transformOrigin: "right center" },
          { scaleX: 1, duration: 0.8, ease: "expo.out" },
          "-=0.5"
        )
        .fromTo(
          ".hb-chip",
          { y: 18, opacity: 0, scale: 0.9 },
          { y: 0, opacity: 1, scale: 1, duration: 0.6, stagger: 0.09, ease: "back.out(1.7)" },
          "-=0.6"
        );
    }, el);
    return () => ctx.revert();
  }, []);

  /* ── پارالاکس ملایم ماوس ── */
  useEffect(() => {
    if (window.matchMedia("(pointer: coarse)").matches) return;
    const el = root.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      const photoX = gsap.quickTo(".hb-parallax", "x", { duration: 1, ease: "power3.out" });
      const photoY = gsap.quickTo(".hb-parallax", "y", { duration: 1, ease: "power3.out" });
      const textX = gsap.quickTo(".hb-text", "x", { duration: 1.2, ease: "power3.out" });
      const move = (e: MouseEvent) => {
        const r = el.getBoundingClientRect();
        const dx = (e.clientX - r.left) / r.width - 0.5;
        const dy = (e.clientY - r.top) / r.height - 0.5;
        photoX(dx * 14);
        photoY(dy * 10);
        textX(dx * -6);
      };
      const leave = () => {
        photoX(0);
        photoY(0);
        textX(0);
      };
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
    <section className="mx-auto max-w-7xl px-4 md:px-8 pt-24 md:pt-28" ref={root}>
      <div
        className="hb-card relative min-h-[470px] md:min-h-[540px] rounded-[2.6rem] md:rounded-[3rem] overflow-hidden shadow-card opacity-0 bg-white"
      >
        {/* پس‌زمینه‌ی سفید در موبایل */}
        <div className="absolute inset-0 bg-white md:hidden" />
        {/* رنگ زرشکی سمت چپ که کم‌کم به سمت راست کم‌رنگ می‌شود؛ بیش از نیمه سفید — دسکتاپ */}
        <div
          className="absolute inset-0 hidden md:block"
          style={{
            background:
              "linear-gradient(to right, #5e1f2e 0%, #6b2536 20%, rgba(124,45,62,0.45) 36%, rgba(255,253,248,0.96) 55%, #ffffff 70%)",
          }}
        />
        {/* ── عکس مبل شیک — سمت چپ ── */}
        <div className="hb-parallax relative h-60 w-full md:absolute md:left-0 md:top-0 md:h-full md:w-[47%] z-[1]">
          <div className="hb-photo absolute inset-0 overflow-hidden">
            <img
              src={withBase("/images/hero-1.jpg")}
              alt="مبل شیک و مدرن فروشگاه مبلمان وسنا"
              className="w-full h-full object-cover"
            />
          </div>
          {/* لایه‌ی محو — عکس کم‌کم در رنگ پس‌زمینه حل می‌شود */}
          <div
            className="hb-haze absolute inset-0 hidden md:block"
            style={{
              background:
                "linear-gradient(to right, rgba(94,31,46,0) 42%, rgba(107,37,54,0.72) 74%, rgba(107,37,54,0.96) 100%)",
            }}
          />
          {/* در موبایل: عکس به سمت سفیدِ پایین محو می‌شود */}
          <div
            className="hb-haze absolute inset-0 md:hidden"
            style={{
              background:
                "linear-gradient(to top, rgba(255,255,255,0.98) 0%, rgba(255,255,255,0.55) 26%, rgba(94,31,46,0) 60%)",
            }}
          />
        </div>

        {/* ── نام و توضیح کوچک — روی بخش سفید سمت راست ── */}
        <div className="hb-text relative z-[2] px-6 md:px-0 pb-10 md:pb-0 pt-2 md:pt-0 md:absolute md:right-0 md:top-0 md:h-full md:w-[56%] flex flex-col justify-center">
          <div className="md:max-w-[24rem] lg:max-w-[27rem] md:me-auto md:pe-2 lg:pe-10">
            <span className="hb-part eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-burgundy" />
              فروشگاه مبلمان و دکوراسیون
            </span>

            <h1 className="hb-part mt-3 text-4xl md:text-[3.4rem] font-extrabold text-ink leading-[1.25]">
              <span className="text-burgundy">وسنا</span>؛ هنرِ
              <br />
              نشستنِ راحت
            </h1>

            <div className="hb-gold mt-4 h-[3px] w-24 rounded-full bg-gradient-to-l from-gold to-transparent" />

            <p className="hb-part mt-4 text-[13px] md:text-[15px] leading-7 md:leading-8 text-muted max-w-md">
              مبلمان شیک و کلاسیک برای خانه‌ی رویایی شما؛ با طراحیِ مدرن،
              راحتیِ بی‌نظیر و کیفیتی که سال‌ها همراهتان می‌ماند.
            </p>

            <div className="hb-part mt-7 flex flex-wrap items-center gap-3">
              <Link href="/collections" className="btn-oval bg-burgundy text-cream hover:bg-burgundy-deep">
                مشاهده مجموعه‌ها
                <span className="btn-arrow grid place-items-center w-8 h-8 rounded-full bg-cream text-burgundy">
                  <ArrowLeft size={15} />
                </span>
              </Link>
              <Link
                href="/products"
                className="inline-flex items-center gap-1.5 text-sm font-bold text-ink/70 hover:text-burgundy transition-colors px-2 py-3"
              >
                همه‌ی محصولات
              </Link>
            </div>

            {/* چیپ‌های کوچک اعتماد */}
            <div className="hb-part mt-8 hidden sm:flex items-center gap-2.5">
              <span className="hb-chip chip-soft rounded-full px-4 py-2 text-[11px] font-bold text-ink/70">
                ارسال سریع سراسر کشور
              </span>
              <span className="hb-chip chip-soft rounded-full px-4 py-2 text-[11px] font-bold text-ink/70">
                ۷ روز ضمانت بازگشت
              </span>
            </div>
          </div>
        </div>

        {/* ── جزئیات تزئینی ── */}
        <svg
          className="hidden md:block absolute top-8 left-[46%] w-16 h-16 text-gold/40 z-[3] pointer-events-none"
          viewBox="0 0 100 100"
          fill="currentColor"
          aria-hidden
        >
          <path d="M50 6 L58 38 L92 42 L64 62 L72 94 L50 74 L28 94 L36 62 L8 42 L42 38 Z" opacity="0.55" />
        </svg>
      </div>
    </section>
  );
}
