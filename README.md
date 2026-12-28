# HemoCount 3.0.0-beta.9 • Oligosoft

### Open-source Hematology & Body Fluid Laboratory Assistant

**دستیار تخصصی، رایگان و متن‌باز بخش هماتولوژی و مایعات بدن در آزمایشگاه**

HemoCount را با این هدف توسعه داده‌ام که ابزارهای پرکاربرد بخش هماتولوژی و آنالیز مایعات بدن را در یک محیط یکپارچه، سریع و قابل استفاده در کنار میکروسکوپ در اختیار کارشناسان و متخصصان آزمایشگاه قرار دهم.

ایده اصلی پروژه فقط ساخت یک شمارنده یا ماشین‌حساب نیست؛ می‌خواهم بستری برای ثبت ساختارمند یافته‌ها، کمک به بازبینی نتایج، استانداردسازی گزارش‌دهی و در ادامه آموزش و ارتقای مهارت کاربران ایجاد کنم.

این پروژه **رایگان و متن‌باز (Open Source)** است و مسیر توسعه آن بر اساس نیازهای واقعی آزمایشگاه، بازخورد کاربران و منابع علمی معتبر پیش می‌رود.

> **وضعیت فعلی: Beta.** این نرم‌افزار برای استقرار مستقل در فرآیند بالینی اعتبارسنجی نشده است. پیش از استفاده عملی، خروجی‌ها و روش‌ها باید با SOP و الزامات اعتبارسنجی آزمایشگاه تطبیق داده شوند.

**طراح و توسعه‌دهنده: Hooman Ramezany • Oligosoft**

---

## دسترسی سریع

- **اجرای برنامه:** https://hemo.oligosoft.ir/
- **راهنمای استفاده (فارسی):** [USER_GUIDE.md](USER_GUIDE.md)
- **سورس کد:** https://github.com/mrramzy/hemocount-pwa
- **گزارش نسخه Beta 4:** [RELEASE_V3_BETA.md](RELEASE_V3_BETA.md)

---

## امکانات برنامه

### ۱. شمارش سلولی | Cell Counting

ابزارهای شمارش دستی در یک فضای کاری واحد:

- شمارش افتراقی WBC (WBC Differential).
- شمارش و برآورد پلاکت در اسمیر (Platelet Smear).
- شمارش در محفظه نئوبار (Improved Neubauer) برای RBC، WBC و PLT.
- شمارش رتیکولوسیت به روش مستقیم یا میدان‌به‌میدان (Field-by-field).
- شمارش افتراقی مغز استخوان (Bone Marrow Differential).
- شمارش افتراقی مایعات بدن (Body Fluid Differential).
- شمارنده سفارشی (Custom Tally) با امکان تعریف گروه‌ها.
- هدف شمارش قابل تنظیم، Undo/Redo، تنظیم اندازه و چیدمان سلول‌ها.
- شمارش صوتی و لرزشی با تنظیم تناوب اعلام شمارش.
- نمودار و نمای خلاصه افتراق WBC.

### ۲. مورفولوژی سلولی | Cell Morphology

برای ثبت منظم یافته‌های میکروسکوپی:

- طبقه‌بندی یافته‌های RBC، WBC و PLT.
- جست‌وجوی سریع یافته‌ها و دسته‌بندی‌های بازشونده.
- ثبت شدت/فراوانی با گزینه‌های موجود در برنامه (از جمله 1+ تا 4+ و Present، متناسب با پارامتر).
- برآورد وضعیت پلاکت در اسمیر.
- دسترسی به اطلس مرجع مورفولوژی (Atlas) و منابع تصویری دارای انتساب.

انتخاب درجه مورفولوژی باید بر اساس معیارهای معتبر و SOP آزمایشگاه انجام شود. انتخاب یک درجه در برنامه به‌تنهایی به معنی تعیین خودکار فراوانی یا تشخیص نیست.

### ۳. محاسبات تخصصی | Laboratory Calculations

محاسبات و کاربرگ‌های پرکاربرد، از جمله:

