"use client";

import { useEffect, useRef, useState } from "react";
import {
  LayoutDashboard,
  Package,
  ClipboardList,
  Settings,
  Users,
  Activity,
  Target,
  Globe,
  Newspaper,
  ShieldCheck,
  LogOut,
  Leaf,
} from "lucide-react";
import gsap from "gsap";
import { useStore } from "@/components/StoreContext";
import {
  DashboardSection,
  ProductsSection,
  OrdersSection,
  SettingsSection,
} from "./AdminSections";
import {
  UsersSection,
  SiteStatsSection,
  SeoStatsSection,
  SeoSection,
  ArticlesSection,
} from "./AdminExtra";
import { cx } from "@/lib/utils";

/* رمز نمایشی پنل */
const ADMIN_PASS = "admin123";
const SESSION_KEY = "vesna-admin";

type Tab =
  | "dashboard"
  | "products"
  | "orders"
  | "users"
  | "stats"
  | "seo-stats"
  | "seo"
  | "articles"
  | "settings";

const tabs: { id: Tab; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "داشبورد", icon: LayoutDashboard },
  { id: "products", label: "مدیریت محصولات", icon: Package },
  { id: "orders", label: "سفارش‌ها", icon: ClipboardList },
  { id: "users", label: "کاربران", icon: Users },
  { id: "stats", label: "آمار سایت", icon: Activity },
  { id: "seo-stats", label: "آمار سئو", icon: Target },
  { id: "seo", label: "مدیریت سئو", icon: Globe },
  { id: "articles", label: "مقالات", icon: Newspaper },
  { id: "settings", label: "تنظیمات", icon: Settings },
];

