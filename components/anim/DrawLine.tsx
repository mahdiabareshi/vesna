"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * خط طلایی بخش‌ها — هنگام دیده‌شدن از راست کشیده می‌شود
 * و بعدش یک برقِ ظریف روی آن حرکت می‌کند (حس لوکس)
 */
export default function DrawLine({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      let started = false;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !started) {
              started = true;
              const tl = gsap.timeline();
              tl.fromTo(
                el,
                { scaleX: 0, transformOrigin: "right center" },
                { scaleX: 1, duration: 0.9, ease: "expo.out" }
              );
              io.disconnect();
            }
          });
        },
        { threshold: 0.5 }
      );
      io.observe(el);
      return () => io.disconnect();
    }, el);
    return () => ctx.revert();
  }, []);

  return <span ref={ref} className={`gold-line ${className}`} aria-hidden />;
}
