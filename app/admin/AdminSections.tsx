"use client";

import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Settings,
  Plus,
  Pencil,
  Trash2,
  RotateCcw,
  X,
  TrendingUp,
  Users,
  Eye,
  ShoppingBag,
  Star,
} from "lucide-react";
import gsap from "gsap";
import { categories } from "@/lib/data";
import type { Product } from "@/lib/data";
import { useStore } from "@/components/StoreContext";
import { categoryName } from "@/lib/data";
import { faNum, faPrice, withBase } from "@/lib/utils";
import { weeklySales } from "@/lib/adminData";

/* عکس‌های آماده برای انتخاب در فرم محصول */
const imageOptions = [
  withBase("/images/p-orange.webp"),
  withBase("/images/p-l-white.jpg"),
  withBase("/images/p-green.jpg"),
  withBase("/images/p-cream.jpg"),
  withBase("/images/p-bed.jpg"),
  withBase("/images/p-l-gray.jpg"),
  withBase("/images/p-pouf.jpg"),
  withBase("/images/p-table.jpg"),
  withBase("/images/cat-leather.jpg"),
  withBase("/images/cat-set.jpg"),
];

/* ───────────────── داشبورد ───────────────── */
export function DashboardSection({ go }: { go: (tab: string) => void }) {
  const { products, orders, wishlist, users } = useStore();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".stat-card",
        { y: 30, opacity: 0, scale: 0.96 },
        { y: 0, opacity: 1, scale: 1, duration: 0.55, stagger: 0.08, ease: "power3.out" }
      );
      gsap.fromTo(
        ".dash-row",
        { x: 30, opacity: 0 },
        { x: 0, opacity: 1, duration: 0.5, stagger: 0.06, delay: 0.25, ease: "power2.out" }
      );
      gsap.fromTo(
        ".dash-bar",
        { scaleY: 0, transformOrigin: "bottom center" },
        { scaleY: 1, duration: 0.8, stagger: 0.05, delay: 0.35, ease: "expo.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const totalSales = orders.reduce((s, o) => s + o.total, 0);

  const cards = [
    {
      id: "sales",
      label: "مجموع فروش",
      value: faPrice(totalSales),
      icon: TrendingUp,
      tone: "text-olive bg-olive/10",
    },
    {
      id: "orders",
      label: "سفارش‌ها",
      value: `${faNum(orders.length)} سفارش`,
      icon: ClipboardList,
      tone: "text-burgundy bg-burgundy/10",
    },
    {
      id: "users",
      label: "کاربران فروشگاه",
      value: `${faNum(users.length)} کاربر`,
      icon: Users,
      tone: "text-gold bg-gold/15",
    },
    {
      id: "visits",
      label: "بازدید امروز",
      value: faNum(1180),
      icon: Eye,
      tone: "text-olive-deep bg-olive-soft/15",
    },
    {
      id: "products",
      label: "محصولات فعال",
      value: `${faNum(products.length)} کالا`,
      icon: Package,
      tone: "text-olive bg-olive/10",
    },
    {
      id: "wish",
      label: "علاقه‌مندی مشتریان",
      value: `${faNum(wishlist.size)} قلم`,
      icon: Star,
      tone: "text-burgundy bg-burgundy/10",
    },
  ];

  const maxSales = Math.max(...weeklySales.map((d) => d.sales));

  return (
    <div ref={ref} className="space-y-6">
      {/* کارت‌های آماری */}
      <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
        {cards.map((c) => (
          <div key={c.id} className="stat-card card-soft p-5">
            <span className={`grid place-items-center w-11 h-11 rounded-2xl ${c.tone}`}>
              <c.icon size={20} strokeWidth={1.8} />
            </span>
            <p className="mt-3.5 text-xl font-extrabold text-ink">{c.value}</p>
            <p className="mt-1 text-[12px] text-muted">{c.label}</p>
          </div>
        ))}
      </div>

      <div className="grid xl:grid-cols-2 gap-5">
        {/* نمودار فروش هفتگی */}
        <div className="card-soft p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-ink">فروش ۷ روز اخیر (میلیون تومان)</h3>
            <button
              type="button"
              onClick={() => go("stats")}
              className="text-[12px] font-bold text-olive hover:text-burgundy transition-colors"
            >
              جزئیات بیشتر
            </button>
          </div>
          <div className="mt-5 flex items-end justify-between gap-2 h-36">
            {weeklySales.map((d) => (
              <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
                <span className="text-[10px] font-bold text-muted">{faNum(d.sales)}</span>
                <div
                  className="dash-bar w-full max-w-9 rounded-t-xl rounded-b bg-gradient-to-t from-burgundy to-burgundy-soft/80"
                  style={{ height: `${(d.sales / maxSales) * 100}%` }}
                />
                <span className="text-[10px] text-muted">{d.day}</span>
              </div>
            ))}
          </div>
        </div>

        {/* آخرین سفارش‌ها */}
        <div className="card-soft p-6">
          <div className="flex items-center justify-between">
            <h3 className="font-extrabold text-ink">آخرین سفارش‌ها</h3>
            <button
              type="button"
              onClick={() => go("orders")}
              className="text-[12px] font-bold text-olive hover:text-burgundy transition-colors"
            >
              مشاهده همه
            </button>
          </div>
          <ul className="mt-4 space-y-2.5">
            {orders.slice(0, 4).map((o) => (
              <li
                key={o.id}
                className="dash-row flex flex-wrap items-center gap-3 chip-soft rounded-2xl px-4 py-3"
              >
                <span className="text-[12px] font-extrabold text-ink" dir="ltr">
                  {o.id}
                </span>
                <span className="text-[12px] text-ink/70">{o.customer}</span>
                <span className="flex-1" />
                <span className="text-[12px] font-bold text-olive">{faPrice(o.total)}</span>
                <span className="text-[11px] text-muted">{o.date}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* میانبرهای سریع */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        {[
          { label: "افزودن محصول", tab: "products", icon: Package },
          { label: "مدیریت کاربران", tab: "users", icon: Users },
          { label: "آمار سایت", tab: "stats", icon: TrendingUp },
          { label: "مقاله جدید", tab: "articles", icon: ClipboardList },
        ].map((s) => (
          <button
            key={s.tab}
            type="button"
            onClick={() => go(s.tab)}
            className="stat-card card-soft px-4 py-3.5 flex items-center gap-2.5 text-[13px] font-bold text-ink/75 hover:text-olive transition-colors"
          >
            <s.icon size={17} className="text-olive" />
            {s.label}
          </button>
        ))}
      </div>
    </div>
  );
}

/* ───────────────── مدیریت محصولات ───────────────── */
const emptyForm = {
  id: "",
  name: "",
  category: "comfort",
  price: "",
  image: imageOptions[0],
  tag: "",
  rating: "4.8",
  desc: "",
  material: "",
  dims: "",
};

export function ProductsSection() {
  const { products, addProduct, updateProduct, deleteProduct } = useStore();
  const [form, setForm] = useState<typeof emptyForm | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".adm-row",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.05, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, [products.length]);

  const openAdd = () => setForm({ ...emptyForm });
  const openEdit = (p: Product) =>
    setForm({
      id: p.id,
      name: p.name,
      category: p.category,
      price: String(p.price),
      image: p.image,
      tag: p.tag ?? "",
      rating: String(p.rating),
      desc: p.desc ?? "",
      material: p.material ?? "",
      dims: p.dims ?? "",
    });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !form.name.trim() || !form.price) return;
    const p: Product = {
      id: form.id || `p${Date.now()}`,
      name: form.name.trim(),
      category: form.category,
      price: Number(form.price),
      image: form.image,
      tag: form.tag.trim() || undefined,
      rating: Math.min(5, Math.max(1, Number(form.rating) || 4.5)),
      desc: form.desc.trim() || "این محصول با بهترین کیفیت و ساخت ایران عرضه می‌شود.",
      material: form.material.trim() || "چوب + پارچه مبلی",
      dims: form.dims.trim() || "به‌روزرسانی می‌شود",
      colors: [{ name: "کرم", hex: "#d8c9a8" }],
    };
    if (form.id) updateProduct(p);
    else addProduct(p);
    setForm(null);
  };

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-extrabold text-ink">
          محصولات فروشگاه
          <span className="ms-2 text-[12px] font-semibold text-muted">
            ({faNum(products.length)} قلم)
          </span>
        </h3>
        <button
          type="button"
          onClick={openAdd}
          className="inline-flex items-center gap-1.5 rounded-full bg-olive text-cream text-[13px] font-bold px-4 py-2.5 hover:bg-olive-deep transition-colors"
        >
          <Plus size={16} />
          افزودن محصول
        </button>
      </div>

      {/* جدول محصولات */}
      <div className="card-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-[13px] min-w-[560px]">
            <thead>
              <tr className="text-[11px] text-muted bg-cream2/70">
                <th className="px-4 py-3 font-bold">محصول</th>
                <th className="px-4 py-3 font-bold">دسته‌بندی</th>
                <th className="px-4 py-3 font-bold">قیمت</th>
                <th className="px-4 py-3 font-bold">برچسب</th>
                <th className="px-4 py-3 font-bold">امتیاز</th>
                <th className="px-4 py-3 font-bold text-center">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {products.map((p) => (
                <tr key={p.id} className="adm-row border-t border-sand2/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img
                        src={p.image}
                        alt={p.name}
                        className="w-12 h-12 rounded-xl object-cover"
                      />
                      <span className="font-bold text-ink">{p.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink/70">{categoryName(p.category)}</td>
                  <td className="px-4 py-3 font-bold text-olive whitespace-nowrap">
                    {faPrice(p.price)}
                  </td>
                  <td className="px-4 py-3">
                    {p.tag ? (
                      <span className="text-[11px] font-bold bg-burgundy/10 text-burgundy px-2.5 py-1 rounded-full">
                        {p.tag}
                      </span>
                    ) : (
                      <span className="text-muted">—</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-ink/70">{faNum(p.rating)}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`ویرایش ${p.name}`}
                        onClick={() => openEdit(p)}
                        className="grid place-items-center w-8 h-8 rounded-full text-olive hover:bg-olive/10 transition-colors"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        aria-label={`حذف ${p.name}`}
                        onClick={() => setConfirmId(p.id)}
                        className="grid place-items-center w-8 h-8 rounded-full text-burgundy hover:bg-burgundy/10 transition-colors"
                      >
                        <Trash2 size={15} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* تایید حذف */}
      {confirmId && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-olive-deep/45 backdrop-blur-sm px-4"
          onClick={() => setConfirmId(null)}
        >
          <div
            className="adm-confirm card-soft max-w-xs w-full p-6 text-center shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <Trash2 size={26} className="mx-auto text-burgundy" strokeWidth={1.6} />
            <p className="mt-3 text-sm font-bold text-ink">حذف این محصول؟</p>
            <p className="mt-1 text-[12px] text-muted">
              محصول از فروشگاه و سبد خریدها حذف می‌شود.
            </p>
            <div className="mt-5 flex items-center gap-2.5 justify-center">
              <button
                type="button"
                onClick={() => {
                  deleteProduct(confirmId);
                  setConfirmId(null);
                }}
                className="rounded-full bg-burgundy text-cream text-[13px] font-bold px-5 py-2.5 hover:bg-burgundy-deep transition-colors"
              >
                حذف شود
              </button>
              <button
                type="button"
                onClick={() => setConfirmId(null)}
                className="rounded-full chip-soft text-[13px] font-bold text-ink/70 px-5 py-2.5 hover:text-ink"
              >
                انصراف
              </button>
            </div>
          </div>
        </div>
      )}

      {/* مودال افزودن / ویرایش */}
      {form && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-olive-deep/45 backdrop-blur-sm px-4"
          onClick={() => setForm(null)}
        >
          <div
            className="adm-form card-soft max-w-md w-full p-6 shadow-card max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-ink">
                {form.id ? "ویرایش محصول" : "افزودن محصول جدید"}
              </h3>
              <button
                type="button"
                aria-label="بستن فرم"
                onClick={() => setForm(null)}
                className="grid place-items-center w-9 h-9 rounded-full bg-cream2 text-ink/60 hover:text-burgundy transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            <form onSubmit={submit} className="mt-5 space-y-4">
              <div>
                <label className="text-[12px] font-bold text-ink/70">نام محصول</label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  placeholder="مثلاً مبل سه‌نفره گلستان"
                  className="input-soft mt-1.5"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-bold text-ink/70">دسته‌بندی</label>
                  <select
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="input-soft mt-1.5"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.id}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[12px] font-bold text-ink/70">قیمت (تومان)</label>
                  <input
                    required
                    dir="ltr"
                    inputMode="numeric"
                    value={form.price}
                    onChange={(e) => setForm({ ...form, price: e.target.value.replace(/[^\d]/g, "") })}
                    placeholder="45000000"
                    className="input-soft mt-1.5 text-left"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-bold text-ink/70">برچسب (اختیاری)</label>
                  <input
                    value={form.tag}
                    onChange={(e) => setForm({ ...form, tag: e.target.value })}
                    placeholder="جدید / پرفروش"
                    className="input-soft mt-1.5"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-bold text-ink/70">امتیاز (۱ تا ۵)</label>
                  <input
                    dir="ltr"
                    inputMode="decimal"
                    value={form.rating}
                    onChange={(e) => setForm({ ...form, rating: e.target.value })}
                    className="input-soft mt-1.5 text-left"
                  />
                </div>
              </div>
              <div>
                <label className="text-[12px] font-bold text-ink/70">توضیحات محصول</label>
                <textarea
                  rows={3}
                  value={form.desc}
                  onChange={(e) => setForm({ ...form, desc: e.target.value })}
                  placeholder="دو سه خط توضیح درباره‌ی محصول برای پنجره‌ی جزئیات…"
                  className="input-soft mt-1.5 resize-none"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-[12px] font-bold text-ink/70">جنس</label>
                  <input
                    value={form.material}
                    onChange={(e) => setForm({ ...form, material: e.target.value })}
                    placeholder="مثلاً چوب راش + مخمل"
                    className="input-soft mt-1.5"
                  />
                </div>
                <div>
                  <label className="text-[12px] font-bold text-ink/70">ابعاد</label>
                  <input
                    value={form.dims}
                    onChange={(e) => setForm({ ...form, dims: e.target.value })}
                    placeholder="۲۰۰ × ۹۰ × ۸۰ سانتی‌متر"
                    className="input-soft mt-1.5"
                  />
                </div>
              </div>
              <div>
                <label className="text-[12px] font-bold text-ink/70">تصویر محصول</label>
                <div className="mt-2 grid grid-cols-5 gap-2">
                  {imageOptions.map((src) => (
                    <button
                      key={src}
                      type="button"
                      onClick={() => setForm({ ...form, image: src })}
                      className={`rounded-xl overflow-hidden border-2 transition-all ${
                        form.image === src
                          ? "border-olive scale-105"
                          : "border-transparent opacity-70 hover:opacity-100"
                      }`}
                    >
                      <img src={src} alt="" className="w-full h-14 object-cover" />
                    </button>
                  ))}
                </div>
              </div>
              <button
                type="submit"
                className="btn-oval w-full justify-center bg-olive text-cream hover:bg-olive-deep"
              >
                {form.id ? "ذخیره تغییرات" : "ثبت محصول"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ───────────────── سفارش‌ها ───────────────── */
export function OrdersSection() {
  const { orders } = useStore();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".ord-row",
        { y: 20, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.45, stagger: 0.06, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, [orders.length]);

  const statusColor = (s: string) =>
    s === "تحویل شده"
      ? "bg-olive/10 text-olive"
      : s === "در حال ارسال"
        ? "bg-gold/20 text-olive-deep"
        : "bg-burgundy/10 text-burgundy";

  return (
    <div ref={ref}>
      <h3 className="font-extrabold text-ink mb-4">
        سفارش‌های فروشگاه
        <span className="ms-2 text-[12px] font-semibold text-muted">
          ({faNum(orders.length)} سفارش)
        </span>
      </h3>
      <div className="card-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-[13px] min-w-[620px]">
            <thead>
              <tr className="text-[11px] text-muted bg-cream2/70">
                <th className="px-4 py-3 font-bold">کد سفارش</th>
                <th className="px-4 py-3 font-bold">مشتری</th>
                <th className="px-4 py-3 font-bold">اقلام</th>
                <th className="px-4 py-3 font-bold">مبلغ</th>
                <th className="px-4 py-3 font-bold">وضعیت</th>
                <th className="px-4 py-3 font-bold">تاریخ</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((o) => (
                <tr key={o.id} className="ord-row border-t border-sand2/40">
                  <td className="px-4 py-3 font-extrabold text-ink" dir="ltr">
                    {o.id}
                  </td>
                  <td className="px-4 py-3">
                    <p className="font-bold text-ink">{o.customer}</p>
                    <p className="text-[11px] text-muted mt-0.5" dir="ltr">
                      {o.phone}
                    </p>
                  </td>
                  <td className="px-4 py-3 text-ink/70 max-w-56">
                    {o.items.map((i) => `${i.name} ×${i.qty}`).join("، ")}
                  </td>
                  <td className="px-4 py-3 font-bold text-olive whitespace-nowrap">
                    {faPrice(o.total)}
                  </td>
                  <td className="px-4 py-3">
                    <span
                      className={`text-[11px] font-bold px-3 py-1.5 rounded-full ${statusColor(o.status)}`}
                    >
                      {o.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-ink/60">{o.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ───────────────── تنظیمات ───────────────── */
export function SettingsSection() {
  const { resetProducts, products } = useStore();
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ref.current,
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, ease: "power3.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="space-y-5 max-w-xl">
      <div className="card-soft p-6">
        <h3 className="font-extrabold text-ink flex items-center gap-2">
          <Settings size={18} className="text-olive" />
          بازنشانی داده‌ها
        </h3>
        <p className="mt-3 text-[13px] leading-7 text-ink/70">
          همه تغییرات محصولات (افزودن، ویرایش، حذف) در مرورگر شما ذخیره می‌شود.
          با بازنشانی، فهرست محصولات به حالت اولیه فروشگاه برمی‌گردد.
        </p>
        <button
          type="button"
          onClick={resetProducts}
          className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-burgundy text-cream text-[13px] font-bold px-5 py-2.5 hover:bg-burgundy-deep transition-colors"
        >
          <RotateCcw size={15} />
          بازگرداندن محصولات پیش‌فرض
        </button>
      </div>

      <div className="card-soft p-6">
        <h3 className="font-extrabold text-ink flex items-center gap-2">
          <Users size={18} className="text-olive" />
          درباره این پنل
        </h3>
        <ul className="mt-3 space-y-2 text-[13px] leading-7 text-ink/70 list-disc ps-5">
          <li>
            همین حالا {faNum(products.length)} محصول در فروشگاه فعال است و تغییرات
            بلافاصله در صفحه اصلی و فروشگاه دیده می‌شود.
          </li>
          <li>
            سفارش‌های ثبت‌شده از سبد خرید، در تب «سفارش‌ها» ظاهر می‌شوند.
          </li>
          <li>کل داده‌ها فقط در مرورگر شما نگه‌داری می‌شود (نسخه نمایشی).</li>
        </ul>
        <p className="mt-4 inline-flex items-center gap-1.5 text-[11px] text-muted">
          <ShoppingBag size={13} />
          فروشگاه مبلمان وسنا — نسخه نمایشی رزومه
        </p>
      </div>
    </div>
  );
}
