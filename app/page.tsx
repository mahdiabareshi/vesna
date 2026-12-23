import HeroBanner from "@/components/HeroBanner";
import HeroSlider from "@/components/HeroSlider";
import CategoryRow from "@/components/CategoryRow";
import MinimalBanner from "@/components/MinimalBanner";
import FeaturedProducts from "@/components/FeaturedProducts";
import ServiceStrip from "@/components/ServiceStrip";
import BlogSection from "@/components/BlogSection";
import Reveal from "@/components/anim/Reveal";
import Counter from "@/components/anim/Counter";
import { stats } from "@/lib/data";

export default function HomePage() {
  return (
    <main className="pb-6">
      {/* ── هیرو ── */}
      <HeroBanner />

      {/* ── بخش «مجموعه‌ی ویژه» — درست زیر هیرو ── */}
      <HeroSlider />

      {/* ── دسته‌بندی‌ها ── */}
      <section className="mt-10 md:mt-14">
        <CategoryRow />
      </section>

      {/* ── بنر مبلمان مینیمال ── */}
      <section className="mt-8 md:mt-12 mx-auto max-w-7xl px-4 md:px-8">
        <MinimalBanner />
      </section>

      {/* ── منتخب‌های وسنا ── */}
      <FeaturedProducts />

      {/* ── آمار ── */}
      <section className="mt-14 md:mt-20 mx-auto max-w-7xl px-4 md:px-8">
        <Reveal className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {stats.map((s) => (
            <div
              key={s.id}
              className="chip-soft rounded-[2rem] px-6 py-6 text-center transition-all duration-500 hover:-translate-y-1 hover:shadow-soft"
            >
              <p className="text-2xl md:text-3xl font-extrabold text-burgundy">
                <Counter value={s.value} suffix={s.suffix} />
              </p>
              <p className="mt-1.5 text-xs md:text-sm font-semibold text-muted">{s.label}</p>
            </div>
          ))}
        </Reveal>
      </section>

      {/* ── خدمات ── */}
      <section className="mt-14 md:mt-20 mx-auto max-w-7xl px-4 md:px-8">
        <ServiceStrip />
      </section>

      {/* ── مجله ── */}
      <section className="mt-14 md:mt-20 mx-auto max-w-7xl px-4 md:px-8">
        <BlogSection limit={3} />
      </section>
    </main>
  );
}
