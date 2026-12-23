"use client";

import { useEffect, useRef } from "react";

/**
 * نوار پیشرفت اسکرول — خط طلایی باریک بالای صفحه.
 * نسخه‌ی سبک: با requestAnimationFrame و passive listener (بدون GSAP)
 */
export default function ScrollProgress() {
  const bar = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = bar.current;
    if (!el) return;

    let raf = 0;
    const update = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, window.scrollY / max) : 0;
      el.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="fixed top-0 inset-x-0 h-[3px] z-[70] pointer-events-none" aria-hidden>
      <div
        ref={bar}
        className="h-full w-full bg-gradient-to-l from-gold via-[#c9a227] to-burgundy rounded-full"
        style={{ transform: "scaleX(0)", transformOrigin: "100% 50%" }}
      />
    </div>
  );
}
