"use client";

import { useEffect, useRef } from "react";

/**
 * خط طلایی بخش‌ها — هنگام دیده‌شدن از راست کشیده می‌شود.
 * نسخه‌ی سبک: فقط یک کلاس CSS با transition — بدون GSAP.
 */
export default function DrawLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("dl-on");
            io.disconnect();
          }
        });
      },
      { threshold: 0.5 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return <span ref={ref} className={`gold-line dl ${className}`} aria-hidden />;
}
