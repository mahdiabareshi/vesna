/* ابزارهای کمکی متن فارسی */

/**
 * افزودن مسیر پایه به آدرس عکس‌ها — برای استقرار روی GitHub Pages
 * (در حالت معمولی رشته‌ی خالی است و هیچ تغییری نمی‌دهد)
 */
export const withBase = (p: string): string =>
  `${process.env.NEXT_PUBLIC_BASE_PATH ?? ""}${p}`;

/** تبدیل عدد به رقم فارسی با جداکننده هزارگان */
export const faNum = (n: number): string =>
  n.toLocaleString("fa-IR", { maximumFractionDigits: 0 });

/** قیمت با «تومان» */
export const faPrice = (n: number): string => `${faNum(n)} تومان`;

/** ثانیه‌ها برای تاخیر اسکریپت‌ها */
export const cx = (...cls: (string | false | null | undefined)[]) =>
  cls.filter(Boolean).join(" ");
