"use client";

import { useEffect, useRef } from "react";
import type { ReactNode } from "react";
import gsap from "gsap";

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
 * ظرف انیمیشن ظاهرشدن هنگام اسکرول.
 * از IntersectionObserver استفاده می‌کند تا با هر سرعت اسکرولی هم اجرا شود؛
 * خود حرکت با GSAP انجام می‌شود.
 */
export default function Reveal({
  children,
  className,
  y = 44,
  delay = 0,
  stagger = 0.09,
}: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const kids = Array.from(el.children) as HTMLElement[];
    if (!kids.length) return;

    const ctx = gsap.context(() => {
      gsap.set(kids, { opacity: 0, y, filter: "blur(8px)" });
      const anim = gsap.to(kids, {
        opacity: 1,
        y: 0,
        filter: "blur(0px)",
        duration: 1,
        ease: "power3.out",
        delay,
        stagger,
        paused: true,
      });

      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              anim.play();
              io.disconnect();
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -8% 0px" }
      );
      io.observe(el);

      return () => io.disconnect();
    }, el);

    return () => ctx.revert();
  }, [y, delay, stagger]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
