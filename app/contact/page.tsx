import PageHeader from "@/components/PageHeader";
import ContactInfo from "./ContactInfo";
import ContactForm from "./ContactForm";

export const metadata = {
  title: "تماس با ما | وسنا",
  description: "راه‌های ارتباط با فروشگاه مبلمان وسنا — تلفن، ایمیل، نشانی و فرم مشاوره",
};

export default function ContactPage() {
  return (
    <main>
      <PageHeader
        title="تماس با ما"
        desc="خوشحال می‌شویم صدایتان را بشنویم"
        crumbs={[{ label: "تماس با ما" }]}
      />
      <div className="mx-auto max-w-7xl px-4 md:px-8 grid gap-8 lg:grid-cols-[1fr_1.15fr] items-start">
        <ContactInfo />
        <ContactForm />
      </div>
    </main>
  );
}
