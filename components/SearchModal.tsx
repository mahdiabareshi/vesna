"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { Search, X, ArrowLeft, PackageSearch } from "lucide-react";
import gsap from "gsap";
import { useStore } from "./StoreContext";
import { categoryName } from "@/lib/data";
import { faPrice } from "@/lib/utils";

type Props = {
  open: boolean;
  onClose: () => void;
};

/**
 * مودال جست‌وجو — ورود پلکانی با GSAP، نتایج زنده حین تایپ،
 * بستن با Escape یا کلیک روی پس‌زمینه
 */
export default function SearchModal({ open, onClose }: Props) {
  const { products, openProduct } = useStore();
  const [q, setQ] = useState("");
  const overlay = useRef<HTMLDivElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const input = useRef<HTMLInputElement>(null);

  /* انیمیشن ورود و خروج */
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
        { y: 40, opacity: 0, scale: 0.96, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.55,
          ease: "power3.out",
        }
      );
      gsap.fromTo(
        ".search-row",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.18, ease: "power2.out" }
      );
    });
    input.current?.focus();
    return () => ctx.revert();
  }, [open]);

  /* بستن با Escape + قفل اسکرول صفحه */
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  /* نتایج زنده */
  const results = useMemo(() => {
    const t = q.trim();
    if (!t) return [];
    return products
      .filter(
        (p) =>
          p.name.includes(t) ||
          categoryName(p.category).includes(t) ||
          (p.tag ?? "").includes(t)
      )
      .slice(0, 6);
  }, [q, products]);

  if (!open) return null;

  return (
    <div
      ref={overlay}
      className="fixed inset-0 z-[70] bg-olive-deep/45 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="جست‌وجو در محصولات"
    >
      <div
        ref={panel}
        className="mx-auto mt-20 md:mt-28 max-w-2xl px-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="card-soft overflow-hidden shadow-card">
          {/* ورودی جست‌وجو */}
          <div className="flex items-center gap-3 px-5 py-4 border-b border-sand2/50">
            <Search size={20} strokeWidth={1.8} className="text-olive shrink-0" />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="دنبال چه مبلمانی می‌گردید؟ مثلاً «مبل ال»…"
              className="flex-1 bg-transparent outline-none text-[15px] font-semibold text-ink placeholder:text-muted placeholder:font-normal"
            />
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن جست‌وجو"
              className="grid place-items-center w-9 h-9 rounded-full bg-cream2 text-ink/60 hover:text-burgundy hover:bg-sand/70 transition-colors"
            >
              <X size={17} />
            </button>
          </div>

          {/* نتایج */}
          <div className="max-h-[55vh] overflow-y-auto p-3">
            {q.trim() === "" && (
              <div className="px-4 py-8 text-center">
                <PackageSearch size={40} strokeWidth={1.3} className="mx-auto text-sand2" />
                <p className="mt-3 text-sm text-muted">
                  نام محصول یا دسته‌بندی را بنویسید تا فوری پیدایش کنیم.
                </p>
              </div>
            )}

            {q.trim() !== "" && results.length === 0 && (
              <p className="px-4 py-8 text-center text-sm text-muted">
                چیزی برای «{q}» پیدا نشد؛ عبارت دیگری را امتحان کنید.
              </p>
            )}

            {results.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => {
                  onClose();
                  /* باز شدن پنجره‌ی جزئیات در همان صفحه */
                  openProduct(p.id);
                }}
                className="search-row w-full text-right flex items-center gap-3.5 rounded-[1.4rem] p-2.5 hover:bg-cream2/80 transition-colors group"
              >
                <img
                  src={p.image}
                  alt={p.name}
                  className="w-14 h-14 rounded-2xl object-cover shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold text-ink truncate">{p.name}</p>
                  <p className="text-[11px] text-muted mt-0.5">{categoryName(p.category)}</p>
                </div>
                <div className="text-left shrink-0">
                  <p className="text-[13px] font-extrabold text-olive">{faPrice(p.price)}</p>
                  <span className="mt-1 inline-flex items-center gap-1 text-[11px] font-bold text-gold opacity-0 group-hover:opacity-100 transition-opacity">
                    مشاهده جزئیات
                    <ArrowLeft size={12} />
                  </span>
                </div>
              </button>
            ))}
          </div>

          {/* پایین مودال */}
          <div className="flex items-center justify-between px-5 py-3 border-t border-sand2/50 bg-cream/60">
            <span className="text-[11px] text-muted">Enter برای مشاهده همه نتایج</span>
            <Link
              href={q.trim() ? `/products?q=${encodeURIComponent(q.trim())}` : "/products"}
              onClick={onClose}
              className="inline-flex items-center gap-1.5 text-[12px] font-bold text-olive hover:text-burgundy transition-colors"
            >
              مشاهده همه محصولات
              <ArrowLeft size={14} />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
