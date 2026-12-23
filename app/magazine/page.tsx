import { Leaf, Sparkles } from "lucide-react";
import PageHeader from "@/components/PageHeader";
import MagazineList from "./MagazineList";
import { withBase } from "@/lib/utils";

export const metadata = {
  title: "مجله مبلمان و دکوراسیون | وسنا",
  description: "مقالات آموزشی درباره خرید مبلمان، دکوراسیون و ترندهای طراحی داخلی",
};

export default function MagazinePage() {
  return (
    <main>
      <PageHeader
        title="مجله مبلمان و دکوراسیون"
        desc="مقالات آموزشی و فوتز"
        crumbs={[{ label: "مجله ما" }]}
      />

      {/* نوار متحرک بالا */}
      <div className="mx-auto max-w-7xl px-4 md:px-8 mb-10">
        <div className="chip-soft rounded-full overflow-hidden py-2.5">
          <div className="marquee-track flex w-max gap-8 text-xs font-bold text-muted whitespace-nowrap px-4">
            {Array.from({ length: 2 }).map((_, k) => (
              <div key={k} className="flex gap-8">
                {[
                  "راهنمای خرید مبل",
                  "ترندهای ۲۰۲۵",
                  "رنگ‌بندی فضای نشیمن",
                  "نگه‌داری از پارچه",
                  "چیدمان مینیمال",
                  "نورپردازی گرم",
                  "سبک اسکاندیناوی",
                ].map((t) => (
                  <span key={t} className="flex items-center gap-2">
                    <Leaf size={13} className="text-olive" />
                    {t}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        {/* مقاله شاخص */}
        <div className="relative overflow-hidden rounded-[2.8rem] bg-cream2 shadow-soft grid md:grid-cols-2 min-h-[320px]">
          <div className="relative h-60 md:h-auto overflow-hidden">
            <img
              src={withBase("/images/blog-2.jpg")}
              alt="ترندهای مبلمان در سال ۲۰۲۵"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <span className="absolute top-5 right-5 inline-flex items-center gap-1.5 bg-burgundy text-cream text-[11px] font-bold px-3.5 py-1.5 rounded-full">
              <Sparkles size={13} />
              مقاله برگزیده
            </span>
          </div>
          <div className="px-7 md:px-12 py-8 md:py-0 flex flex-col justify-center items-start gap-3">
            <span className="eyebrow">
              <span className="w-1.5 h-1.5 rounded-full bg-gold" />
              ترند
            </span>
            <h2 className="text-2xl md:text-[1.9rem] font-extrabold text-olive-deep leading-relaxed">
              ترندهای مبلمان در سال ۲۰۲۵؛ بازگشت فرم‌های لبه‌گرد
            </h2>
            <p className="text-sm text-muted leading-7 max-w-md">
              فرم‌های نرم و لبه‌گرد، پالت کرم و زیتونی و نورپردازی لایه‌ای؛ سه
              ترندی که امسال نشیمن‌ها را دنج‌تر از همیشه کرده‌اند. در این مقاله
              با مثال‌های واقعی نشان می‌دهیم چطور این ترندها را به خانه‌ی خود
              بیاورید.
            </p>
            <div className="mt-2 flex items-center gap-2 text-xs font-semibold text-muted">
              <span className="w-9 h-9 rounded-full bg-olive text-cream grid place-items-center text-[11px] font-bold">ن.ر</span>
              نگار رستمی — ۷ دقیقه مطالعه
            </div>
          </div>
        </div>

        {/* لیست مقالات */}
        <div className="mt-12">
          <MagazineList />
        </div>
      </div>
    </main>
  );
}
