# HemoCount • CLSI H20-A2 v2.1 (Offline-First PWA)

Designed by **Hooman Ramezany** • **Oligosoft**

## تغییرات نسخه ۲.۱
- **دکمه کم کردن (`−`) روی هر کارت سلول:** برای اصلاح سریع هر شمارش اشتباه علاوه بر Undo و `-1 Last`.
- **تغییر چیدمان (Grid / Grouped):** امکان انتخاب بین حالت شبکه‌ای قبلی و حالت طبقاتی/آکاردئونی (`White Cells`, `Abnormal / Immature Cells`, `Red Cells (NRBC)`).
- **کنترل ویبره (Vibrate ON/OFF):** برای گوشی‌ها و تبلت‌ها.
- **منوی کاملاً فارسی:** وقتی زبان روی حالت فارسی/دوزبانه است، کل منو، تب‌ها، دکمه‌ها و برچسب‌ها فارسی می‌شوند اما اصطلاحات علمی انگلیسی سلول‌ها حفظ می‌شوند.
- **فوتر تمیز و قابل تنظیم:** حذف آیدی مستقیم، فقط لینک‌های `Support / Admin`، `Send Feedback` (قابل تغییر از بالای `app.js` در `APP_CONFIG`) و لینک کانال تلگرام **oligosoft** همراه لوگوی تلگرام.
- **آمادگی کامل برای Supabase (Offline-First):** فایل `supabase_schema.sql` شامل جدول و سیاست‌های **RLS** اضافه شده است. برای حفظ حریم خصوصی آزمایشگاه، نام بیمار روی سرور ارسال نمی‌شود.

## راهنمای افزودن لوگوی اختصاصی
1. لوگوی خود را با فرمت `PNG` (مربعی `512x512`) یا `SVG` در پوشه `assets/logo.png` قرار دهید.
2. در `index.html` داخل `<span class="brand-logo">...</span>` تگ `<svg>` فعلی را با `<img src="./assets/logo.png" alt="Oligosoft" style="width:100%;height:100%;object-fit:contain;border-radius:6px;" />` جایگزین کنید.
3. در `manifest.json` بخش `"icons"` مسیر `./assets/logo.png` را اضافه کنید تا هنگام نصب روی گوشی/دسکتاپ، آیکون اختصاصی شما نمایش داده شود.
4. در `sw.js` مسیر `"./assets/logo.png"` را به لیست `ASSETS` اضافه کنید تا آفلاین هم لود شود.