- اصلاح WBC در حضور NRBC.
- شمارش مطلق نوتروفیل و سایر جمعیت‌های سلولی.
- Reticulocyte Count، Corrected Reticulocyte و RPI.
- شاخص‌های افتراقی میکروسیتوز مانند Mentzer، RDWI و Shine & Lal.
- شاخص‌های RBC شامل MCV، MCH و MCHC.
- محاسبات مرتبط با پلاکت و IPF.
- نسبت میلوئید به اریتروئید (M:E).
- محاسبات نئوبار.
- کاربرگ بیوشیمی و افتراق سلولی CSF.
- روش‌ها و برآوردهای تاریخی ESR شامل Fabry، Miller و تبدیل EDTA رقیق‌نشده، همراه با محدودیت‌های هر روش.

هر فرمول باید در محدوده کاربرد خودش استفاده شود. به‌ویژه برآوردهای تاریخی ESR جایگزین نتیجه اندازه‌گیری‌شده با روش معتبر آزمایشگاه نیستند.

### ۴. بازبینی هوشمند | Smart Review

موتور بازبینی برای کنار هم قرار دادن بخشی از اطلاعات CBC، افتراق سلولی و یافته‌های مورفولوژیک طراحی شده است.

- بررسی الگوهای منتخب CBC و شاخص‌های افتراقی.
- ارائه کامنت و هشدار مبتنی بر یافته‌های واردشده.
- نمایش شواهد و محدودیت‌های هر پیشنهاد.
- شناسایی برخی موارد نیازمند بازبینی بیشتر، از جمله ناسازگاری داده‌ها یا بعضی فلگ‌های دستگاه.
- امکان تأیید/بازبینی هشدارها پیش از ساخت پیش‌نویس.

Smart Review یک ابزار کمکی و آزمایشی است؛ خروجی آن تشخیص قطعی نیست و باید توسط کارشناس بررسی شود. پیشنهادهای این بخش را بدون بررسی شواهد، اسمیر، مشخصات نمونه و SOP تأیید نکنید.

### ۵. گزارش و سوابق | Report & History

- پیش‌نمایش گزارش بر اساس داده‌های ثبت‌شده.
- ثبت شناسه نمونه و اطلاعات اپراتور.
- ذخیره گزارش در پروفایل.
- کپی گزارش، چاپ یا ذخیره PDF و خروجی JSON.
- جست‌وجو در سوابق ذخیره‌شده.
- مدیریت پروفایل‌ها و پشتیبان‌گیری/بازیابی اطلاعات.

اطلاعات شناسایی بیمار و فایل‌های پشتیبان باید محرمانه نگهداری شوند. پیش از جابه‌جایی مرورگر یا دستگاه، از اطلاعات محلی نسخه پشتیبان امن تهیه کنید.

---

## شروع سریع

