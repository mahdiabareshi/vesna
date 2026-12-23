"use client";

import { useEffect, useRef, type ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** دامنه‌ی حرکت بر حسب پیکسل */
  strength?: number;
};

/**
 * دکمه‌ی مغناطیسی — با حرکت ماوس نزدیک، عنصر کمی به سمت ماوس کشیده می‌شود
 * و هنگام خروج با فنری نرم به جای خود برمی‌گردد (فقط روی نشانگرهای دقیق).
 * نسخه‌ی سبک با transition در CSS — بدون GSAP.
 */
export default function Magnetic({ children, className, strength = 9 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(pointer: coarse)").matches) return;

    const move = (e: MouseEvent) => {
      const r = el.getBoundingClientRect();
      const dx = ((e.clientX - (r.left + r.width / 2)) / r.width) * strength * 2;
      const dy = ((e.clientY - (r.top + r.height / 2)) / r.height) * strength * 2;
      el.style.transition = "transform 0.18s ease-out";
      el.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
    };
    const leave = () => {
      el.style.transition = "transform 0.6s cubic-bezier(0.2, 0.9, 0.3, 1.4)";
      el.style.transform = "translate(0, 0)";
    };

    el.addEventListener("mousemove", move);
    el.addEventListener("mouseleave", leave);
    return () => {
      el.removeEventListener("mousemove", move);
      el.removeEventListener("mouseleave", leave);
    };
  }, [strength]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
