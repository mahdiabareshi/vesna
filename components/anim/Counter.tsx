"use client";

import { useEffect, useRef } from "react";
import { faNum } from "@/lib/utils";

type Props = {
  value: number;
  suffix?: string;
  className?: string;
};

/** شمارنده‌ی عددی با اعداد فارسی که هنگام دیده‌شدن اجرا می‌شود — سبک، با requestAnimationFrame */
export default function Counter({ value, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    let started = false;
    let raf = 0;

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && !started) {
            started = true;
            io.disconnect();
            const t0 = performance.now();
            const dur = 1600;
            const tick = (t: number) => {
              const p = Math.min(1, (t - t0) / dur);
              const eased = 1 - Math.pow(1 - p, 2);
              el.textContent = faNum(Math.round(value * eased)) + suffix;
              if (p < 1) raf = requestAnimationFrame(tick);
            };
            raf = requestAnimationFrame(tick);
          }
        });
      },
      { threshold: 0.4 }
    );
    io.observe(el);

    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [value, suffix]);

  return (
    <span ref={ref} className={className}>
      ۰{suffix}
    </span>
  );
}
