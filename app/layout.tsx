import type { Metadata } from "next";
import "./globals.css";
import { StoreProvider } from "@/components/StoreContext";
import Header from "@/components/Header";
import BottomNav from "@/components/BottomNav";
import Footer from "@/components/Footer";
import ProductModal from "@/components/ProductModal";
import ScrollProgress from "@/components/anim/ScrollProgress";

export const metadata: Metadata = {
  title: "وسنا | فروشگاه مبلمان و دکوراسیون",
  description:
    "وسنا — فروشگاه آنلاین مبلمان مدرن و کلاسیک؛ مبل راحتی، مبل ال، مبل تک‌نفره، پاف و میز جلو مبلی با ارسال سریع و ضمانت بازگشت.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className="antialiased">
        <StoreProvider>
          <ScrollProgress />
          <Header />
          {children}
          <Footer />
          <BottomNav />
          {/* پنجره‌ی جزئیات محصول — روی همه‌ی صفحات */}
          <ProductModal />
        </StoreProvider>
      </body>
    </html>
  );
}
