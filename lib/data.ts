/* ─────────────────────────────────────────────
   داده‌های فروشگاه مبلمان «وسنا»
   Vesna Home Furniture — نسخه ۳
────────────────────────────────────────────── */

import { withBase } from "@/lib/utils";

export type Category = {
  id: string;
  name: string;
  image: string;
  count: number;
};

export type ProductColor = { name: string; hex: string };

export type Product = {
  id: string;
  name: string;
  category: string;
  price: number;
  image: string;
  tag?: string;
  rating: number;
  desc: string;                       /* توضیح کوتاه محصول */
  material: string;                   /* جنس */
  dims: string;                       /* ابعاد */
  colors: ProductColor[];             /* رنگ‌های موجود */
};

export type Collection = {
  id: string;
  name: string;
  desc: string;
  image: string;
  items: number;
};

export type Article = {
  id: string;
  title: string;
  image: string;
  minutes: number;
  excerpt: string;
  category: string;
  slug?: string;                      /* نشانی اینترنتی مقاله */
  metaDesc?: string;                  /* توضیح متا برای سئو */
  keywords?: string[];                /* کلمات کلیدی هدف */
  published?: boolean;                /* وضعیت انتشار */
  date?: string;                      /* تاریخ انتشار */
};

/* ── دسته‌بندی‌ها (گرید ۸ ستونی در لپ‌تاپ) ── */
export const categories: Category[] = [
  { id: "table",   name: "میز و جلو مبلی",  image: withBase("/images/cat-table.jpg"),   count: 24 },
  { id: "pouf",    name: "پاف و پین‌یک",     image: withBase("/images/cat-pouf.jpg"),    count: 18 },
  { id: "bed",     name: "مبل تخت‌خواب‌شو",  image: withBase("/images/cat-bed.jpg"),     count: 15 },
  { id: "single",  name: "مبل تک‌نفره",      image: withBase("/images/cat-single.jpg"),  count: 32 },
  { id: "l",       name: "مبل ال",           image: withBase("/images/p-l-white.jpg"),   count: 27 },
  { id: "comfort", name: "مبل راحتی",        image: withBase("/images/cat-comfort.jpg"), count: 41 },
  { id: "leather", name: "مبل چرم",         image: withBase("/images/cat-leather.jpg"), count: 12 },
  { id: "set",     name: "ست نشیمن",        image: withBase("/images/cat-set.jpg"),     count: 9 },
];

export const categoryName = (id: string) =>
  categories.find((c) => c.id === id)?.name ?? id;

