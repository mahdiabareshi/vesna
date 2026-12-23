import PageHeader from "@/components/PageHeader";
import CategoryRow from "@/components/CategoryRow";
import MinimalBanner from "@/components/MinimalBanner";
import ServiceStrip from "@/components/ServiceStrip";
import CollectionsGrid from "./CollectionsGrid";

export const metadata = {
  title: "مجموعه‌های ویژه | وسنا",
  description: "دسته‌بندی‌ها و مجموعه‌های ویژه مبلمان وسنا — مینیمال، مدرن، کلاسیک و راحتی",
};

export default function CollectionsPage() {
  return (
    <main>
      <PageHeader
        title="دسته‌بندی‌ها و مجموعه‌های ویژه"
        desc="محصولات و مجموعه‌ها"
        crumbs={[{ label: "مجموعه‌ها" }]}
      />

      <div className="mx-auto max-w-7xl px-4 md:px-8">
        <CollectionsGrid />
      </div>

      <section className="mt-12">
        <CategoryRow />
      </section>

      <section className="mt-10 md:mt-14 mx-auto max-w-7xl px-4 md:px-8">
        <MinimalBanner />
      </section>

      <section className="mt-14 md:mt-20 mx-auto max-w-7xl px-4 md:px-8">
        <ServiceStrip />
      </section>
    </main>
  );
}
