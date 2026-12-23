"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
  /** فاصله‌ی عمودی اولیه */
  y?: number;
  delay?: number;
  /** فاصله‌ی بین فرزندان */
  stagger?: number;
};

/**
 * ظرف «ظاهرشدن آرام محتوا هنگام اسکرول» — نسخه‌ی سبک بدون GSAP.
 * فقط opacity و transform (بدون فیلتر blur) تا روی موبایل هم روان باشد.
 * مخفی/ظاهر شدن با CSS انجام می‌شود و IntersectionObserver فقط کلاس می‌دهد.
 */
export default function Reveal({
  children,
  className,
  y = 26,
  delay = 0,
  stagger = 0.08,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const kids = Array.from(el.children) as HTMLElement[];
    kids.forEach((k, i) => {
      k.style.transitionDelay = `${(delay + i * stagger).toFixed(2)}s`;
    });

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add("rv-on");
            io.disconnect();
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -6% 0px" }
    );
    io.observe(el);

    return () => io.disconnect();
  }, [y, delay, stagger]);

  return (
    <div
      ref={ref}
      className={`rv ${className ?? ""}`}
      style={{ "--rv-y": `${y}px` } as React.CSSProperties}
    >
      {children}
    </div>
  );
}