/* ── محصولات ── */
export const products: Product[] = [
  {
    id: "p1", name: "مبل سه‌نفره نُقل", category: "comfort", price: 48_800_000,
    image: withBase("/images/p-orange.webp"), tag: "پرفروش", rating: 4.8,
    desc: "مبل سه‌نفره‌ی «نُقل» با رنگ زرشکی گرم و فرم‌های لبه‌گرد، قلب نشیمن شما را دنج می‌کند. فوم سرد فشرده و پارچه‌ی مخمل درجه‌یک، نشستنی نرم و ماندگار می‌سازد.",
    material: "چوب راش + پارچه مخمل",
    dims: "۲۱۰ × ۸۵ × ۸۰ سانتی‌متر",
    colors: [
      { name: "نُقل", hex: "#5e1f2e" },
      { name: "کرم", hex: "#d8c9a8" },
      { name: "زیتونی", hex: "#47522e" },
    ],
  },
  {
    id: "p2", name: "مبل ال رویکا", category: "l", price: 79_900_000,
    image: withBase("/images/p-l-white.jpg"), tag: "جدید", rating: 4.9,
    desc: "مبل الِ «رویکا» با رنگ روشن صدفی و پشتی‌های نرم، بیشترین فضای نشستن را در کمترین جا می‌دهد. ساختار چوبی مقاوم و پایه‌های چوبی لاکی‌شده، زیبایی‌اش را سال‌ها حفظ می‌کند.",
    material: "چوب مضرس + پارچه بوکله",
    dims: "۳۲۰ × ۱۶۰ × ۸۲ سانتی‌متر",
    colors: [
      { name: "سفید صدفی", hex: "#efeae0" },
      { name: "طوسی روشن", hex: "#b9b4ab" },
    ],
  },
  {
    id: "p3", name: "مبل تک‌نفره آوا", category: "single", price: 32_500_000,
    image: withBase("/images/p-green.jpg"), rating: 4.7,
    desc: "صندلی راحتی «آوا» با رنگ سبز زیتونی، انتخابی همیشه‌سبز برای گوشه‌ی کتاب‌خوانی شما. پشتی بلند و دسته‌های پهن، بدن را کامل در بر می‌گیرد.",
    material: "چوب راش + پارچه مخمل ضدلک",
    dims: "۹۵ × ۸۵ × ۹۰ سانتی‌متر",
    colors: [
      { name: "زیتونی", hex: "#47522e" },
      { name: "نُقل", hex: "#5e1f2e" },
      { name: "خاکستری", hex: "#9a9a94" },
    ],
  },
  {
    id: "p4", name: "مبل راحتی اونا", category: "comfort", price: 48_900_000,
    image: withBase("/images/p-cream.jpg"), tag: "پرفروش", rating: 4.8,
    desc: "مبل راحتی «اونا» با رنگ کرم گرم و فرم‌های نرمِ لبه‌گرد، حس یک کافه‌ی دنج را به خانه می‌آورد. کوسن‌های اضافه و پارچه‌ی قابل شست‌وشو، نگه‌داری‌اش را ساده می‌کند.",
    material: "چوب کاج + پارچه کتان",
    dims: "۱۹۰ × ۸۸ × ۷۸ سانتی‌متر",
    colors: [
      { name: "کرم", hex: "#d8c9a8" },
      { name: "دودی", hex: "#6f6b64" },
    ],
  },
  {
    id: "p5", name: "مبل تخت‌خواب‌شو لم", category: "bed", price: 56_400_000,
    image: withBase("/images/p-bed.jpg"), rating: 4.6,
    desc: "مبل تخت‌خواب‌شوی «لم» با یک حرکت ساده به تخت خواب دو‌نفره تبدیل می‌شود؛ راه‌حل هوشمندانه‌ی اتاق‌های کوچک و مهمان‌های ناگهانی.",
    material: "فلز رنگ‌کوره‌ای + پارچه جیر",
    dims: "۲۲۰ × ۹۰ × ۸۰ سانتی‌متر",
    colors: [
      { name: "طوسی", hex: "#9a9a94" },
      { name: "سرمه‌ای", hex: "#2e3a52" },
    ],
  },
  {
    id: "p6", name: "مبل ال پارچین", category: "l", price: 67_500_000,
    image: withBase("/images/p-l-gray.jpg"), tag: "جدید", rating: 4.7,
    desc: "مبل الِ «پارچین» با رنگ طوسی مدرن و خطوط مینیمال، برای خانه‌های امروزی طراحی شده است. نشیمن عمیق و پشتی بلند، آسایشی تمام‌روز می‌سازد.",
    material: "چوب مضرس + پارچه مخمل",
    dims: "۳۰۰ × ۱۷۰ × ۸۳ سانتی‌متر",
    colors: [
      { name: "خاکستری", hex: "#9a9a94" },
      { name: "دودی تیره", hex: "#4a4741" },
    ],
  },
  {
    id: "p7", name: "پاف و پین‌یک ترمه", category: "pouf", price: 9_800_000,
    image: withBase("/images/p-pouf.jpg"), rating: 4.9,
    desc: "پاف «ترمه» با نقش‌های سنتی و دوخت دست، یک اکسسوری گرم برای هر گوشه‌ی خانه است؛ سبک، قابل حمل و همیشه آماده‌ی نشستن مهمان‌ها.",
    material: "پارچه ترمه + فوم سرد",
    dims: "۵۵ × ۵۵ × ۴۰ سانتی‌متر",
    colors: [
      { name: "زرشکی", hex: "#5e1f2e" },
      { name: "کرم", hex: "#d8c9a8" },
    ],
  },
  {
    id: "p8", name: "میز جلو مبلی گِرد", category: "table", price: 14_200_000,
    image: withBase("/images/p-table.jpg"), rating: 4.8,
    desc: "میز جلو مبلیِ گرد «گِرد» با صفحه‌ی چوب گردو و پایه‌ی فلزی مشکی، ظاهری مینیمال و کاربردی دارد و با هر سبک مبلی هم‌نشین می‌شود.",
    material: "چوب گردو + فلز پودری",
    dims: "قطر ۸۰ × ارتفاع ۴۵ سانتی‌متر",
    colors: [
      { name: "عسلی", hex: "#8a5a2b" },
      { name: "مشکی", hex: "#2c251b" },
    ],
  },
  {
    id: "p9", name: "مبل چرم عسلی روما", category: "leather", price: 82_400_000,
    image: withBase("/images/cat-leather.jpg"), tag: "جدید", rating: 4.8,
    desc: "مبل چرم «روما» با چرم طبیعی گاوی در رنگ عسلی، با گذر زمان زیباتر می‌شود؛ انتخابی کلاسیک برای دفتر کار و نشیمن‌های رسمی.",
    material: "چرم طبیعی + چوب بلوط",
    dims: "۲۳۰ × ۹۰ × ۸۵ سانتی‌متر",
    colors: [
      { name: "عسلی", hex: "#8a5a2b" },
      { name: "قهوه‌ای تیره", hex: "#4e3319" },
    ],
  },
  {
    id: "p10", name: "ست نشیمن کلاسیک ریما", category: "set", price: 118_000_000,
    image: withBase("/images/cat-set.jpg"), tag: "پرفروش", rating: 4.9,
    desc: "ست نشیمن کلاسیک «ریما» با قاب‌های منبت‌کاری‌شده و پارچه‌ی مخمل لوکس، شکوهِ سفره‌های قدیمی را با آسایش امروز به خانه می‌آورد.",
    material: "چوب ممرای منبت + مخمل",
    dims: "ست ۷ نفره — سه‌نفره + دو تک‌نفره",
    colors: [
      { name: "کرم طلایی", hex: "#c0a272" },
      { name: "زرشکی", hex: "#5e1f2e" },
    ],
  },
];

