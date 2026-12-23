"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type Props = {
  children: ReactNode;
  className?: string;
  /** دامنه‌ی جابه‌جایی عمودی بر حسب درصد ارتفاع عنصر */
  amount?: number;
  /** نرمی دنبال‌کردن اسکرول */
  scrub?: number;
};

/**
 * پارالاکس اسکرول — عنصر هنگام اسکرول با سرعتی متفاوت حرکت می‌کند
 * (GSAP ScrollTrigger با scrub؛ از تکنیک کامپوننت‌محور و امن با unmount)
 */
export default function Parallax({ children, className, amount = 8, scrub = 1 }: Props) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { yPercent: -amount },
        {
          yPercent: amount,
          ease: "none",
          scrollTrigger: {
            trigger: el,
            start: "top bottom",
            end: "bottom top",
            scrub,
            invalidateOnRefresh: true,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, [amount, scrub]);

  return (
    <div className={className} style={{ willChange: "transform" }} ref={ref}>
      {children}
    </div>
  );
}
