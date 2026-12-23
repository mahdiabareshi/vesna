"use client";

import { useState } from "react";
import Link from "next/link";
import { Instagram, Send, MessageCircle, ChevronLeft, ShieldCheck } from "lucide-react";
import Logo from "./Logo";
import Reveal from "./anim/Reveal";
import Parallax from "./anim/Parallax";

const cols = [
  {
    title: "درباره وسنا",
    links: [
      { label: "درباره ما", href: "/" },
      { label: "مدیریت و کارکنان", href: "/" },
      { label: "مجله مبلمان", href: "/magazine" },
      { label: "تماس با ما", href: "/contact" },
    ],
  },
  {
    title: "خدمات مشتریان",
    links: [
      { label: "سوالات متداول", href: "/" },
      { label: "پیگیری سفارش", href: "/account" },
      { label: "سبد خرید", href: "/cart" },
      { label: "علاقه‌مندی‌ها", href: "/favorites" },
      { label: "حساب کاربری", href: "/account" },
    ],
  },
  {
    title: "محصولات",
    links: [
      { label: "مبل راحتی", href: "/products?cat=comfort" },
      { label: "مبل ال", href: "/products?cat=l" },
      { label: "مبل تک‌نفره", href: "/products?cat=single" },
      { label: "مبل تخت‌خواب‌شو", href: "/products?cat=bed" },
      { label: "پاف و پین‌یک", href: "/products?cat=pouf" },
      { label: "میز و جلو مبلی", href: "/products?cat=table" },
    ],
  },
];

export default function Footer() {
  const [email, setEmail] = useState("");
  const [sent, setSent] = useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSent(true);
    setEmail("");
    setTimeout(() => setSent(false), 3200);
  };

  return (
    <footer className="relative mt-20">
      {/* موج بالای فوتر — کرم روی زرشکی روی زیتونی + پارالاکس اسکرول */}
      <div className="relative h-24 md:h-32 overflow-hidden">
        <Parallax className="absolute inset-x-0 -top-3 -bottom-4" amount={5}>
          <svg
            className="w-full h-full"
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            aria-hidden
          >
          <path
            d="M0,96 C240,150 480,40 720,70 C960,100 1200,150 1440,90 L1440,160 L0,160 Z"
            fill="#5e1f2e"
          />
          <path
            d="M0,120 C260,160 520,60 760,90 C1000,120 1240,165 1440,115 L1440,160 L0,160 Z"
            fill="#3d4527"
          />
          </svg>
        </Parallax>
      </div>

      <div className="relative bg-[#3d4527] text-cream overflow-hidden">
        <div className="mx-auto max-w-7xl px-5 md:px-8 pt-6 pb-28 md:pb-10">
          <Reveal className="grid gap-10 md:gap-8 md:grid-cols-12">
            {/* برند — راست */}
            <div className="md:col-span-3">
              <Logo light />
              <p className="mt-4 text-sm leading-7 text-cream/70">
                وسنا، انتخابی مطمئن برای خرید مبلمان و دکوراسیون با طراحی مدرن و
                کیفیت ماندگار؛ تجربه‌ای دلپذیر از خرید آنلاین مبلمان با تیمی
                حرفه‌ای و متخصص.
              </p>
            </div>

            {/* ستون‌های لینک */}
            {cols.map((col) => (
              <div key={col.title} className="md:col-span-2">
                <h4 className="text-sm font-extrabold mb-4 text-cream">{col.title}</h4>
                <ul className="space-y-2.5">
                  {col.links.map((l) => (
                    <li key={l.label}>
                      <Link
                        href={l.href}
                        className="text-[13px] text-cream/60 hover:text-gold transition-colors duration-300"
                      >
                        {l.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}

            {/* خبرنامه — چپ */}
            <div className="md:col-span-3">
              <h4 className="text-sm font-extrabold mb-4">از تخفیف‌ها و جدیدترین محصولات باخبر شوید</h4>
              <form onSubmit={submit} className="flex items-center gap-2 bg-cream/10 border border-cream/15 rounded-full p-1.5 backdrop-blur-sm">
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ایمیل خود را وارد کنید…"
                  className="flex-1 min-w-0 bg-transparent px-3 py-2 text-sm text-cream placeholder:text-cream/50 outline-none"
                />
                <button
                  type="submit"
                  aria-label="عضویت در خبرنامه"
                  className="grid place-items-center w-10 h-10 shrink-0 rounded-full bg-gold text-olive-deep hover:scale-105 transition-transform"
                >
                  <ChevronLeft size={19} strokeWidth={2.2} />
                </button>
              </form>
              {sent && (
                <p className="mt-2.5 text-xs font-semibold text-gold">عضویت شما ثبت شد؛ خوش آمدید!</p>
              )}

              {/* شبکه‌های اجتماعی */}
              <div className="mt-6 flex items-center gap-2.5">
                <Social aria="اینستاگرام وسنا"><Instagram size={18} strokeWidth={1.7} /></Social>
                <Social aria="تلگرام وسنا"><Send size={18} strokeWidth={1.7} /></Social>
                <Social aria="واتساپ وسنا"><MessageCircle size={18} strokeWidth={1.7} /></Social>
              </div>
            </div>
          </Reveal>

          {/* خط پایانی */}
          <div className="mt-10 pt-5 border-t border-cream/10 flex flex-col md:flex-row items-center justify-between gap-3">
            <p className="text-xs text-cream/55">
              © ۱۴۰۴ فروشگاه مبلمان وسنا — تمامی حقوق محفوظ است.
            </p>
            <div className="flex items-center gap-4">
              <Link
                href="/admin"
                className="text-xs text-cream/55 hover:text-gold transition-colors duration-300 inline-flex items-center gap-1.5"
              >
                <ShieldCheck size={14} strokeWidth={1.7} />
                پنل مدیریت
              </Link>
              <p className="text-xs text-cream/55">طراحی‌شده با وسواسِ یک طراح سایت، برای رزومه</p>
            </div>
          </div>
        </div>

        {/* هاله نرم */}
        <div className="absolute -top-24 -right-24 w-72 h-72 rounded-full bg-olive-soft/20 blur-3xl pointer-events-none" />
      </div>
    </footer>
  );
}

function Social({ children, aria }: { children: React.ReactNode; aria: string }) {
  return (
    <a
      href="#"
      aria-label={aria}
      className="grid place-items-center w-10 h-10 rounded-full border border-cream/20 text-cream/80 hover:text-olive-deep hover:bg-gold hover:border-gold transition-all duration-300 hover:-translate-y-0.5"
    >
      {children}
    </a>
  );
}
