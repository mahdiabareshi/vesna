import { Suspense } from "react";
import PageHeader from "@/components/PageHeader";
import ServiceStrip from "@/components/ServiceStrip";
import BlogSection from "@/components/BlogSection";
import ProductsGrid from "./ProductsGrid";

export const metadata = {
  title: "محصولات | وسنا",
  description: "خرید مبلمان راحتی، مبل ال، مبل تک‌نفره، پاف و میز جلو مبلی از فروشگاه وسنا",
};

export default function ProductsPage() {
  return (
    <main>
      <PageHeader
        title="محصولات فروشگاه"
        desc="مبلمان منتخب و مزایا"
        crumbs={[{ label: "محصولات" }]}
      />
      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <Suspense fallback={null}>
          <ProductsGrid />
        </Suspense>
        <div className="mt-14 md:mt-20">
          <ServiceStrip compact />
        </div>
        <div className="mt-14 md:mt-20">
          <BlogSection limit={3} />
        </div>
      </div>
    </main>
  );
}
