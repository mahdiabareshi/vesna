"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  User,
  LogOut,
  Package,
  Heart,
  MapPin,
  Phone,
  Mail,
  LogIn,
  Info,
} from "lucide-react";
import gsap from "gsap";
import PageHeader from "@/components/PageHeader";
import { useStore } from "@/components/StoreContext";
import { faPrice } from "@/lib/utils";

/** صفحه حساب کاربری — ورود نمایشی، پروفایل و سفارش‌های کاربر */
export default function AccountPage() {
  const { user, login, logout, orders, wishlist } = useStore();
  const [form, setForm] = useState({ name: "", phone: "", email: "" });
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { y: 34, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.65, ease: "power3.out" }
      );
    }
  }, [user?.name]);

  const myOrders = user
    ? orders.filter(
        (o) => o.customer === user.name || o.phone.replace(/\s/g, "") === user.phone.replace(/\s/g, "")
      )
    : [];

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    login({
      name: form.name.trim(),
      phone: form.phone.trim(),
      email: form.email.trim() || "—",
    });
  };

  const statusColor = (s: string) =>
    s === "تحویل شده"
      ? "bg-olive/10 text-olive"
      : s === "در حال ارسال"
        ? "bg-gold/20 text-olive-deep"
        : "bg-burgundy/10 text-burgundy";

  return (
    <main className="pb-6">
      <PageHeader
        title="حساب کاربری"
        desc="مدیریت پروفایل و سفارش‌ها"
        crumbs={[{ label: "حساب کاربری" }]}
      />

      <div className="mx-auto max-w-5xl px-4 md:px-8 mt-8">
        {!user ? (
          /* ── فرم ورود / ثبت‌نام نمایشی ── */
          <div ref={cardRef} className="card-soft max-w-md mx-auto p-7 md:p-9">
            <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-olive/10 text-olive">
              <LogIn size={26} strokeWidth={1.6} />
            </span>
            <h2 className="mt-4 text-center text-lg font-extrabold text-ink">
              ورود به حساب کاربری
            </h2>
            <p className="mt-1.5 text-center text-[13px] text-muted">
              برای پیگیری سفارش‌ها و ذخیره علاقه‌مندی‌ها وارد شوید.
            </p>

            <form onSubmit={submit} className="mt-6 space-y-4">
              <div>
                <label className="text-[12px] font-bold text-ink/70">نام و نام خانوادگی</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثلاً سارا محمدی"
                  className="input-soft mt-1.5"
                />
              </div>
              <div>
                <label className="text-[12px] font-bold text-ink/70">شماره موبایل</label>
                <input
                  required
                  dir="ltr"
                  inputMode="tel"
                  value={form.phone}
                  onChange={(e) => setForm({ ...form, phone: e.target.value })}
                  placeholder="۰۹۱۲ ۰۰۰ ۰۰۰۰"
                  className="input-soft mt-1.5 text-left"
                />
              </div>
              <div>
                <label className="text-[12px] font-bold text-ink/70">ایمیل (اختیاری)</label>
                <input
                  type="email"
                  dir="ltr"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  placeholder="you@example.com"
                  className="input-soft mt-1.5 text-left"
                />
              </div>
              <button
                type="submit"
                className="btn-oval w-full justify-center bg-burgundy text-cream hover:bg-burgundy-deep"
              >
                ورود به حساب
              </button>
            </form>

            <p className="mt-5 flex items-start gap-2 text-[11px] leading-5 text-muted">
              <Info size={14} className="shrink-0 mt-0.5" />
              نسخه نمایشی: هیچ اطلاعاتی به سروری ارسال نمی‌شود و فقط در همین
              مرورگر ذخیره می‌ماند.
            </p>
          </div>
        ) : (
          /* ── پروفایل ── */
          <div className="grid gap-5 md:grid-cols-[320px_1fr] items-start">
            {/* کارت پروفایل */}
            <div ref={cardRef} className="card-soft p-6 text-center">
              <span className="mx-auto grid place-items-center w-20 h-20 rounded-full bg-burgundy text-cream text-3xl font-extrabold">
                {user.name.trim().charAt(0)}
              </span>
              <h2 className="mt-4 text-lg font-extrabold text-ink">{user.name}</h2>
              <p className="mt-1 text-[12px] text-muted">مشتری وسنا</p>

              <div className="mt-5 space-y-2.5 text-[13px] text-ink/70">
                <p className="flex items-center justify-center gap-2">
                  <Phone size={14} className="text-olive" />
                  <span dir="ltr">{user.phone}</span>
                </p>
                <p className="flex items-center justify-center gap-2">
                  <Mail size={14} className="text-olive" />
                  <span dir="ltr">{user.email}</span>
                </p>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3">
                <Link
                  href="/favorites"
                  className="chip-soft rounded-2xl py-3 text-center text-[12px] font-bold text-ink/75 hover:text-olive transition-colors"
                >
                  <Heart size={16} className="mx-auto mb-1 text-burgundy" />
                  {wishlist.size.toLocaleString("fa-IR")} علاقه‌مندی
                </Link>
                <div className="chip-soft rounded-2xl py-3 text-center text-[12px] font-bold text-ink/75">
                  <Package size={16} className="mx-auto mb-1 text-olive" />
                  {myOrders.length.toLocaleString("fa-IR")} سفارش
                </div>
              </div>

              <button
                type="button"
                onClick={logout}
                className="mt-5 inline-flex items-center gap-1.5 text-[12px] font-bold text-burgundy hover:text-burgundy-deep transition-colors"
              >
                <LogOut size={14} />
                خروج از حساب
              </button>
            </div>

            {/* سفارش‌ها و آدرس */}
            <div className="flex flex-col gap-5">
              <section className="card-soft p-6">
                <h3 className="font-extrabold text-ink flex items-center gap-2">
                  <Package size={18} className="text-olive" />
                  سفارش‌های من
                </h3>

                {myOrders.length === 0 ? (
                  <div className="mt-4 py-8 text-center">
                    <p className="text-sm text-muted">
                      هنوز سفارشی با این حساب ثبت نشده است.
                    </p>
                    <Link
                      href="/products"
                      className="btn-oval mt-4 bg-olive text-cream hover:bg-olive-deep"
                    >
                      شروع خرید
                    </Link>
                  </div>
                ) : (
                  <ul className="mt-4 space-y-3">
                    {myOrders.map((o) => (
                      <li
                        key={o.id}
                        className="chip-soft rounded-[1.6rem] p-4 flex flex-wrap items-center gap-3"
                      >
                        <div className="flex-1 min-w-40">
                          <p className="text-[13px] font-extrabold text-ink" dir="ltr">
                            {o.id}
                          </p>
                          <p className="text-[11px] text-muted mt-0.5">
                            {o.items.map((i) => `${i.name} ×${i.qty}`).join("، ")}
                          </p>
                        </div>
                        <span
                          className={`text-[11px] font-bold px-3 py-1.5 rounded-full ${statusColor(o.status)}`}
                        >
                          {o.status}
                        </span>
                        <p className="text-[13px] font-extrabold text-olive">
                          {faPrice(o.total)}
                        </p>
                      </li>
                    ))}
                  </ul>
                )}
              </section>

              <section className="card-soft p-6">
                <h3 className="font-extrabold text-ink flex items-center gap-2">
                  <MapPin size={18} className="text-olive" />
                  آدرس ارسال
                </h3>
                <p className="mt-3 text-[13px] leading-7 text-ink/70">
                  تهران، خیابان ولیعصر، کوچه یاس، پلاک ۱۲، واحد ۳ —
                  <span className="text-muted"> (نمونه نمایشی؛ از حساب خود قابل ویرایش است)</span>
                </p>
              </section>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
