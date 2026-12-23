"use client";

import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import gsap from "gsap";
import { categoryName, categories } from "@/lib/data";
import { cx, faNum } from "@/lib/utils";
import ProductCard from "@/components/ProductCard";
import { useStore } from "@/components/StoreContext";
import { SearchX } from "lucide-react";

const filters = [{ id: "all", name: "همه محصولات" }, ...categories.map((c) => ({ id: c.id, name: c.name }))];

/** گرید محصولات با فیلتر دسته‌بندی، جست‌وجو و انیمیشن GSAP هنگام تغییر */
export default function ProductsGrid() {
  const params = useSearchParams();
  const { products } = useStore();
  const initial = params.get("cat") ?? "all";
  const q = params.get("q") ?? "";
  const [active, setActive] = useState(initial);
  const gridRef = useRef<HTMLDivElement>(null);

  /* فیلتر دسته‌بندی + جست‌وجوی متنی */
  const list = products.filter((p) => {
    const okCat = active === "all" || p.category === active;
    const okQ =
      q.trim() === "" ||
      p.name.includes(q.trim()) ||
      categoryName(p.category).includes(q.trim());
    return okCat && okQ;
  });

  /* انیمیشن ورود کارت‌ها با هر تغییر فیلتر */
  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        grid.querySelectorAll(".p-card"),
        { y: 34, opacity: 0, scale: 0.96, filter: "blur(5px)" },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          filter: "blur(0px)",
          duration: 0.65,
          stagger: 0.06,
          ease: "power3.out",
        }
      );
    }, grid);
    return () => ctx.revert();
  }, [active, q, products.length]);

  return (
    <div>
      {/* نوار نتیجه جست‌وجو */}
      {q.trim() !== "" && (
        <div className="chip-soft rounded-full px-5 py-3 text-sm text-ink/75 flex items-center gap-2">
          نتایج جست‌وجو برای
          <span className="font-extrabold text-burgundy">«{q.trim()}»</span>
          <span className="text-[11px] text-muted">({faNum(list.length)} محصول)</span>
        </div>
      )}

      {/* چیپ‌های فیلتر */}
      <div className="no-scrollbar flex gap-2.5 overflow-x-auto pb-2 mt-1">
        {filters.map((f) => (
          <button
            key={f.id}
            type="button"
            onClick={() => setActive(f.id)}
            className={cx(
              "shrink-0 rounded-full px-5 py-2.5 text-[13px] font-bold transition-all duration-300 border",
              active === f.id
                ? "bg-olive text-cream border-olive shadow-soft scale-[1.03]"
                : "chip-soft text-ink/70 hover:border-olive-soft hover:text-olive"
            )}
          >
            {f.name}
            <span className="ms-1.5 text-[10px] opacity-70">
              {faNum(f.id === "all" ? products.length : products.filter((p) => p.category === f.id).length)}
            </span>
          </button>
        ))}
      </div>

      {/* گرید */}
      <div
        ref={gridRef}
        className="mt-7 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
      >
        {list.map((p) => (
          <div key={p.id} className="p-card">
            <ProductCard product={p} />
          </div>
        ))}
      </div>

      {list.length === 0 && (
        <div className="mt-16 text-center">
          <SearchX size={44} strokeWidth={1.3} className="mx-auto text-sand2" />
          <p className="mt-4 text-sm text-muted leading-7">
            فعلاً محصولی با این شرایط پیدا نشد.
            <br />
            دسته‌بندی دیگری را امتحان کنید یا از پنل مدیریت محصول جدید اضافه کنید.
          </p>
        </div>
      )}
    </div>
  );
}
