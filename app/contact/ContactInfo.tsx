"use client";

import { useEffect, useRef } from "react";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import gsap from "gsap";
import { withBase } from "@/lib/utils";

const items = [
  { icon: Phone,    title: "تلفن فروشگاه",   value: "۰۲۱–۹۱۰۰۸۸۰۰", desc: "شنبه تا پنجشنبه پاسخ‌گوییم" },
  { icon: Mail,     title: "ایمیل",          value: "hello@vesna-home.ir", desc: "کمتر از ۲۴ ساعت پاسخ می‌دهیم" },
  { icon: MapPin,   title: "نشانی شوری‌کل",  value: "تهران، خیابان ولیعصر، نرسیده به میدان ونک، پلاک ۱۲۴", desc: "شوروم دوطبقه با پارکینگ" },
  { icon: Clock,    title: "ساعات کاری",     value: "۹ صبح تا ۹ شب", desc: "جمعه‌ها از ۱۱ صبح" },
];

/** کارت‌های اطلاعات تماس + تصویر شوروم با ورود GSAP */
export default function ContactInfo() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".ci-part"),
        { y: 34, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.8,
          stagger: 0.1,
          ease: "power3.out",
          scrollTrigger: undefined,
          delay: 0.15,
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="flex flex-col gap-4">
      {items.map((it) => (
        <div
          key={it.title}
          className="ci-part card-soft px-5 py-4 flex items-center gap-4 transition-all duration-500 hover:-translate-y-1 hover:shadow-card"
        >
          <span className="grid place-items-center w-12 h-12 shrink-0 rounded-2xl bg-cream border border-sand2/50 text-olive">
            <it.icon size={20} strokeWidth={1.6} />
          </span>
          <div>
            <p className="text-xs font-semibold text-muted">{it.title}</p>
            <p className="mt-0.5 text-sm font-extrabold text-ink">{it.value}</p>
            <p className="mt-0.5 text-[11px] text-muted">{it.desc}</p>
          </div>
        </div>
      ))}

      {/* تصویر شوروم */}
      <div className="ci-part relative overflow-hidden rounded-[2.4rem] h-44 shadow-soft">
        <img
          src={withBase("/images/contact.jpg")}
          alt="شوروم مبلمان وسنا"
          loading="lazy"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-burgundy-deep/60 to-transparent" />
        <p className="absolute bottom-5 right-6 text-cream text-sm font-bold">
          شوروم وسنا — قلبِ گرمِ خانه‌ی ما
        </p>
      </div>
    </div>
  );
}
