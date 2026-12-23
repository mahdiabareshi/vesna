"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { ChevronLeft } from "lucide-react";
import gsap from "gsap";

type Crumb = { label: string; href?: string };

/** سربرگ صفحات داخلی — با انیمیشن ورود GSAP */
export default function PageHeader({
  title,
  desc,
  crumbs = [],
}: {
  title: string;
  desc?: string;
  crumbs?: Crumb[];
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el.querySelectorAll(".ph-part"),
        { y: 30, opacity: 0, filter: "blur(6px)" },
        {
          y: 0,
          opacity: 1,
          filter: "blur(0px)",
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          delay: 0.1,
        }
      );
    }, el);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={ref} className="pt-28 md:pt-36 pb-10 md:pb-14">
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <nav className="ph-part flex items-center gap-1 text-xs font-semibold text-muted">
          <Link href="/" className="hover:text-olive transition-colors">
            خانه
          </Link>
          {crumbs.map((c) => (
            <span key={c.label} className="flex items-center gap-1">
              <ChevronLeft size={13} />
              {c.href ? (
                <Link href={c.href} className="hover:text-olive transition-colors">
                  {c.label}
                </Link>
              ) : (
                <span className="text-olive">{c.label}</span>
              )}
            </span>
          ))}
        </nav>
        <h1 className="ph-part mt-4 text-3xl md:text-5xl font-extrabold text-olive-deep">
          {title}
        </h1>
        <div className="ph-part mt-4 flex items-center gap-3">
          <span className="gold-line" aria-hidden />
          {desc && <p className="text-sm md:text-[15px] text-muted">{desc}</p>}
        </div>
      </div>
    </div>
  );
}