export default function AdminPage() {
  const { showToast } = useStore();
  const [authed, setAuthed] = useState(false);
  const [checked, setChecked] = useState(false);
  const [pass, setPass] = useState("");
  const [tab, setTab] = useState<Tab>("dashboard");
  const gateRef = useRef<HTMLDivElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  /* خواندن نشست از sessionStorage */
  useEffect(() => {
    setAuthed(sessionStorage.getItem(SESSION_KEY) === "1");
    setChecked(true);
  }, []);

  /* انیمیشن گیت ورود و پنل */
  useEffect(() => {
    const target = authed ? panelRef.current : gateRef.current;
    if (!target) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        target,
        { y: 34, opacity: 0, scale: 0.97 },
        { y: 0, opacity: 1, scale: 1, duration: 0.6, ease: "power3.out" }
      );
    }, target);
    return () => ctx.revert();
  }, [authed, checked]);

  const unlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (pass === ADMIN_PASS) {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
      showToast("به پنل مدیریت وسنا خوش آمدید");
    } else {
      /* لرزش کارت با رمز اشتباه */
      if (gateRef.current) {
        gsap.fromTo(
          gateRef.current,
          { x: 0 },
          { x: -9, duration: 0.09, repeat: 5, yoyo: true, ease: "power1.inOut", clearProps: "x" }
        );
      }
      showToast("رمز عبور اشتباه است");
    }
    setPass("");
  };

  /* جلوگیری از فلش در بارگذاری اولیه */
  if (!checked) return <main className="min-h-[60vh]" />;

  /* ── گیت ورود ── */
  if (!authed) {
    return (
      <main className="min-h-[70vh] grid place-items-center px-4 pt-24 pb-16">
        <div ref={gateRef} className="card-soft max-w-sm w-full p-8 text-center shadow-card">
          <span className="mx-auto grid place-items-center w-16 h-16 rounded-full bg-burgundy text-cream">
            <ShieldCheck size={28} strokeWidth={1.6} />
          </span>
          <h1 className="mt-4 text-lg font-extrabold text-ink">پنل مدیریت وسنا</h1>
          <p className="mt-1.5 text-[13px] text-muted">
            برای ورود، رمز مدیر را وارد کنید.
          </p>
          <form onSubmit={unlock} className="mt-6">
            <input
              type="password"
              dir="ltr"
              value={pass}
              onChange={(e) => setPass(e.target.value)}
              placeholder="••••••••"
              className="input-soft text-center tracking-widest"
              autoFocus
            />
            <button
              type="submit"
              className="btn-oval w-full justify-center mt-4 bg-burgundy text-cream hover:bg-burgundy-deep"
            >
              ورود به پنل
            </button>
          </form>
          <p className="mt-5 text-[11px] text-muted">
            رمز نسخه نمایشی: <span dir="ltr" className="font-bold text-ink/70">admin123</span>
          </p>
        </div>
      </main>
    );
  }

  /* ── پوسته پنل ── */
  return (
    <main className="pt-24 md:pt-28 pb-16 md:pb-10 px-4 md:px-8 max-w-7xl mx-auto">
      <div ref={panelRef} className="flex gap-6 items-start">
        {/* سایدبار — دسکتاپ */}
        <aside className="hidden md:block w-60 shrink-0 card-soft p-4 sticky top-24">
          <div className="flex items-center gap-2.5 px-2 py-3">
            <span className="grid place-items-center w-10 h-10 rounded-full bg-burgundy text-cream">
              <Leaf size={18} className="-scale-x-100" />
            </span>
            <div>
              <p className="text-sm font-extrabold text-ink">پنل مدیریت</p>
              <p className="text-[10px] text-muted mt-0.5">فروشگاه وسنا</p>
            </div>
          </div>
          <nav className="mt-3 space-y-1.5">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cx(
                  "w-full flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13px] font-bold transition-all duration-300",
                  tab === t.id
                    ? "bg-olive text-cream shadow-soft"
                    : "text-ink/65 hover:bg-cream2 hover:text-olive"
                )}
              >
                <t.icon size={17} strokeWidth={tab === t.id ? 2 : 1.7} />
                {t.label}
              </button>
            ))}
          </nav>
          <button
            type="button"
            onClick={() => {
              sessionStorage.removeItem(SESSION_KEY);
              setAuthed(false);
            }}
            className="mt-4 w-full flex items-center gap-2.5 rounded-2xl px-4 py-3 text-[13px] font-bold text-burgundy/80 hover:bg-burgundy/10 transition-colors"
          >
            <LogOut size={16} />
            خروج از پنل
          </button>
        </aside>

        {/* محتوا */}
        <div className="flex-1 min-w-0">
          {/* تب‌ها — موبایل */}
          <div className="md:hidden no-scrollbar flex gap-2 overflow-x-auto pb-1 mb-5">
            {tabs.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setTab(t.id)}
                className={cx(
                  "shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12px] font-bold border transition-all",
                  tab === t.id
                    ? "bg-olive text-cream border-olive"
                    : "chip-soft text-ink/70"
                )}
              >
                <t.icon size={15} />
                {t.label}
              </button>
            ))}
            <button
              type="button"
              onClick={() => {
                sessionStorage.removeItem(SESSION_KEY);
                setAuthed(false);
              }}
              className="shrink-0 inline-flex items-center gap-1.5 rounded-full px-4 py-2.5 text-[12px] font-bold text-burgundy border border-burgundy/30"
            >
              <LogOut size={15} />
              خروج
            </button>
          </div>

          <h1 className="hidden md:block text-2xl font-extrabold text-olive-deep mb-6">
            {tabs.find((t) => t.id === tab)?.label}
          </h1>

          {tab === "dashboard" && <DashboardSection go={(t) => setTab(t as Tab)} />}
          {tab === "products" && <ProductsSection />}
          {tab === "orders" && <OrdersSection />}
          {tab === "users" && <UsersSection />}
          {tab === "stats" && <SiteStatsSection />}
          {tab === "seo-stats" && <SeoStatsSection />}
          {tab === "seo" && <SeoSection />}
          {tab === "articles" && <ArticlesSection />}
          {tab === "settings" && <SettingsSection />}
        </div>
      </div>
    </main>
  );
}
