"use client";

import { useEffect, useRef, useState } from "react";
import { Send } from "lucide-react";
import gsap from "gsap";

/** فرم تماس و مشاوره رایگان */
export default function ContactForm() {
  const ref = useRef<HTMLFormElement>(null);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.9,
          ease: "power3.out",
          delay: 0.25,
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setSent(true);
    setTimeout(() => setSent(false), 3600);
    (e.target as HTMLFormElement).reset();
  };

  return (
    <form ref={ref} onSubmit={submit} className="card-soft p-6 md:p-9 opacity-0">
      <h2 className="text-xl font-extrabold text-olive-deep">درخواست مشاوره رایگان</h2>
      <p className="mt-2 text-xs leading-6 text-muted">
        فرم را پر کنید؛ کارشناسان ما برای انتخاب مبلمان متناسب با فضای شما با
        شما تماس می‌گیرند.
      </p>

      <div className="mt-6 grid sm:grid-cols-2 gap-4">
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-ink/80">نام و نام خانوادگی</span>
          <input required className="input-soft" placeholder="مثلاً سارا محمدی" />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-xs font-bold text-ink/80">شماره تماس</span>
          <input required type="tel" className="input-soft" placeholder="۰۹۱۲ ـــ ـــ ـــ" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs font-bold text-ink/80">ایمیل (اختیاری)</span>
          <input type="email" className="input-soft" placeholder="you@example.com" dir="ltr" />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs font-bold text-ink/80">موضوع</span>
          <select className="input-soft" defaultValue="مشاوره چیدمان">
            <option>مشاوره چیدمان</option>
            <option>پیگیری سفارش</option>
            <option>ضمانت و بازگشت کالا</option>
            <option>همکاری و عمده‌فروشی</option>
            <option>سایر موضوعات</option>
          </select>
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1.5 block text-xs font-bold text-ink/80">پیام شما</span>
          <textarea
            required
            rows={5}
            className="input-soft resize-none"
            placeholder="درباره‌ی فضای‌تان و سلیقه‌تان بنویسید…"
          />
        </label>
      </div>

      <button
        type="submit"
        className="btn-oval mt-6 w-full justify-center bg-olive text-cream hover:bg-olive-deep"
      >
        <Send size={17} strokeWidth={1.8} className="btn-arrow" />
        ارسال درخواست
      </button>

      {sent && (
        <p className="mt-4 text-center text-xs font-bold text-olive bg-olive/10 rounded-full py-2.5 px-4">
          درخواست شما ثبت شد؛ به‌زودی با شما تماس می‌گیریم.
        </p>
      )}
    </form>
  );
}
