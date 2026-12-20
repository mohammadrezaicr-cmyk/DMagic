# DevMagic Site

یک وب‌سایت پورتفولیو و خدمات طراحی سایت، فارسی و **RTL** با React، Vite، Tailwind CSS، GSAP، ScrollTrigger و Lenis. این بسته برای انتشار مستقل روی GitHub آماده شده است.

## امکانات

- هیرو با Timeline ورودی، Split Words، Clip تصویر، Badge و Parallax
- ناوبار شناور، تغییر تم و accent، منوی موبایل و Hide/Show هنگام اسکرول
- کارت‌های خدمات با Mouse-follow Glow و ورود Stagger
- شمارنده آمار، Statement پین‌شونده، About Scrub و فرآیند افقی
- Sticky Works، پیش‌نمایش زنده، Skills Bars و Pricing Flip
- Testimonials Marquee، FAQ Accordion، Blog Reveal، فرم تماس و Footer animated
- Cursor سفارشی، Scroll Progress، Preloader و Lenis smooth scroll
- طراحی واکنش‌گرا و پشتیبانی از `prefers-reduced-motion` در بخش‌های اصلی

## اجرا

به Node.js **20.19 یا جدیدتر** نیاز داری.

```bash
npm ci
npm run dev
```

سپس آدرسی که Vite نمایش می‌دهد را باز کن.

## بررسی TypeScript و build

```bash
npm run typecheck
npm run build
npm run preview
```

خروجی تولیدی در `dist/` است. `base: "./"` و مسیرهای relative برای Assets تنظیم شده‌اند تا build روی root یا زیرمسیر repository، از جمله GitHub Pages، قابل میزبانی باشد.

## ساختار

```text
index.html               سند HTML و متادیتا
src/App.tsx              ترتیب بخش‌ها و Lenis/ScrollTrigger
src/components/          کامپوننت‌های صفحه
src/index.css            توکن‌ها، Tailwind و استایل‌های اختصاصی
public/images/           تصاویر لوکال
public/fonts/            فونت‌های WOFF2 و لایسنس OFL
public/favicon.svg       آیکن سایت
vite.config.ts           React، Tailwind، single-file و base نسبتـی
```

## انیمیشن‌ها

بیشتر حرکت‌ها با GSAP و ScrollTrigger ساخته شده‌اند. منطق smooth scroll با Lenis به `ScrollTrigger.update` متصل است. برای افکت Mouse-follow کارت خدمات از `requestAnimationFrame` و متغیرهای CSS استفاده شده است. کدهای مستقل و قابل کپی همین انیمیشن‌ها در پروژه همراه `motion-lab/` قرار دارد.

## محتوا و فرم

نام‌ها، پروژه‌ها، نظرات، تعرفه‌ها و اطلاعات تماس **محتوای نمایشی** هستند؛ قبل از استفاده واقعی جایگزین کن. فرم تماس فقط درخواست نمایشی را در `localStorage` مرورگر ذخیره می‌کند و backend یا ارسال ایمیل ندارد.

## Assets و حریم خصوصی

فونت‌ها، تصاویر Pexels و آواتارهای Pravatar داخل ریپو لوکال شده‌اند؛ صفحه هنگام اجرا به Google Fonts، Pexels یا Pravatar درخواست نمی‌دهد. منبع و لایسنس آن‌ها در `THIRD_PARTY_NOTICES.md` مستند شده است.

## انتشار روی GitHub

یک مخزن Public و خالی بساز و داخل همین پوشه اجرا کن:

```bash
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/USERNAME/REPOSITORY.git
git push -u origin main
```

`USERNAME` و `REPOSITORY` را جایگزین کن. برای GitHub Pages، پس از build پوشه `dist/` را deploy کن؛ مسیرها برای زیرمسیر repository تنظیم شده‌اند.

## لایسنس

کد اصلی تحت MIT در `LICENSE` است. کتابخانه‌ها، GSAP، فونت‌ها و تصاویر لایسنس خودشان را دارند؛ آن‌ها تحت MIT نیستند. قبل از انتشار، نام دارنده Copyright و حقوق تصاویر پروژه را بررسی کن.
