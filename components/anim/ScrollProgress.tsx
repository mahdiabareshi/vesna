"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * نوار پیشرفت اسکرول — خط طلایی باریک بالای صفحه
 * با اسکرول کاربر به‌صورت نرم پر می‌شود (GSAP ScrollTrigger)
 */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: "none",
          transformOrigin: "100% 50%", /* در RTL از راست پر می‌شود */
          scrollTrigger: {
            trigger: document.documentElement,
            start: "top top",
            end: "bottom bottom",
            scrub: 0.4,
          },
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 h-[3px] z-[70] pointer-events-none" aria-hidden>
      <div
        ref={bar}
        className="h-full w-full scale-x-0 bg-gradient-to-l from-gold via-[#c9a227] to-burgundy rounded-full"
      />
    </div>
  );
}