export const featuredIds = ["p1", "p2", "p3", "p4"];

/* ── سفارش‌های نمونه برای پنل مدیریت و حساب کاربری ── */
export type Order = {
  id: string;
  customer: string;
  phone: string;
  items: { name: string; qty: number }[];
  total: number;
  status: "در انتظار تایید" | "در حال ارسال" | "تحویل شده";
  date: string;
};

export const sampleOrders: Order[] = [
  {
    id: "VS-1042",
    customer: "سارا محمدی",
    phone: "۰۹۱۲ ۳۴۵ ۶۷۸۹",
    items: [{ name: "مبل سه‌نفره نُقل", qty: 1 }, { name: "میز جلو مبلی گِرد", qty: 1 }],
    total: 63_000_000,
    status: "در حال ارسال",
    date: "۱۴۰۴/۱۰/۱۲",
  },
  {
    id: "VS-1041",
    customer: "امیر رضایی",
    phone: "۰۹۳۵ ۱۱۲ ۸۸۷۶",
    items: [{ name: "مبل ال رویکا", qty: 1 }],
    total: 79_900_000,
    status: "در انتظار تایید",
    date: "۱۴۰۴/۱۰/۰۹",
  },
  {
    id: "VS-1040",
    customer: "نگار کریمی",
    phone: "۰۹۰۱ ۵۵۵ ۳۳۲۱",
    items: [{ name: "پاف و پین‌یک ترمه", qty: 2 }],
    total: 19_600_000,
    status: "تحویل شده",
    date: "۱۴۰۴/۱۰/۰۲",
  },
  {
    id: "VS-1039",
    customer: "حسین احمدی",
    phone: "۰۹۱۹ ۷۴۴ ۲۰۵۸",
    items: [{ name: "ست نشیمن کلاسیک ریما", qty: 1 }],
    total: 118_000_000,
    status: "تحویل شده",
    date: "۱۴۰۴/۰۹/۲۸",
  },
];

