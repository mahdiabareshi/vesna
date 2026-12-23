import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { withBase } from "@/lib/utils";
import Magnetic from "./anim/Magnetic";

/**
 * بنر «مبلمان مینیمال» — عکس مبل سبز داخل حباب + حباب‌های شناور با انیمیشن CSS
 */
export default function MinimalBanner() {
  return (
    <div className="relative">
      <div className="relative card-soft overflow-hidden md:h-[340px] grid md:grid-cols-[1fr_1.05fr]">
        {/* متن — در RTL سمت راست */}
        <div className="relative order-2 md:order-1 px-7 md:px-12 py-8 md:py-0 flex flex-col justify-center items-start gap-3 text-right">
          <span className="eyebrow">
            <span className="w-1.5 h-1.5 rounded-full bg-olive" />
            مجموعه جدید
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-olive-deep">مبلمان مینیمال</h2>
          <p className="text-sm md:text-[15px] text-muted leading-7 max-w-sm">
            سادگیِ هوشمندانه، زیباییِ ماندگار؛ طرح‌هایی کم‌حجم اما پرجزئیات برای
            فضاهای آرام و دقیق.
          </p>
          <Magnetic className="mt-2 w-fit">
            <Link
              href="/collections"
              className="btn-oval bg-olive text-cream hover:bg-olive-deep"
            >
              مشاهده مجموعه
              <span className="btn-arrow grid place-items-center w-8 h-8 rounded-full bg-cream text-olive">
                <ArrowLeft size={15} />
              </span>
            </Link>
          </Magnetic>
        </div>

        {/* تصویر — در RTL سمت چپ؛ عکس کراپ‌شده تا مبل کامل دیده شود */}
        <div className="relative order-1 md:order-2 h-64 md:h-full overflow-hidden md:rounded-se-[5rem]">
          <div className="absolute inset-0">
            <img
              src={withBase("/images/minimal-banner.jpg")}
              alt="مبل تک‌نفره سبز زیتونی از مجموعه مینیمال وسنا به همراه میز کناری و لیوان"
              loading="lazy"
              decoding="async"
              className="mb-img w-full h-full object-cover"
            />
          </div>
          {/* حباب بیضی جزئیات — شناور با انیمیشن CSS */}
          <div className="mb-bubble float-a hidden md:block absolute top-10 -right-7 w-24 h-32 rounded-full overflow-hidden border-4 border-cream shadow-soft rotate-12 z-10">
            <img
              src={withBase("/images/minimal-detail.png")}
              alt=""
              aria-hidden
              className="w-full h-full object-cover"
            />
          </div>
          <div className="mb-bubble2 float-b hidden md:block absolute bottom-8 right-16 w-12 h-12 rounded-full bg-olive/80 border-4 border-cream shadow-soft" />
        </div>

        {/* برگ تزئینی */}
        <svg
          className="hidden md:block absolute -top-3 left-10 w-24 h-24 text-olive/25"
          viewBox="0 0 100 100"
          fill="currentColor"
          aria-hidden
        >
          <path d="M50 8 C74 20 88 44 84 66 C80 86 62 94 46 92 C28 90 12 78 14 58 C16 36 30 14 50 8 Z" opacity="0.5" />
          <path d="M50 14 L50 88" stroke="#3d4527" strokeWidth="2" fill="none" opacity="0.4" />
        </svg>
      </div>
    </div>
  );
}
