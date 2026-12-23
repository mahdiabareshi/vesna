"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { faNum } from "@/lib/utils";

type Props = {
  value: number;
  suffix?: string;
  className?: string;
};

/** شمارنده‌ی عددی با اعداد فارسی که هنگام دیده‌شدن اجرا می‌شود */
export default function Counter({ value, suffix = "", className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const obj = { v: 0 };
    const ctx = gsap.context(() => {
      let started = false;
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !started) {
              started = true;
              gsap.to(obj, {
                v: value,
                duration: 1.8,
                ease: "power2.out",
                onUpdate: () => {
                  el.textContent = faNum(Math.round(obj.v)) + suffix;
                },
              });
              io.disconnect();
            }
          });
        },
        { threshold: 0.4 }
      );
      io.observe(el);
      return () => io.disconnect();
    }, el);
    return () => ctx.revert();
  }, [value, suffix]);

  return (
    <span ref={ref} className={className}>
      ۰{suffix}
    </span>
  );
}