/* ── مجموعه‌های ویژه ── */
export const collections: Collection[] = [
  { id: "minimal", name: "مبلمان مینیمال",   desc: "سادگیِ هوشمندانه، زیباییِ ماندگار؛ کم‌حجم اما پرجزئیات.",                image: withBase("/images/minimal.jpg"),     items: 36 },
  { id: "modern",  name: "مجموعه مدرن",      desc: "خطوط جسورانه و پالت زرشکی؛ برای خانه‌هایی با شخصیت.",                     image: withBase("/images/hero-1.jpg"),      items: 28 },
  { id: "classic", name: "مجموعه کلاسیک",    desc: "اصالت طراحی کهنه با آسایش امروز، در یک قاب ماندگار.",                    image: withBase("/images/hero-2.jpg"),      items: 22 },
  { id: "comfort", name: "مجموعه راحتی",     desc: "پارچه‌های نرم و فرم‌های لبه‌گرد؛ نشستنی که نمی‌خواهی بلند شوی.",          image: withBase("/images/col-comfort.webp"), items: 41 },
  { id: "lshape",  name: "ال و زاویه‌دار",    desc: "بیشترین ظرفیت نشستن در کمترین فضای ممکن.",                              image: withBase("/images/p-l-gray.jpg"),    items: 27 },
  { id: "decor",   name: "دکوراتیو و نور",   desc: "قاب‌های گرم و نورپردازی لایه‌ای برای شب‌های دنج.",                        image: withBase("/images/blog-5.jpg"),      items: 19 },
];

/* ── مجله مبلمان و دکوراسیون ── */
export const articles: Article[] = [
  {
    id: "a1", title: "راهنمای انتخاب بهترین جنس پارچه مبلی", image: withBase("/images/blog-1.png"),
    minutes: 6, category: "راهنمای خرید",
    excerpt: "از مخمل تا کنف؛ کدام پارچه برای خانه‌ی شما دوام بیشتری دارد؟",
    slug: "choosing-fabric", keywords: ["پارچه مبلی", "مبل مخمل", "راهنمای خرید مبل"],
    metaDesc: "مقایسه‌ی کامل جنس‌های پارچه مبلی از مخمل و کنف تا چرم؛ راهنمای انتخاب پارچه با توجه به سبک زندگی و بودجه.",
    published: true, date: "۱۴۰۴/۱۰/۰۸",
  },
  {
    id: "a2", title: "ترندهای مبلمان در سال ۲۰۲۵", image: withBase("/images/blog-2.jpg"),
    minutes: 7, category: "ترند",
    excerpt: "فرم‌های لبه‌گرد، پالت کرم و بازگشت نورهای لایه‌ای به نشیمن.",
    slug: "furniture-trends-2025", keywords: ["ترند مبلمان ۲۰۲۵", "دکوراسیون مدرن"],
    metaDesc: "مروری بر ترندهای مبلمان سال ۲۰۲۵؛ از فرم‌های لبه‌گرد تا رنگ‌های خنثی و نورپردازی لایه‌ای.",
    published: true, date: "۱۴۰۴/۱۰/۰۱",
  },
  {
    id: "a3", title: "۱۰ راه برای سبک‌تر کردن فضای نشیمن کوچک", image: withBase("/images/blog-3.jpg"),
    minutes: 5, category: "دکوراسیون",
    excerpt: "با چند تغییر کوچک، نشیمنت بزرگ‌تر و روشن‌تر دیده می‌شود.",
    slug: "small-living-room", keywords: ["چیدمان نشیمن کوچک", "دکوراسیون خانه"],
    metaDesc: "ده راهکار عملی و کم‌هزینه برای بزرگ‌تر و روشن‌تر دیده شدن نشیمن‌های کوچک.",
    published: true, date: "۱۴۰۴/۰۹/۲۲",
  },
  {
    id: "a4", title: "رنگ سال: سبز زیتونی در دکوراسیون", image: withBase("/images/blog-4.jpg"),
    minutes: 4, category: "رنگ و پالت",
    excerpt: "چطور سبز زیتونی را با چوب و کرم هم‌نشین کنیم.",
    slug: "olive-green", keywords: ["سبز زیتونی", "رنگ سال", "پالت رنگی"],
    metaDesc: "هماهنگ‌سازی سبز زیتونی با چوب طبیعی و تن‌های کرم؛ پالت پیشنهادی سال برای فضای نشیمن.",
    published: true, date: "۱۴۰۴/۰۹/۱۵",
  },
  {
    id: "a5", title: "نورپردازی گرم در نشیمن؛ درس‌هایی از هتل", image: withBase("/images/blog-5.jpg"),
    minutes: 5, category: "نورپردازی",
    excerpt: "سه لایه نور که فضا را شب‌ها دنج‌تر می‌کند.",
    slug: "warm-lighting", keywords: ["نورپردازی نشیمن", "چراغ رومیزی"],
    metaDesc: "طراحی نورپردازی سه‌لایه برای نشیمن با الهام از لابی هتل‌های لوکس.",
    published: false, date: "۱۴۰۴/۰۹/۱۰",
  },
  {
    id: "a6", title: "مبلمان کرم؛ انتخابی همیشه‌سبز", image: withBase("/images/blog-6.jpg"),
    minutes: 8, category: "راهنمای خرید",
    excerpt: "چرا مبلمان روشن هرگز از مد نمی‌افتد و چطور نگه‌داری کنیم.",
    slug: "cream-furniture", keywords: ["مبلمان کرم", "نگه‌داری مبل"],
    metaDesc: "مزیت‌های مبلمان کرم، ترفندهای تمیز کردن و ست کردن با رنگ‌های دیگر.",
    published: true, date: "۱۴۰۴/۰۹/۰۵",
  },
];

