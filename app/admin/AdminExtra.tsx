"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  Users,
  UserPlus,
  Ban,
  Trash2,
  Pencil,
  X,
  Search,
  Activity,
  MousePointerClick,
  Globe,
  Clock,
  Newspaper,
  Plus,
  RotateCcw,
  Eye,
  TrendingUp,
  Target,
  CheckCircle2,
  AlertCircle,
  Copy,
  ExternalLink,
} from "lucide-react";
import gsap from "gsap";
import { useStore } from "@/components/StoreContext";
import type { Article } from "@/lib/data";
import type { AdminUser } from "@/lib/adminData";
import {
  weeklyVisits,
  weeklySales,
  trafficSources,
  topPages,
  seoTrend,
  seoQueries,
  seoChecklist,
  defaultMeta,
  robotsTxt,
  sitemapXml,
  articleImageOptions,
} from "@/lib/adminData";
import type { PageMeta } from "@/lib/adminData";
import { cx, faNum, faPrice } from "@/lib/utils";

/* ═══════════════════ کاربران ═══════════════════ */

const emptyUser = { name: "", phone: "", email: "" };

export function UsersSection() {
  const { users, addUser, toggleBlockUser, removeUser } = useStore();
  const [form, setForm] = useState<typeof emptyUser | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".usr-row",
        { y: 18, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.045, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, [users.length]);

  const list = users.filter(
    (u) =>
      q.trim() === "" ||
      u.name.includes(q.trim()) ||
      u.email.includes(q.trim()) ||
      u.phone.includes(q.trim())
  );

  const active = users.filter((u) => !u.blocked).length;
  const blocked = users.filter((u) => u.blocked).length;

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !form.name.trim()) return;
    const u: AdminUser = {
      id: `u${Date.now()}`,
      name: form.name.trim(),
      phone: form.phone.trim() || "—",
      email: form.email.trim() || "—",
      joined: new Intl.DateTimeFormat("fa-IR").format(new Date()),
      orders: 0,
      spent: 0,
      blocked: false,
    };
    addUser(u);
    setForm(null);
  };

  return (
    <div ref={ref}>
      {/* کارت‌های خلاصه */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4 mb-5">
        <MiniStat icon={Users} label="کل کاربران" value={faNum(users.length)} tone="text-olive bg-olive/10" />
        <MiniStat icon={UserPlus} label="کاربران فعال" value={faNum(active)} tone="text-burgundy bg-burgundy/10" />
        <MiniStat icon={Ban} label="مسدودشده" value={faNum(blocked)} tone="text-gold bg-gold/15" />
        <MiniStat
          icon={TrendingUp}
          label="مجموع خرید کاربران"
          value={faPrice(users.reduce((s, u) => s + u.spent, 0))}
          tone="text-olive-deep bg-olive-soft/15"
        />
      </div>

      <div className="flex items-center justify-between gap-3 mb-4 flex-wrap">
        <h3 className="font-extrabold text-ink flex items-center gap-2">
          <Users size={18} className="text-olive" />
          کاربران فروشگاه
        </h3>
        <div className="flex items-center gap-2">
          <div className="relative">
            <Search size={15} className="absolute right-3 top-1/2 -translate-y-1/2 text-muted" />
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="جست‌وجوی کاربر…"
              className="input-soft !w-48 !py-2.5 !ps-9 !text-[12px]"
            />
          </div>
          <button
            type="button"
            onClick={() => setForm({ ...emptyUser })}
            className="inline-flex items-center gap-1.5 rounded-full bg-olive text-cream text-[13px] font-bold px-4 py-2.5 hover:bg-olive-deep transition-colors"
          >
            <Plus size={16} />
            افزودن کاربر
          </button>
        </div>
      </div>

      {/* جدول کاربران */}
      <div className="card-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-[13px] min-w-[640px]">
            <thead>
              <tr className="text-[11px] text-muted bg-cream2/70">
                <th className="px-4 py-3 font-bold">کاربر</th>
                <th className="px-4 py-3 font-bold">تماس</th>
                <th className="px-4 py-3 font-bold">عضویت</th>
                <th className="px-4 py-3 font-bold">سفارش‌ها</th>
                <th className="px-4 py-3 font-bold">مجموع خرید</th>
                <th className="px-4 py-3 font-bold">وضعیت</th>
                <th className="px-4 py-3 font-bold text-center">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {list.map((u) => (
                <tr key={u.id} className="usr-row border-t border-sand2/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <span className="grid place-items-center w-10 h-10 rounded-full bg-burgundy/10 text-burgundy text-[12px] font-extrabold shrink-0">
                        {u.name.slice(0, 1)}
                      </span>
                      <span className="font-bold text-ink">{u.name}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-[12px] text-ink/70">{u.phone}</p>
                    <p className="text-[11px] text-muted" dir="ltr">{u.email}</p>
                  </td>
                  <td className="px-4 py-3 text-ink/60">{u.joined}</td>
                  <td className="px-4 py-3 text-ink/70">{faNum(u.orders)}</td>
                  <td className="px-4 py-3 font-bold text-olive whitespace-nowrap">{faPrice(u.spent)}</td>
                  <td className="px-4 py-3">
                    <span
                      className={cx(
                        "text-[11px] font-bold px-3 py-1.5 rounded-full",
                        u.blocked ? "bg-burgundy/10 text-burgundy" : "bg-olive/10 text-olive"
                      )}
                    >
                      {u.blocked ? "مسدود" : "فعال"}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        aria-label={u.blocked ? "فعال کردن کاربر" : "مسدود کردن کاربر"}
                        onClick={() => toggleBlockUser(u.id)}
                        className="grid place-items-center w-8 h-8 rounded-full text-gold hover:bg-gold/15 transition-colors"
                      >
                        <Ban size={15} />
                      </button>
                      <button
                        type="button"
                        aria-label={`حذف ${u.name}`}
                        onClick={() => setConfirmId(u.id)}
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
        <ConfirmModal
          onClose={() => setConfirmId(null)}
          onConfirm={() => {
            removeUser(confirmId);
            setConfirmId(null);
          }}
          title="حذف این کاربر؟"
          desc="کاربر از فهرست کاربران فروشگاه حذف می‌شود."
        />
      )}

      {/* فرم افزودن کاربر */}
      {form && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-olive-deep/45 backdrop-blur-sm px-4"
          onClick={() => setForm(null)}
        >
          <div
            className="card-soft max-w-sm w-full p-6 shadow-card"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-ink">افزودن کاربر جدید</h3>
              <button
                type="button"
                aria-label="بستن فرم"
                onClick={() => setForm(null)}
                className="grid place-items-center w-9 h-9 rounded-full bg-cream2 text-ink/60 hover:text-burgundy transition-colors"
              >
                <X size={16} />
              </button>
            </div>
            <form onSubmit={submit} className="mt-5 space-y-3.5">
              <input
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                placeholder="نام و نام خانوادگی"
                className="input-soft"
              />
              <input
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                placeholder="شماره تماس"
                className="input-soft"
              />
              <input
                dir="ltr"
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                placeholder="email@example.com"
                className="input-soft text-left"
              />
              <button
                type="submit"
                className="btn-oval w-full justify-center bg-olive text-cream hover:bg-olive-deep"
              >
                ثبت کاربر
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════ آمار سایت ═══════════════════ */

export function SiteStatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const [period, setPeriod] = useState<"week" | "month">("week");

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".st-card",
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" }
      );
      gsap.fromTo(
        ".st-bar",
        { scaleY: 0, transformOrigin: "bottom center" },
        { scaleY: 1, duration: 0.9, stagger: 0.06, delay: 0.25, ease: "expo.out" }
      );
      gsap.fromTo(
        ".st-line",
        { scaleX: 0, transformOrigin: "right center" },
        { scaleX: 1, duration: 0.8, stagger: 0.1, delay: 0.4, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, [period]);

  const data = weeklyVisits;
  const max = Math.max(...data.map((d) => d.visits));
  const weekTotal = data.reduce((s, d) => s + d.visits, 0);

  return (
    <div ref={ref} className="space-y-5">
      {/* کارت‌های آمار */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <MiniStat icon={Eye} label="بازدید امروز" value={faNum(1180)} tone="text-olive bg-olive/10" />
        <MiniStat icon={Activity} label="بازدید این هفته" value={faNum(weekTotal)} tone="text-burgundy bg-burgundy/10" />
        <MiniStat icon={Users} label="کاربران آنلاین" value={faNum(23)} tone="text-gold bg-gold/15" />
        <MiniStat icon={MousePointerClick} label="نرخ تبدیل" value="۳.۸٪" tone="text-olive-deep bg-olive-soft/15" />
      </div>

      {/* نمودار بازدید */}
      <div className="card-soft p-6">
        <div className="flex items-center justify-between mb-5">
          <h3 className="font-extrabold text-ink">بازدید ۷ روز اخیر</h3>
          <div className="flex gap-1.5 text-[11px] font-bold">
            <button
              type="button"
              onClick={() => setPeriod("week")}
              className={cx(
                "rounded-full px-3.5 py-1.5 transition-colors",
                period === "week" ? "bg-olive text-cream" : "chip-soft text-ink/60"
              )}
            >
              هفته
            </button>
            <button
              type="button"
              onClick={() => setPeriod("month")}
              className={cx(
                "rounded-full px-3.5 py-1.5 transition-colors",
                period === "month" ? "bg-olive text-cream" : "chip-soft text-ink/60"
              )}
            >
              ماه
            </button>
          </div>
        </div>
        <div className="flex items-end justify-between gap-2.5 h-44">
          {data.map((d) => (
            <div key={d.day} className="flex-1 flex flex-col items-center gap-2 h-full justify-end">
              <span className="text-[10px] font-bold text-muted">{faNum(d.visits)}</span>
              <div
                className="st-bar w-full max-w-10 rounded-t-2xl rounded-b-md bg-gradient-to-t from-olive to-olive-soft/80"
                style={{ height: `${(d.visits / max) * 100}%` }}
              />
              <span className="text-[10px] text-muted">{d.day}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        {/* منابع ترافیک */}
        <div className="card-soft p-6">
          <h3 className="font-extrabold text-ink mb-4">منابع ورودی</h3>
          <ul className="space-y-3.5">
            {trafficSources.map((s) => (
              <li key={s.label}>
                <div className="flex items-center justify-between text-[12px] font-bold mb-1.5">
                  <span className="text-ink/75">{s.label}</span>
                  <span className="text-ink/60">٪{faNum(s.value)}</span>
                </div>
                <div className="h-2.5 rounded-full bg-cream2 overflow-hidden">
                  <div
                    className="st-line h-full rounded-full"
                    style={{ width: `${s.value}%`, background: s.color }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>

        {/* پر بازدیدترین صفحات */}
        <div className="card-soft p-6">
          <h3 className="font-extrabold text-ink mb-4">پر بازدیدترین صفحات</h3>
          <ul className="space-y-3.5">
            {topPages.map((p) => (
              <li key={p.path}>
                <div className="flex items-center justify-between text-[12px] font-bold mb-1.5">
                  <span className="text-ink/75" dir="ltr">{p.path}</span>
                  <span className="text-ink/60">٪{faNum(p.share)}</span>
                </div>
                <div className="h-2.5 rounded-full bg-cream2 overflow-hidden">
                  <div
                    className="st-line h-full rounded-full bg-gradient-to-l from-burgundy to-burgundy-soft"
                    style={{ width: `${p.share}%` }}
                  />
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <p className="text-[11px] text-muted flex items-center gap-1.5">
        <AlertCircle size={13} />
        داده‌های این بخش نمایشی است؛ در نسخه‌ی واقعی به Google Analytics متصل می‌شود.
      </p>
    </div>
  );
}

/* ═══════════════════ آمار سئو ═══════════════════ */

export function SeoStatsSection() {
  const ref = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".se-card",
        { y: 26, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" }
      );
      /* رسم خط نمودار با dashoffset */
      if (pathRef.current) {
        const len = pathRef.current.getTotalLength();
        gsap.fromTo(
          pathRef.current,
          { strokeDasharray: len, strokeDashoffset: len },
          { strokeDashoffset: 0, duration: 1.6, delay: 0.3, ease: "power2.inOut" }
        );
      }
      gsap.fromTo(
        ".se-row",
        { y: 14, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, delay: 0.5, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  const clicks = seoTrend.map((d) => d.clicks);
  const totalClicks = clicks.reduce((s, c) => s + c, 0);
  const totalImpressions = seoTrend.reduce((s, d) => s + d.impressions, 0);
  const ctr = (totalClicks / totalImpressions) * 100;

  /* محاسبه نقاط خط نمودار کلیک */
  const maxC = Math.max(...clicks);
  const minC = Math.min(...clicks);
  const pts = clicks.map((c, i) => {
    const x = (i / (clicks.length - 1)) * 100;
    const y = 100 - ((c - minC) / (maxC - minC || 1)) * 78 - 8;
    return { x, y };
  });
  const lineD = pts.map((p, i) => `${i === 0 ? "M" : "L"}${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
  const areaD = `${lineD} L100,100 L0,100 Z`;

  return (
    <div ref={ref} className="space-y-5">
      {/* کارت‌های آمار سئو */}
      <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
        <MiniStat icon={Eye} label="نمایش در ۱۴ روز" value={faNum(totalImpressions)} tone="text-olive bg-olive/10" />
        <MiniStat icon={MousePointerClick} label="کلیک دریافت‌شده" value={faNum(totalClicks)} tone="text-burgundy bg-burgundy/10" />
        <MiniStat icon={Target} label="نرخ کلیک (CTR)" value={`٪${ctr.toFixed(1).replace(/\B(?=(\d{3})+(?!\d))/g, "،")}`} tone="text-gold bg-gold/15" />
        <MiniStat icon={Clock} label="میانگین جایگاه" value="۴.۲" tone="text-olive-deep bg-olive-soft/15" />
      </div>

      {/* نمودار روند کلیک */}
      <div className="card-soft p-6">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-extrabold text-ink">روند کلیک‌ها (۱۴ روز اخیر)</h3>
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold text-olive">
            <TrendingUp size={14} />
            روند صعودی
          </span>
        </div>
        <div className="relative h-48" dir="ltr">
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="w-full h-full">
            <defs>
              <linearGradient id="seoArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#47522e" stopOpacity="0.32" />
                <stop offset="100%" stopColor="#47522e" stopOpacity="0" />
              </linearGradient>
            </defs>
            {[25, 50, 75].map((y) => (
              <line key={y} x1="0" y1={y} x2="100" y2={y} stroke="#decfb2" strokeWidth="0.4" strokeDasharray="2 2" />
            ))}
            <path d={areaD} fill="url(#seoArea)" />
            <path
              ref={pathRef}
              d={lineD}
              fill="none"
              stroke="#47522e"
              strokeWidth="1.4"
              strokeLinecap="round"
              vectorEffect="non-scaling-stroke"
            />
            {pts.map((p, i) => (
              <circle key={i} cx={p.x} cy={p.y} r="0.9" fill="#c0a272" vectorEffect="non-scaling-stroke" />
            ))}
          </svg>
        </div>
        <div className="flex justify-between text-[10px] text-muted mt-2" dir="ltr">
          <span>۱۴ روز پیش</span>
          <span>امروز</span>
        </div>
      </div>

      {/* عبارت‌های برتر */}
      <div className="card-soft overflow-hidden">
        <div className="px-6 py-4 flex items-center gap-2 border-b border-sand2/40">
          <Globe size={16} className="text-olive" />
          <h3 className="font-extrabold text-ink">عبارت‌های برتر در گوگل</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-right text-[13px] min-w-[560px]">
            <thead>
              <tr className="text-[11px] text-muted bg-cream2/70">
                <th className="px-4 py-3 font-bold">عبارت جست‌وجو</th>
                <th className="px-4 py-3 font-bold">نمایش</th>
                <th className="px-4 py-3 font-bold">کلیک</th>
                <th className="px-4 py-3 font-bold">CTR</th>
                <th className="px-4 py-3 font-bold">میانگین جایگاه</th>
              </tr>
            </thead>
            <tbody>
              {seoQueries.map((r) => (
                <tr key={r.q} className="se-row border-t border-sand2/40">
                  <td className="px-4 py-3 font-bold text-ink">{r.q}</td>
                  <td className="px-4 py-3 text-ink/70">{faNum(r.impressions)}</td>
                  <td className="px-4 py-3 text-ink/70">{faNum(r.clicks)}</td>
                  <td className="px-4 py-3">
                    <span className="text-[11px] font-bold bg-olive/10 text-olive px-2.5 py-1 rounded-full">
                      ٪{r.ctr.toLocaleString("fa-IR")}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-ink/70">{r.pos.toLocaleString("fa-IR")}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <p className="text-[11px] text-muted flex items-center gap-1.5">
        <AlertCircle size={13} />
        داده‌های نمایشی بر اساس ساختار Google Search Console؛ در نسخه‌ی واقعی با API متصل می‌شود.
      </p>
    </div>
  );
}

/* ═══════════════════ مدیریت سئو ═══════════════════ */

const SEO_LS = "vesna-seo-meta";

export function SeoSection() {
  const { showToast } = useStore();
  const ref = useRef<HTMLDivElement>(null);
  const [page, setPage] = useState<string>("/");
  const [meta, setMeta] = useState<Record<string, PageMeta>>(() => {
    if (typeof window === "undefined") return defaultMeta;
    try {
      const raw = window.localStorage.getItem(SEO_LS);
      return raw ? (JSON.parse(raw) as Record<string, PageMeta>) : defaultMeta;
    } catch {
      return defaultMeta;
    }
  });

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".so-block",
        { y: 24, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" }
      );
      gsap.fromTo(
        ".so-ring",
        { strokeDashoffset: 999 },
        { strokeDashoffset: 999 - 999 * 0.82 * 0, duration: 0 }
      );
    }, ref);
    return () => ctx.revert();
  }, []);

  /* انیمیشن حلقه‌ی امتیاز */
  useEffect(() => {
    const el = ref.current?.querySelector(".so-ring");
    if (!el) return;
    const score = 82;
    const C = 999;
    const tween = gsap.fromTo(
      el,
      { strokeDashoffset: C },
      { strokeDashoffset: C * (1 - score / 100), duration: 1.6, delay: 0.4, ease: "power2.inOut" }
    );
    return () => {
      tween.kill();
    };
  }, []);

  const save = () => {
    window.localStorage.setItem(SEO_LS, JSON.stringify(meta));
    showToast("تنظیمات سئو ذخیره شد");
  };

  const current = meta[page] ?? defaultMeta[page];

  return (
    <div ref={ref} className="space-y-5">
      <div className="grid xl:grid-cols-[280px_1fr] gap-5">
        {/* حلقه‌ی امتیاز سئو */}
        <div className="so-block card-soft p-6 text-center">
          <h3 className="font-extrabold text-ink mb-4">امتیاز کل سئو</h3>
          <div className="relative w-40 h-40 mx-auto" dir="ltr">
            <svg viewBox="0 0 120 120" className="w-full h-full -rotate-90">
              <circle cx="60" cy="60" r="52" fill="none" stroke="#f1eada" strokeWidth="10" />
              <circle
                className="so-ring"
                cx="60"
                cy="60"
                r="52"
                fill="none"
                stroke="#47522e"
                strokeWidth="10"
                strokeLinecap="round"
                strokeDasharray="999"
              />
            </svg>
            <div className="absolute inset-0 grid place-items-center">
              <div>
                <p className="text-3xl font-extrabold text-olive-deep">۸۲</p>
                <p className="text-[11px] text-muted">از ۱۰۰</p>
              </div>
            </div>
          </div>
          <ul className="mt-5 space-y-2 text-right">
            {seoChecklist.map((c) => (
              <li key={c.label} className="flex items-center gap-2 text-[12px]">
                {c.ok ? (
                  <CheckCircle2 size={15} className="text-olive shrink-0" />
                ) : (
                  <AlertCircle size={15} className="text-gold shrink-0" />
                )}
                <span className={c.ok ? "text-ink/70" : "text-ink/90 font-bold"}>{c.label}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* ویرایش متای صفحه */}
        <div className="so-block card-soft p-6">
          <div className="flex items-center justify-between gap-3 flex-wrap">
            <h3 className="font-extrabold text-ink flex items-center gap-2">
              <Globe size={17} className="text-olive" />
              تنظیمات سئوی صفحات
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {Object.keys(defaultMeta).map((p) => (
                <button
                  key={p}
                  type="button"
                  onClick={() => setPage(p)}
                  className={cx(
                    "rounded-full px-3.5 py-1.5 text-[11px] font-bold transition-colors",
                    page === p ? "bg-burgundy text-cream" : "chip-soft text-ink/60 hover:text-burgundy"
                  )}
                >
                  {p === "/" ? "خانه" : p.replace("/", "")}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-5 space-y-3.5">
            <div>
              <label className="text-[12px] font-bold text-ink/70">عنوان سئو (Title)</label>
              <input
                value={current.title}
                onChange={(e) => setMeta({ ...meta, [page]: { ...current, title: e.target.value } })}
                className="input-soft mt-1.5"
              />
            </div>
            <div>
              <label className="text-[12px] font-bold text-ink/70">توضیح متا (Description)</label>
              <textarea
                rows={3}
                value={current.desc}
                onChange={(e) => setMeta({ ...meta, [page]: { ...current, desc: e.target.value } })}
                className="input-soft mt-1.5 resize-none"
              />
            </div>
            <div>
              <label className="text-[12px] font-bold text-ink/70">کلمات کلیدی</label>
              <input
                value={current.keywords}
                onChange={(e) => setMeta({ ...meta, [page]: { ...current, keywords: e.target.value } })}
                className="input-soft mt-1.5"
              />
            </div>

            {/* پیش‌نمایش گوگل */}
            <div>
              <p className="text-[12px] font-bold text-ink/70 mb-2">پیش‌نمایش در نتایج گوگل:</p>
              <div className="rounded-2xl border border-sand2/60 bg-white/70 p-4 max-w-lg">
                <p className="text-[11px] text-olive-deep" dir="ltr">vesna.example › {page === "/" ? "" : page.slice(1)}</p>
                <p className="text-[15px] text-[#1a0dab] font-semibold mt-0.5 truncate" dir="ltr">
                  {current.title}
                </p>
                <p className="text-[12px] text-ink/60 leading-6 mt-1 line-clamp-2">{current.desc}</p>
              </div>
            </div>

            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={save}
                className="btn-oval bg-olive text-cream hover:bg-olive-deep"
              >
                ذخیره تنظیمات
              </button>
              <button
                type="button"
                onClick={() => {
                  setMeta({ ...meta, [page]: defaultMeta[page] });
                  showToast("به مقدار پیش‌فرض بازگشت");
                }}
                className="btn-oval chip-soft text-ink/70 hover:text-burgundy"
              >
                بازنشانی این صفحه
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* robots و sitemap */}
      <div className="grid md:grid-cols-2 gap-5">
        <CodeCard title="robots.txt" code={robotsTxt} onCopy={() => showToast("محتوای robots.txt کپی شد")} />
        <CodeCard title="sitemap.xml" code={sitemapXml} onCopy={() => showToast("محتوای sitemap.xml کپی شد")} />
      </div>
    </div>
  );
}

/* ═══════════════════ مقالات (برای سئو) ═══════════════════ */

const emptyArticle = {
  id: "",
  title: "",
  category: "راهنمای خرید",
  minutes: "5",
  excerpt: "",
  slug: "",
  metaDesc: "",
  keywords: "",
  image: articleImageOptions[0],
  published: true,
};

export function ArticlesSection() {
  const { articles, addArticle, updateArticle, deleteArticle, resetArticles } = useStore();
  const [form, setForm] = useState<typeof emptyArticle | null>(null);
  const [confirmId, setConfirmId] = useState<string | null>(null);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        ".art-row",
        { y: 16, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.4, stagger: 0.05, ease: "power2.out" }
      );
    }, ref);
    return () => ctx.revert();
  }, [articles.length]);

  const openAdd = () => setForm({ ...emptyArticle });
  const openEdit = (a: Article) =>
    setForm({
      id: a.id,
      title: a.title,
      category: a.category,
      minutes: String(a.minutes),
      excerpt: a.excerpt,
      slug: a.slug ?? "",
      metaDesc: a.metaDesc ?? "",
      keywords: (a.keywords ?? []).join("، "),
      image: a.image,
      published: a.published !== false,
    });

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form || !form.title.trim()) return;
    const a: Article = {
      id: form.id || `a${Date.now()}`,
      title: form.title.trim(),
      category: form.category,
      minutes: Number(form.minutes) || 5,
      excerpt: form.excerpt.trim(),
      image: form.image,
      slug: form.slug.trim() || `article-${Date.now()}`,
      metaDesc: form.metaDesc.trim() || form.excerpt.trim(),
      keywords: form.keywords.split(/[،,]/).map((k) => k.trim()).filter(Boolean),
      published: form.published,
      date: new Intl.DateTimeFormat("fa-IR").format(new Date()),
    };
    if (form.id) updateArticle(a);
    else addArticle(a);
    setForm(null);
  };

  const togglePublish = (a: Article) =>
    updateArticle({ ...a, published: a.published === false });

  return (
    <div ref={ref}>
      <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
        <h3 className="font-extrabold text-ink flex items-center gap-2">
          <Newspaper size={18} className="text-olive" />
          مقالات مجله
          <span className="text-[12px] font-semibold text-muted">
            ({faNum(articles.filter((a) => a.published !== false).length)} منتشرشده از {faNum(articles.length)})
          </span>
        </h3>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={resetArticles}
            className="inline-flex items-center gap-1.5 rounded-full chip-soft text-[12px] font-bold text-ink/60 px-4 py-2.5 hover:text-burgundy transition-colors"
          >
            <RotateCcw size={14} />
            بازنشانی
          </button>
          <button
            type="button"
            onClick={openAdd}
            className="inline-flex items-center gap-1.5 rounded-full bg-olive text-cream text-[13px] font-bold px-4 py-2.5 hover:bg-olive-deep transition-colors"
          >
            <Plus size={16} />
            مقاله جدید
          </button>
        </div>
      </div>

      {/* جدول مقالات */}
      <div className="card-soft overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-right text-[13px] min-w-[640px]">
            <thead>
              <tr className="text-[11px] text-muted bg-cream2/70">
                <th className="px-4 py-3 font-bold">مقاله</th>
                <th className="px-4 py-3 font-bold">دسته</th>
                <th className="px-4 py-3 font-bold">اسلاگ (URL)</th>
                <th className="px-4 py-3 font-bold">کلمات کلیدی</th>
                <th className="px-4 py-3 font-bold">وضعیت</th>
                <th className="px-4 py-3 font-bold text-center">عملیات</th>
              </tr>
            </thead>
            <tbody>
              {articles.map((a) => (
                <tr key={a.id} className="art-row border-t border-sand2/40">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <img src={a.image} alt={a.title} className="w-12 h-12 rounded-xl object-cover shrink-0" />
                      <div className="min-w-0">
                        <p className="font-bold text-ink truncate max-w-56">{a.title}</p>
                        <p className="text-[10px] text-muted mt-0.5">
                          {faNum(a.minutes)} دقیقه — {a.date}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-ink/70">{a.category}</td>
                  <td className="px-4 py-3 text-[11px] text-muted" dir="ltr">/{a.slug ?? "—"}</td>
                  <td className="px-4 py-3">
                    <div className="flex flex-wrap gap-1 max-w-44">
                      {(a.keywords ?? []).slice(0, 2).map((k) => (
                        <span key={k} className="text-[10px] font-bold bg-gold/15 text-olive-deep px-2 py-0.5 rounded-full">
                          {k}
                        </span>
                      ))}
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <button
                      type="button"
                      onClick={() => togglePublish(a)}
                      className={cx(
                        "text-[11px] font-bold px-3 py-1.5 rounded-full transition-colors",
                        a.published !== false
                          ? "bg-olive/10 text-olive hover:bg-olive/20"
                          : "bg-burgundy/10 text-burgundy hover:bg-burgundy/20"
                      )}
                    >
                      {a.published !== false ? "منتشرشده" : "پیش‌نویس"}
                    </button>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex items-center justify-center gap-1.5">
                      <button
                        type="button"
                        aria-label={`ویرایش ${a.title}`}
                        onClick={() => openEdit(a)}
                        className="grid place-items-center w-8 h-8 rounded-full text-olive hover:bg-olive/10 transition-colors"
                      >
                        <Pencil size={15} />
                      </button>
                      <button
                        type="button"
                        aria-label={`حذف ${a.title}`}
                        onClick={() => setConfirmId(a.id)}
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

      <p className="mt-3 text-[11px] text-muted flex items-center gap-1.5">
        <ExternalLink size={13} />
        مقالات منتشرشده بلافاصله در صفحه‌ی «مجله ما» و بخش مجله‌ی صفحه اصلی دیده می‌شوند.
      </p>

      {/* تایید حذف */}
      {confirmId && (
        <ConfirmModal
          onClose={() => setConfirmId(null)}
          onConfirm={() => {
            deleteArticle(confirmId);
            setConfirmId(null);
          }}
          title="حذف این مقاله؟"
          desc="مقاله از مجله و صفحه اصلی حذف می‌شود."
        />
      )}

      {/* فرم مقاله */}
      {form && (
        <div
          className="fixed inset-0 z-[80] grid place-items-center bg-olive-deep/45 backdrop-blur-sm px-4"
          onClick={() => setForm(null)}
        >
          <div
            className="card-soft max-w-lg w-full p-6 shadow-card max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-extrabold text-ink">
                {form.id ? "ویرایش مقاله" : "افزودن مقاله جدید"}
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

            <form onSubmit={submit} className="mt-5 space-y-3.5">
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                placeholder="عنوان مقاله"
                className="input-soft"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  dir="ltr"
                  value={form.slug}
                  onChange={(e) => setForm({ ...form, slug: e.target.value.replace(/[^\w-]/g, "-") })}
                  placeholder="article-slug"
                  className="input-soft text-left"
                />
                <select
                  value={form.category}
                  onChange={(e) => setForm({ ...form, category: e.target.value })}
                  className="input-soft"
                >
                  {["راهنمای خرید", "ترند", "دکوراسیون", "رنگ و پالت", "نورپردازی", "نگه‌داری"].map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>
              <textarea
                rows={2}
                value={form.excerpt}
                onChange={(e) => setForm({ ...form, excerpt: e.target.value })}
                placeholder="چکیده‌ی مقاله (دو سه خط)"
                className="input-soft resize-none"
              />
              <textarea
                rows={2}
                value={form.metaDesc}
                onChange={(e) => setForm({ ...form, metaDesc: e.target.value })}
                placeholder="توضیح متا برای سئو (Meta Description)"
                className="input-soft resize-none"
              />
              <div className="grid grid-cols-2 gap-3">
                <input
                  value={form.keywords}
                  onChange={(e) => setForm({ ...form, keywords: e.target.value })}
                  placeholder="کلمات کلیدی (با ، جدا کنید)"
                  className="input-soft"
                />
                <input
                  dir="ltr"
                  inputMode="numeric"
                  value={form.minutes}
                  onChange={(e) => setForm({ ...form, minutes: e.target.value.replace(/\D/g, "") })}
                  placeholder="مدت مطالعه (دقیقه)"
                  className="input-soft text-left"
                />
              </div>
              <div>
                <label className="text-[12px] font-bold text-ink/70">تصویر مقاله</label>
                <div className="mt-2 grid grid-cols-6 gap-2">
                  {articleImageOptions.map((src) => (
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
                      <img src={src} alt="" className="w-full h-12 object-cover" />
                    </button>
                  ))}
                </div>
              </div>
              <label className="flex items-center gap-2 text-[13px] font-bold text-ink/70 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.published}
                  onChange={(e) => setForm({ ...form, published: e.target.checked })}
                  className="w-4 h-4 accent-[#47522e]"
                />
                انتشار مقاله (در غیر این صورت پیش‌نویس ذخیره می‌شود)
              </label>
              <button
                type="submit"
                className="btn-oval w-full justify-center bg-olive text-cream hover:bg-olive-deep"
              >
                {form.id ? "ذخیره تغییرات" : "ثبت مقاله"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

/* ═══════════════════ اجزای مشترک ═══════════════════ */

/* کارت آمار کوچک */
function MiniStat({
  icon: Icon,
  label,
  value,
  tone,
}: {
  icon: typeof Users;
  label: string;
  value: string;
  tone: string;
}) {
  return (
    <div className="st-card card-soft p-5">
      <span className={`grid place-items-center w-11 h-11 rounded-2xl ${tone}`}>
        <Icon size={20} strokeWidth={1.8} />
      </span>
      <p className="mt-3.5 text-xl font-extrabold text-ink">{value}</p>
      <p className="mt-1 text-[12px] text-muted">{label}</p>
    </div>
  );
}

/* مودال تایید حذف */
function ConfirmModal({
  title,
  desc,
  onClose,
  onConfirm,
}: {
  title: string;
  desc: string;
  onClose: () => void;
  onConfirm: () => void;
}) {
  return (
    <div
      className="fixed inset-0 z-[80] grid place-items-center bg-olive-deep/45 backdrop-blur-sm px-4"
      onClick={onClose}
    >
      <div
        className="card-soft max-w-xs w-full p-6 text-center shadow-card"
        onClick={(e) => e.stopPropagation()}
      >
        <Trash2 size={26} className="mx-auto text-burgundy" strokeWidth={1.6} />
        <p className="mt-3 text-sm font-bold text-ink">{title}</p>
        <p className="mt-1 text-[12px] text-muted">{desc}</p>
        <div className="mt-5 flex items-center gap-2.5 justify-center">
          <button
            type="button"
            onClick={onConfirm}
            className="rounded-full bg-burgundy text-cream text-[13px] font-bold px-5 py-2.5 hover:bg-burgundy-deep transition-colors"
          >
            حذف شود
          </button>
          <button
            type="button"
            onClick={onClose}
            className="rounded-full chip-soft text-[13px] font-bold text-ink/70 px-5 py-2.5 hover:text-ink"
          >
            انصراف
          </button>
        </div>
      </div>
    </div>
  );
}

/* کارت کد (robots/sitemap) با دکمه کپی */
function CodeCard({ title, code, onCopy }: { title: string; code: string; onCopy: () => void }) {
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      onCopy();
    } catch {
      /* بی‌صدا رد شود */
    }
  };
  return (
    <div className="so-block card-soft p-6">
      <div className="flex items-center justify-between mb-3">
        <h3 className="font-extrabold text-ink flex items-center gap-2">
          <Globe size={16} className="text-olive" />
          {title}
        </h3>
        <button
          type="button"
          onClick={copy}
          aria-label={`کپی ${title}`}
          className="grid place-items-center w-9 h-9 rounded-full bg-cream2 text-ink/60 hover:text-olive transition-colors"
        >
          <Copy size={15} />
        </button>
      </div>
      <pre
        dir="ltr"
        className="text-left text-[11px] leading-6 bg-white/70 border border-sand2/60 rounded-2xl p-4 overflow-x-auto text-ink/75 font-mono"
      >
        {code}
      </pre>
    </div>
  );
}
