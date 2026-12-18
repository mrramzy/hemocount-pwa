# HemoCount • CLSI H20-A2 (Offline PWA)

اپلیکیشن وب پیش‌رونده (PWA) مستقل و آفلاین برای شمارش دیفرانسیل WBC، محاسبه خودکار Corrected WBC در حضور NRBC، ثبت تمام مورفولوژی‌های استاندارد بخش هماتولوژی (RBC, Inclusions, Hemoparasites, WBC Benign/Hereditary, Platelets) و تولید گزارش استاندارد CLSI.

## ویژگی‌ها
- **کاملاً آفلاین:** مجهز به `Service Worker` و `localStorage`
- **سازگار با همه دستگاه‌ها:** اندروید، iOS، ویندوز و تبلت (واکنش‌گرا)
- **دوزبانه (فارسی/انگلیسی):** بر اساس استاندارد CLSI H20-A2
- **تم تاریک و روشن مینیمال:** مناسب کار طولانی کنار میکروسکوپ
- **امکانات گزارش:** محاسبه Corrected WBC، کپی متن، چاپ/ذخیره PDF و خروجی JSON

## ساختار فایل‌ها
- `index.html` — رابط کاربری و استایل‌ها
- `app.js` — منطق شمارش، دیتاست کامل CLSI و تولید گزارش
- `manifest.json` — تنظیمات نصب روی هوم‌اسکرین/دسکتاپ
- `sw.js` — کش آفلاین

## ۱. تست محلی (روی کامپیوتر)
در ترمینال داخل همین پوشه اجرا کنید:
```bash
python -m http.server 8080
```
سپس در مرورگر آدرس `http://localhost:8080` را باز کنید.

## ۲. آپلود در GitHub
1. یک ریپازیتوری جدید در GitHub بسازید (مثلاً `hemocount-pwa`).
2. یکی از دو روش زیر را انتخاب کنید:
   - **روش وب:** در صفحه ریپازیتوری روی **Add file → Upload files** کلیک کرده و هر ۵ فایل داخل این پوشه را آپلود و Commit کنید.
   - **روش Git:**
     ```bash
     git init
     git add .
     git commit -m "Initial HemoCount CLSI PWA"
     git branch -M main
     git remote add origin https://github.com/USERNAME/hemocount-pwa.git
     git push -u origin main
     ```

## ۳. دیپلوی در Enzonic Deploy
1. وارد `https://deploy.enzonic.com/new` شوید.
2. در تب **Import from GitHub** ریپازیتوری `hemocount-pwa` را انتخاب کنید.
3. تنظیمات بیلد را به شکل زیر بگذارید:
   - **Framework:** Static / Auto-detect
   - **Build Command:** خالی بگذارید
   - **Output Directory:** `.` (ریشه پروژه)
4. روی **Deploy** کلیک کنید. پس از پایان، آدرس HTTPS اختصاصی (`*.enzonic.dev`) در دسترس است.

## ۴. نصب به‌صورت اپلیکیشن آفلاین
- **اندروید (Chrome):** منوی سه‌نقطه → **Install app** یا **Add to Home screen**
- **iOS (Safari):** دکمه Share → **Add to Home Screen**
- **ویندوز (Chrome / Edge):** آیکون Install در نوار آدرس مرورگر
