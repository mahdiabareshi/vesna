"use client";

import { useEffect, useRef, useState } from "react";
import {
  X,
  Heart,
  ShoppingCart,
  Star,
  Sofa,
  Ruler,
  ShieldCheck,
  Truck,
  Minus,
  Plus,
} from "lucide-react";
import gsap from "gsap";
import { useStore } from "./StoreContext";
import { categoryName } from "@/lib/data";
import { cx, faNum, faPrice } from "@/lib/utils";

/**
 * پنجره‌ی جزئیات محصول — در همان صفحه باز می‌شود (نه تب جدا).
 * مستطیل بزرگ با بوردر رادیوس؛ عکس بزرگ سمت چپ، توضیحات و مشخصات سمت راست.
 * بستن با Escape، کلیک روی پس‌زمینه یا دکمه‌ی ضربدر.
 */
export default function ProductModal() {
  const { activeProduct, closeProduct, addToCart, toggleWish, wishlist } = useStore();
  const overlay = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const [qty, setQty] = useState(1);
  const [colorIdx, setColorIdx] = useState(0);
  const open = activeProduct !== null;

  /* ریست انتخاب‌ها با هر محصول جدید */
  useEffect(() => {
    setQty(1);
    setColorIdx(0);
  }, [activeProduct?.id]);

  /* انیمیشن ورود */
  useEffect(() => {
    if (!open) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        overlay.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.3, ease: "power2.out" }
      );
      gsap.fromTo(
        panel.current,
        { y: 48, opacity: 0, scale: 0.95 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      );
      gsap.fromTo(
        ".pm-part",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, delay: 0.2, ease: "power2.out" }
      );
      gsap.fromTo(
        ".pm-photo",
        { scale: 1.12 },
        { scale: 1, duration: 1.1, ease: "expo.out", delay: 0.15 }
      );
    });
    return () => ctx.revert();
  }, [open]);

  /* بستن با Escape + قفل اسکرول صفحه */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && closeProduct();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, closeProduct]);

  if (!activeProduct) return null;
  const p = activeProduct;
  const wished = wishlist.has(p.id);

  return (
    <div
      ref={overlay}
      className="fixed inset-0 z-[75] grid place-items-center bg-olive-deep/50 backdrop-blur-sm px-3 md:px-4 py-6"
      onClick={closeProduct}
      role="dialog"
      aria-modal="true"
      aria-label={`جزئیات ${p.name}`}
    >
      <div
        ref={panel}
        className="relative card-soft max-w-4xl w-full shadow-card max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* دکمه بستن */}
        <button
          type="button"
          aria-label="بستن پنجره"
          onClick={closeProduct}
          className="absolute top-4 left-4 z-20 grid place-items-center w-10 h-10 rounded-full bg-cream text-ink/60 shadow-soft hover:text-burgundy hover:scale-110 transition-all duration-300"
        >
          <X size={18} />
        </button>

        <div className="grid md:grid-cols-2">
          {/* ── عکس بزرگ — سمت چپ ── */}
          <div className="order-1 md:order-2 p-4 md:p-5">
            <div className="relative overflow-hidden rounded-[2rem] bg-cream h-64 md:h-full min-h-[300px]">
              <img
                src={p.image}
                alt={p.name}
                className="pm-photo w-full h-full object-cover"
              />
              {p.tag && (
                <span className="absolute top-4 right-4 bg-olive text-cream text-[11px] font-bold px-3 py-1.5 rounded-full">
                  {p.tag}
                </span>
              )}
              <span className="absolute bottom-4 right-4 bg-cream/90 backdrop-blur text-[11px] font-bold text-olive-deep px-3.5 py-1.5 rounded-full flex items-center gap-1.5">
                <Star size={13} className="text-gold" fill="currentColor" strokeWidth={0} />
                {faNum(p.rating)} از ۵ — امتیاز مشتریان
              </span>
            </div>
          </div>

          {/* ── توضیحات و مشخصات — سمت راست ── */}
          <div className="order-2 md:order-1 px-6 md:px-8 py-6 md:py-9 flex flex-col">
            <span className="pm-part eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              {categoryName(p.category)}
            </span>

            <h2 className="pm-part mt-2 text-2xl md:text-[1.9rem] font-extrabold text-ink leading-snug">
              {p.name}
            </h2>

            <p className="pm-part mt-3 text-[13px] md:text-sm leading-7 text-ink/70">
              {p.desc}
            </p>

            {/* مشخصات */}
            <div className="pm-part mt-5 grid grid-cols-2 gap-2.5">
              <Spec icon={Sofa} label="جنس" value={p.material} />
              <Spec icon={Ruler} label="ابعاد" value={p.dims} />
              <Spec icon={ShieldCheck} label="گارانتی" value="۲۴ ماه ضمانت" />
              <Spec icon={Truck} label="ارسال" value="رایگان در تهران" />
            </div>

            {/* رنگ‌ها */}
            <div className="pm-part mt-5">
              <p className="text-[12px] font-bold text-ink/70 mb-2">رنگ‌های موجود:</p>
              <div className="flex items-center gap-2.5">
                {p.colors.map((c, i) => (
                  <button
                    key={c.name}
                    type="button"
                    aria-label={`رنگ ${c.name}`}
                    onClick={() => setColorIdx(i)}
                    title={c.name}
                    className={cx(
                      "w-9 h-9 rounded-full border-2 transition-all duration-300 grid place-items-center",
                      colorIdx === i
                        ? "border-burgundy scale-110"
                        : "border-sand2/70 hover:scale-105"
                    )}
                    style={{ backgroundColor: c.hex }}
                  >
                    {colorIdx === i && <span className="w-2 h-2 rounded-full bg-cream" />}
                  </button>
                ))}
                <span className="text-[12px] text-muted ms-1">{p.colors[colorIdx]?.name}</span>
              </div>
            </div>

            {/* تعداد + قیمت */}
            <div className="pm-part mt-6 flex items-center justify-between gap-3 flex-wrap">
              <div className="flex items-center gap-2 bg-cream2 rounded-full p-1.5 border border-sand2/50">
                <button
                  type="button"
                  aria-label="افزودن تعداد"
                  onClick={() => setQty((q) => Math.min(9, q + 1))}
                  className="grid place-items-center w-8 h-8 rounded-full bg-cream text-olive hover:bg-olive hover:text-cream transition-colors"
                >
                  <Plus size={15} />
                </button>
                <span className="w-7 text-center text-sm font-extrabold text-ink">
                  {faNum(qty)}
                </span>
                <button
                  type="button"
                  aria-label="کاهش تعداد"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  className="grid place-items-center w-8 h-8 rounded-full bg-cream text-ink/60 hover:text-burgundy transition-colors"
                >
                  <Minus size={15} />
                </button>
              </div>
              <div className="text-left">
                {qty > 1 && (
                  <p className="text-[11px] text-muted line-through">{faPrice(p.price)}</p>
                )}
                <p className="text-lg font-extrabold text-olive">
                  {faPrice(p.price * qty)}
                </p>
              </div>
            </div>

            {/* دکمه‌ها */}
            <div className="pm-part mt-6 flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => addToCart(p.id, p.name, qty)}
                className="btn-oval flex-1 justify-center bg-olive text-cream hover:bg-olive-deep"
              >
                <ShoppingCart size={17} strokeWidth={1.8} />
                افزودن به سبد خرید
              </button>
              <button
                type="button"
                aria-label={wished ? "حذف از علاقه‌مندی" : "افزودن به علاقه‌مندی"}
                onClick={() => toggleWish(p.id)}
                className={cx(
                  "grid place-items-center w-12 h-12 rounded-full border-2 transition-all duration-300",
                  wished
                    ? "bg-burgundy border-burgundy text-cream"
                    : "border-sand2 text-ink/50 hover:text-burgundy hover:border-burgundy/50"
                )}
              >
                <Heart size={19} strokeWidth={1.8} fill={wished ? "currentColor" : "none"} />
              </button>
            </div>

            <p className="pm-part mt-4 text-[11px] text-muted flex items-center gap-1.5">
              <ShieldCheck size={13} className="text-olive" />
              ۷ روز ضمانت بازگشت کالا — پرداخت امن و در محل
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ردیف مشخصات کوچک */
function Spec({
  icon: Icon,
  label,
  value,
}: {
  icon: typeof Sofa;
  label: string;
  value: string;
}) {
  return (
    <div className="flex items-center gap-2.5 chip-soft rounded-2xl px-3 py-2.5">
      <span className="grid place-items-center w-8 h-8 shrink-0 rounded-xl bg-olive/10 text-olive">
        <Icon size={15} strokeWidth={1.8} />
      </span>
      <div className="min-w-0">
        <p className="text-[10px] text-muted">{label}</p>
        <p className="text-[11px] font-bold text-ink truncate">{value}</p>
      </div>
    </div>
  );
}