1. برنامه را از [hemo.oligosoft.ir](https://hemo.oligosoft.ir/) باز کنید.
2. در صورت تمایل به حالت مهمان ادامه دهید یا وارد حساب کاربری شوید.
3. زبان فارسی یا انگلیسی و تنظیمات ظاهری را انتخاب کنید.
4. از نوار اصلی وارد Counter، Morphology، Calculators، Smart Review، Report یا History & Profile شوید.
5. پیش از استفاده از خروجی در گزارش آزمایشگاهی، داده‌ها و محاسبات را بازبینی کنید.

راهنمای گام‌به‌گام هر بخش در [USER_GUIDE.md](USER_GUIDE.md) قرار دارد.

---

## نصب روی موبایل و استفاده آفلاین

HemoCount یک وب‌اپلیکیشن پیش‌رونده (PWA) است و می‌توان آن را به صفحه اصلی موبایل اضافه کرد.

- **iPhone / iPad:** برنامه را در Safari باز کنید، Share و سپس Add to Home Screen را انتخاب کنید. در صورت نمایش گزینه Open as Web App، آن را فعال کنید.
- **Android:** از گزینه Install app یا Add to Home screen در مرورگر استفاده کنید.

برای استفاده آفلاین، نصب اولیه و ذخیره موفق پوسته برنامه (Offline Shell) لازم است. برخی داده‌های مرورگر و نسخه نصب‌شده ممکن است از هم جدا باشند؛ پیش از تغییر محیط، از اطلاعات خود خروجی پشتیبان بگیرید.

### بازیابی هنگام مشکل در شروع برنامه

اگر برنامه در صفحه بارگذاری متوقف شد، در همان مرورگر و همان محیط نصب، این نشانی را به‌صورت آنلاین باز کنید:

https://hemo.oligosoft.ir/?hemo_recovery=1

**پیش از تهیه پشتیبان، داده‌های سایت را پاک نکنید و برنامه نصب‌شده را حذف نکنید.**

---

## حریم خصوصی و امنیت داده

- نام بیمار، شناسه نمونه، مورفولوژی و WBC خام طبق طراحی فعلی روی دستگاه باقی می‌مانند.
- همگام‌سازی ابری فقط پس از انتخاب و رضایت کاربر و برای داده‌های غیرشناسایی‌کننده شمارش در نظر گرفته شده است.
- فایل‌های Backup ممکن است حاوی اطلاعات شناسایی‌کننده باشند؛ آن‌ها را در محل امن نگهداری کنید.
- هیچ‌گاه اطلاعات بیمار، کلیدهای محرمانه یا توکن‌ها را در مخزن عمومی GitHub قرار ندهید.
- برای استفاده در محیط واقعی، سیاست محرمانگی و نگهداری داده آزمایشگاه باید رعایت شود.

---

## مشارکت در توسعه

HemoCount پروژه‌ای در حال توسعه است و برای بهتر شدن آن به تجربه کاربران واقعی نیاز دارم.

اگر در بخش هماتولوژی، مورفولوژی یا آنالیز مایعات بدن فعالیت می‌کنید، بازخورد شما می‌تواند مسیر توسعه قابلیت‌های بعدی را مشخص کند. به‌خصوص پیشنهادهایی که یک مشکل واقعی در گردش کار آزمایشگاه را حل می‌کنند، برای من ارزشمندند.

برای گزارش خطا یا پیشنهاد قابلیت جدید، در مخزن GitHub یک Issue ثبت کنید و تا حد امکان مراحل بازتولید مشکل، نوع دستگاه و مرورگر و تصویر بدون اطلاعات بیمار را اضافه کنید.

**لطفاً هیچ‌وقت اطلاعات قابل شناسایی بیمار یا داده محرمانه آزمایشگاه را در Issue عمومی ارسال نکنید.**

---

# Technical Documentation & Development

این قسمت برای توسعه‌دهندگان و افرادی است که می‌خواهند برنامه را به‌صورت محلی اجرا، بررسی یا منتشر کنند.

## وضعیت نسخه

- نسخه فعلی مخزن: **3.0.0-beta.5**
- نسخه نگهداری‌شده: پوشه `v3/`
- شاخه اصلی: `main`
- نقطه ورود انتشار: ریشه مخزن
- نسخه‌های آرشیوی قبلی برای حفظ قابلیت بازگشت نگهداری می‌شوند.

جزئیات تغییرات و محدودیت‌های QA در [RELEASE_V3_BETA.md](RELEASE_V3_BETA.md) ثبت شده است.

## Adaptive Interface

Mobile/tablet UX: sticky compact header, fixed bottom navigation, fixed counter monitor, sticky morphology action bar, recessed side-only Mini Dock, circular Floating Assistant and compact header-aligned hamburger. Theme/Language pins use compact icons. Zoom lock can be toggled in Login and settings. Desktop layout remains independent.

Background presets: Hematology Bokeh, Blood Film, Clinical Glass, Oligosoft Signature, and Plain / Performance. Background intensity is adjustable; light/dark mode is independent. Preferences are stored locally and do not reset count/profile/history data.

## Local QA

Run:

```bash
node build-shell.cjs
node build-shell.cjs --check
```

Pure Node suites:

```bash
node --test counter-core.test.js count-voice.test.js qa-esr.test.js qa-swipe.test.js
```

Browser suites include:

- `qa-adaptive-ui.cjs`
- `qa-locale-dock.cjs`
- `qa-mobile-shell.cjs`
- `qa-startup.cjs`
- `qa-counter.cjs`
- `qa-ux.cjs`
- `qa-count-voice.cjs`
- `qa-update.cjs`
- `qa-standalone-update.cjs`
- `qa-dock-header-fix.cjs`
- `qa-beta5-mobile-ux.cjs`

Install `playwright-core`; set `HEMO_QA_BROWSER` to a supported Chromium executable. The latest release notes record the browser emulation results and the outstanding WebKit/physical-device limitations.

## Publication

The maintained version archive is `v3/`; repository root is the deployment entry point.

Run:

```powershell
./publish.ps1 -Version v3
```

Only after release review.

The publication process clones the current GitHub `main`, copies the selected snapshot into the root and archive, generates a unique shell build ID, validates the offline shell, and pushes the release commit to `main`.

Enzonic production follows the configured main-branch deployment. Review the deployment build and public URL before declaring release complete.

## Security

Never commit patient data, secret keys or tokens. Local backups are plaintext; keep them private. Use the clinical application only according to local SOP after validation.

---

**Designed and developed by Hooman Ramezany • Oligosoft**

*Built for laboratory professionals, developed with the laboratory community.*


## Beta 6 — Original mobile navigation dock
The existing HemoCount tab bar and its six original destinations are retained. On mobile only, the same tab bar is presented as a compact rounded glass dock, fixed at the top below the app header or at the bottom above the safe area. Users choose the position in Settings -> Interface preferences -> Main navigation position. The choice persists locally across reloads and updates. Desktop navigation and all clinical workflows remain unchanged.


## Beta 7 — Compact navigation and restored ODS header
- Restored original tab icon presentation: desktop no longer receives oversized inline SVGs; mobile reuses the original CSS-masked icon artwork.
- Compact mobile dock: 60px high (58px on narrow screens), tighter gaps and smaller labels/icons.
- Restored the original frosted header surface and subtle border. ODS scroll-linked glass detachment, dynamic corners and recoil remain active.
- Hamburger mode now uses the actual settings button as the first 40×40 header shortcut, aligned with theme and language. The drawer opens below the header.
- Preserved Top/Bottom position preference, Mini Dock, Floating Assistant, safe-area behavior and all clinical workflows.
- QA: Pixel 7/iPhone 13 Chromium emulation, desktop 1366/1920, all 9 browser suites and 4 Node regression suites passed; 46 JS/CJS syntax checks passed. Safari/WebKit and physical devices remain pending.
- Detailed record: MOBILE_NAV_BETA7.md.


## GitHub root shell deployment
- PR #16 merged: 03687204720872523a99d8fa26d40c7bd880d3d8.
- Root app.js, beta5-mobile-ux.js, beta5-mobile-ux.css and index.source.html synchronized with the tested v3 source.
- Root index.html, sw.js and release.json updated to build 3.0.0-beta.7-compact20261223. The embedded app SHA-256 in the Content-Security-Policy matches the Service Worker APP_HASH; the unchanged boot hash was independently checked against the prior CSP.
- The versioned v3 shell is synchronized at 3.0.0-beta.7-local.
- GitHub main is verified. Enzonic domain propagation and physical Safari/iOS acceptance still require a final browser/device check; the external domain could not be fetched from this session.


## Beta 8 — Settings, Navigation, Footer & Morphology Atlas (2026-12-23)
- Retained the original six-tab navigation and ODS header identity; added persistent optional tab labels and scroll-linked compact density.
- Hamburger Settings is first in the same 36px shortcut row in mobile and desktop menu modes; Theme and Language follow.
- Settings reorganized into Account, Quick Controls, Appearance, Navigation, Accessibility, Resources & References, and Support & About.
- Feedback, Support/Admin, Telegram and GitHub moved out of the footer; footer now shows only Oligosoft and date. Compact version label ver 3.0 beta.8 is beside HemoCount.
- Calculator general references centralized in Settings; method-specific clinical citations remain at point of use and are also indexed centrally when available.
- Counter and Morphology Atlas share one book icon and one atlas dialog/API. Lymphoid sub-count and nested morphology cards have separate rounded inner surfaces and balanced insets.
- See MOBILE_NAV_BETA8.md for detailed implementation and QA results.

## License & Copyright | مجوز و مالکیت فکری

Copyright © 2026 Hooman Ramezany • Oligosoft.

Original project software is licensed under [GNU AGPL v3.0 only](LICENSE). See [NOTICE](NOTICE) for attribution, branding and third-party materials. Commercial use is permitted subject to the license, including corresponding-source obligations for covered modified network services.

کد اختصاصی پروژه تحت مجوز AGPL-3.0-only منتشر می‌شود. استفاده تجاری با رعایت شرایط مجوز مجاز است؛ حقوق نام و لوگو و منابع ثالث محفوظ است.
