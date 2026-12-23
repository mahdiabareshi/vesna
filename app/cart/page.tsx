"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Trash2,
  Minus,
  Plus,
  ShoppingBag,
  Truck,
  ShieldCheck,
  PartyPopper,
} from "lucide-react";
import gsap from "gsap";
import PageHeader from "@/components/PageHeader";
import { useStore } from "@/components/StoreContext";
import { categoryName } from "@/lib/data";
import { faNum, faPrice } from "@/lib/utils";

/** صفحه سبد خرید — تغییر تعداد، حذف، جمع کل و ثبت سفارش نمایشی */
export default function CartPage() {
  const { cart, cartTotal, setQty, removeFromCart, clearCart, products, placeOrder } =
    useStore();
  const [done, setDone] = useState<string | null>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const sideRef = useRef<HTMLDivElement>(null);

  /* ورود پلکانی اقلام */
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".cart-row"),
        { x: 40, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.55, stagger: 0.07, ease: "power3.out" }
      );
    }, el);
    return () => ctx.revert();
  }, [cart.length]);

  useEffect(() => {
    if (sideRef.current) {
      gsap.fromTo(
        sideRef.current,
        { y: 30, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.6, delay: 0.2, ease: "power3.out" }
      );
    }
  }, []);

  /* اورلی ثبت موفق سفارش */
  useEffect(() => {
    if (done) {
      gsap.fromTo(
        ".order-done",
        { scale: 0.85, opacity: 0 },
        { scale: 1, opacity: 1, duration: 0.5, ease: "back.out(1.7)" }
      );
    }
  }, [done]);

  const rows = cart
    .map((i) => ({ ...i, product: products.find((p) => p.id === i.id) }))
    .filter((r) => r.product);

  const submit = () => {
    const id = placeOrder();
    if (id) setDone(id);
  };

  return (
    <main className="pb-6">
      <PageHeader
        title="سبد خرید"
        desc="بررسی نهایی اقلام انتخابی"
        crumbs={[{ label: "سبد خرید" }]}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-8 mt-8">
        {rows.length === 0 ? (
          /* حالت خالی */
          <div className="card-soft py-16 text-center">
            <ShoppingBag size={52} strokeWidth={1.2} className="mx-auto text-sand2" />
            <p className="mt-4 font-extrabold text-ink">سبد خرید شما خالی است</p>
            <p className="mt-1.5 text-sm text-muted">
              هنوز چیزی انتخاب نکرده‌اید؛ از میان مجموعه‌های وسنا دیدن کنید.
            </p>
            <Link
              href="/products"
              className="btn-oval mt-6 bg-olive text-cream hover:bg-olive-deep"
            >
              رفتن به فروشگاه
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1fr_360px] gap-6 items-start">
            {/* اقلام سبد */}
            <div ref={listRef} className="flex flex-col gap-4">
              {rows.map(({ product, qty }) => (
                <div
                  key={product!.id}
                  className="cart-row card-soft p-4 flex items-center gap-4"
                >
                  <img
                    src={product!.image}
                    alt={product!.name}
                    className="w-24 h-24 rounded-[1.6rem] object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-bold text-ink truncate">{product!.name}</p>
                    <p className="text-[12px] text-muted mt-1">
                      {categoryName(product!.category)}
                    </p>
                    <p className="mt-2 text-sm font-extrabold text-olive md:hidden">
                      {faPrice(product!.price * qty)}
                    </p>

                    {/* تغییر تعداد */}
                    <div className="mt-3 inline-flex items-center gap-1 bg-cream rounded-full border border-sand2/50 p-1">
                      <button
                        type="button"
                        aria-label="افزایش تعداد"
                        onClick={() => setQty(product!.id, qty + 1)}
                        className="grid place-items-center w-8 h-8 rounded-full bg-cream2 text-olive hover:bg-olive hover:text-cream transition-colors"
                      >
                        <Plus size={15} />
                      </button>
                      <span className="w-8 text-center text-sm font-extrabold">
                        {faNum(qty)}
                      </span>
                      <button
                        type="button"
                        aria-label="کاهش تعداد"
                        onClick={() =>
                          qty > 1 ? setQty(product!.id, qty - 1) : removeFromCart(product!.id)
                        }
                        className="grid place-items-center w-8 h-8 rounded-full bg-cream2 text-ink/60 hover:bg-burgundy hover:text-cream transition-colors"
                      >
                        {qty > 1 ? <Minus size={15} /> : <Trash2 size={14} />}
                      </button>
                    </div>
                  </div>

                  <div className="hidden md:block text-left shrink-0">
                    <p className="text-[11px] text-muted">قیمت کل</p>
                    <p className="mt-1 text-base font-extrabold text-olive">
                      {faPrice(product!.price * qty)}
                    </p>
                  </div>

                  <button
                    type="button"
                    aria-label={`حذف ${product!.name} از سبد`}
                    onClick={() => removeFromCart(product!.id)}
                    className="grid place-items-center w-10 h-10 rounded-full text-ink/45 hover:text-burgundy hover:bg-burgundy/10 transition-colors shrink-0"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>
              ))}

              <button
                type="button"
                onClick={clearCart}
                className="self-start text-[12px] font-semibold text-muted hover:text-burgundy transition-colors inline-flex items-center gap-1.5 mt-1"
              >
                <Trash2 size={14} />
                خالی کردن کل سبد
              </button>
            </div>

            {/* خلاصه سفارش */}
            <aside ref={sideRef} className="card-soft p-6 lg:sticky lg:top-24">
              <h2 className="font-extrabold text-ink">خلاصه سفارش</h2>
              <div className="mt-4 space-y-3 text-sm">
                <div className="flex items-center justify-between text-ink/70">
                  <span>تعداد اقلام</span>
                  <span className="font-bold">
                    {faNum(rows.reduce((s, r) => s + r.qty, 0))} عدد
                  </span>
                </div>
                <div className="flex items-center justify-between text-ink/70">
                  <span>هزینه ارسال</span>
                  <span className="font-bold text-olive inline-flex items-center gap-1">
                    <Truck size={14} />
                    رایگان
                  </span>
                </div>
                <div className="h-px bg-sand2/60" />
                <div className="flex items-center justify-between">
                  <span className="font-bold text-ink">مبلغ نهایی</span>
                  <span className="text-lg font-extrabold text-burgundy">
                    {faPrice(cartTotal)}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={submit}
                className="btn-oval w-full justify-center mt-6 bg-burgundy text-cream hover:bg-burgundy-deep"
              >
                ثبت سفارش
              </button>

              <p className="mt-4 flex items-start gap-2 text-[11px] leading-5 text-muted">
                <ShieldCheck size={15} className="shrink-0 mt-0.5 text-olive" />
                این یک نسخه نمایشی است؛ پرداخت واقعی انجام نمی‌شود و سفارش در
                پنل مدیریت قابل مشاهده است.
              </p>
            </aside>
          </div>
        )}
      </div>

      {/* اورلی موفقیت */}
      {done && (
        <div className="fixed inset-0 z-[80] grid place-items-center bg-olive-deep/50 backdrop-blur-sm px-4">
          <div className="order-done card-soft max-w-sm w-full p-8 text-center shadow-card">
            <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-olive/10 text-olive">
              <PartyPopper size={28} strokeWidth={1.6} />
            </span>
            <h3 className="mt-4 text-lg font-extrabold text-ink">سفارش شما ثبت شد!</h3>
            <p className="mt-2 text-sm text-muted leading-7">
              کد پیگیری سفارش:
              <span className="font-extrabold text-burgundy ms-1.5" dir="ltr">
                {done}
              </span>
            </p>
            <div className="mt-6 flex items-center gap-3 justify-center">
              <Link href="/account" className="btn-oval bg-olive text-cream hover:bg-olive-deep">
                سفارش‌های من
              </Link>
              <Link href="/products" className="btn-oval chip-soft text-ink/80 hover:text-olive">
                ادامه خرید
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
