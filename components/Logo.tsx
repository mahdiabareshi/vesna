import { Leaf } from "lucide-react";
import Link from "next/link";

export default function Logo({ light = false }: { light?: boolean }) {
  return (
    <Link href="/" className="flex items-center gap-2.5 select-none" aria-label="وسنا — صفحه اصلی">
      <span
        className={`grid place-items-center w-10 h-10 rounded-full ${
          light ? "bg-cream/15 text-cream" : "bg-olive text-cream"
        }`}
      >
        <Leaf size={20} strokeWidth={1.8} className="-scale-x-100" />
      </span>
      <span className="leading-none">
        <span className={`block text-xl font-extrabold tracking-tight ${light ? "text-cream" : "text-olive-deep"}`}>
          وسنا
        </span>
        <span className={`block text-[9px] font-medium mt-1 ${light ? "text-cream/60" : "text-muted"}`}>
          Vesna Home Furniture
        </span>
      </span>
    </Link>
  );
}