/* ── خدمات فروشگاه ── */
export const services = [
  { id: "consult", icon: "headset",  title: "مشاوره تخصصی",        desc: "انتخاب مبلمان متناسب با فضای شما" },
  { id: "shipping", icon: "truck",   title: "ارسال سریع و امن",    desc: "به سراسر کشور، با بسته‌بندی ایمن" },
  { id: "quality",  icon: "shield",  title: "تضمین کیفیت",         desc: "و اصالت کالای اصل و ساخت ایران" },
  { id: "return",   icon: "calendar",title: "۷ روز ضمانت بازگشت",  desc: "با خیال راحت خرید کنید" },
] as const;

/* ── آمار ── */
export const stats = [
  { id: "orders", label: "سفارش موفق",       value: 12400, suffix: "+" },
  { id: "happy",  label: "رضایت مشتریان",    value: 98,    suffix: "٪" },
  { id: "design", label: "طرح اختصاصی",      value: 45,    suffix: "+" },
  { id: "years",  label: "سال تجربه",        value: 15,    suffix: "" },
];

/* ── اسلایدهای بنر «مجموعه‌ی ویژه» (زیر هیرو) ── */
export const heroSlides = [
  {
    id: "s1",
    badge: "مجموعه‌ی ویژه",
    titleA: "مبلمان مدرن",
    titleB: "برای خانه‌ی رویایی شما",
    desc: "ترکیبی از طراحی معاصر، راحتی بی‌نظیر و کیفیت ماندگار",
    cta: "مشاهده مجموعه",
    href: "/collections",
    image: withBase("/images/hero-1.jpg"),
  },
  {
    id: "s2",
    badge: "کالکشن کلاسیک",
    titleA: "شکوه کلاسیک",
    titleB: "در نشیمنِ شما",
    desc: "اصالت طراحی کهنه با آسایش امروز، در یک قاب ماندگار",
    cta: "مشاهده کالکشن",
    href: "/collections",
    image: withBase("/images/hero-2.jpg"),
  },
  {
    id: "s3",
    badge: "سبک مینیمال",
    titleA: "آرامشِ روشن",
    titleB: "در سادگیِ گرم",
    desc: "پالت کرم و طبیعی برای فضایی سبک، دقیق و دنج",
    cta: "مشاهده محصولات",
    href: "/products",
    image: withBase("/images/hero-3.png"),
  },
];
