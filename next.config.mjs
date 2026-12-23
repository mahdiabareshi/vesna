/** @type {import('next').NextConfig} */

/**
 * اگر متغیر NEXT_PUBLIC_BASE_PATH تنظیم شده باشد (بیلد گیت‌هاب پیجز)،
 * خروجی «استاتیک» با مسیر پایه‌ی /vesna ساخته می‌شود؛
 * در حالت عادی (dev یا سرور خودمان) تنظیمات پیش‌فرض اعمال می‌شود.
 */
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig = {
  devIndicators: false,
  ...(basePath
    ? {
        basePath,
        trailingSlash: true,
        output: "export",
        images: { unoptimized: true },
      }
    : {}),
};

export default nextConfig;
