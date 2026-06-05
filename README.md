# 🏍 جراج مفتاح | Mofta7 Garage

سوق إلكتروني احترافي لكل أنواع الموتوسيكلات المنتشرة في مصر (صيني، ياباني، هندي، إيطالي، تايواني) — بالمواصفات الكاملة والأسعار والألوان، مع نظام تسجيل دخول وشراء أونلاين.

A professional marketplace for every motorcycle in the Egyptian market, with full specs, prices, authentication and online ordering.

---

## ✨ المميزات | Features

- **ثنائي اللغة** (عربي RTL + إنجليزي LTR) مع زر تبديل فوري — اللغة محفوظة في `localStorage`.
- **كتالوج كامل** لـ 22 موتوسيكل من 11 ماركة (بجاج، بينيلي، هوندا، ياماها، كيوي، SYM، دايون، هوجن، فيسبا، UM، ليفان، حلاوة...).
- **مواصفات تفصيلية** لكل موديل: سعة المحرك، عدد الأسطوانات، عدد الصبابات، نظام التبريد، القوة، العزم، ناقل الحركة، سعة تانك البنزين، **سعة الزيت**، الفرامل، أقصى سرعة، الوزن، واستهلاك الوقود.
- **بحث وفلترة** حسب الماركة، بلد المنشأ، الفئة، السعر — مع ترتيب (الأحدث / السعر / التقييم).
- **تسجيل دخول وحساب جديد** عبر **NextAuth.js** (Credentials provider) مع تشفير كلمات السر بـ **bcrypt**.
- **شراء مباشر للموتوسيكلات** (يتطلب تسجيل دخول) — اختيار اللون وبيانات التوصيل، ويُحفظ الطلب في قاعدة البيانات.
- **صفحة إكسسوارات وقطع غيار** كاملة (خوذ، جوانتي، مرايات، شكمانات، قطع غيار، كاوتش) بأسعارها.
- **سلة مشتريات (Cart) للإكسسوارات فقط** — إضافة/حذف/تعديل كمية، محفوظة في `localStorage`، وإتمام شراء (Checkout) يحفظ الطلب.
- **صفحة "طلباتي"** بتبويبين: طلبات الموتوسيكلات + طلبات الإكسسوارات.
- **ثيم Dark / Light** مع زر تبديل (يُحفظ ويقرأ تفضيل النظام).
- **صور حقيقية** للموتوسيكلات والإكسسوارات من Wikimedia Commons (مع placeholder أنيق لو الصورة مش متوفرة).
- تصميم احترافي متجاوب (Responsive) جاهز للتسويق.

## 🔧 توليد الداتا والصور | Data & image scripts

```bash
node scripts/generate-data.js   # يولّد الموتوسيكلات + الإكسسوارات بأسعار واقعية
node scripts/fetch-images.js    # يجيب صور حقيقية من Wikimedia Commons ويملأ حقول image
```
> الأسعار تقريبية للسوق المصري 2025 وقابلة للتعديل من `scripts/generate-data.js` أو `db.json` مباشرة.

## 🛠 التقنيات | Tech Stack

| | |
|---|---|
| Framework | **Next.js 15** (App Router) |
| Language | **TypeScript** |
| Styling | **Tailwind CSS** |
| Auth | **NextAuth.js** + **bcryptjs** |
| Data | **Bundled `db.json`** (catalog) + **Vercel Postgres** (users/orders on production) |
| Hosting | **Vercel** (serverless, zero-config) |
| Font | Cairo (Google Fonts) |

---

## 🚀 التشغيل المحلي | Local Development

```bash
npm install
cp .env.example .env.local   # ثم عدّل NEXTAUTH_SECRET
npm run dev
```
ثم افتح: **http://localhost:3000**

> مفيش json-server بعد كده 🎉 — الكاتالوج بيتقري من `db.json` مباشرة، وتسجيل الدخول/الطلبات بتتحفظ في `db.json` محلياً (وفي Postgres على الإنتاج).

### حساب تجريبي جاهز
```
البريد: demo@mofta7.com
كلمة السر: 123456
```
أو اعمل حساب جديد من صفحة "حساب جديد".

---

## ▲ الرفع على Vercel | Deploy to Vercel

المشروع متظبط ليشتغل على Vercel من غير أي خدمة خارجية للكاتالوج. خطوات الرفع:

1. **ارفع الكود على GitHub** ثم اعمل Import للمشروع في Vercel (هيتعرّف على Next.js تلقائياً).
2. **ضيف متغيرات البيئة** في Vercel (Settings → Environment Variables):
   - `NEXTAUTH_SECRET` = نص عشوائي طويل (`openssl rand -base64 32`)
   - `NEXTAUTH_URL` = رابط المشروع (مثال: `https://your-app.vercel.app`)
3. **(للتسجيل والطلبات) ضيف قاعدة بيانات Postgres:**
   - من تبويب **Storage** في مشروعك على Vercel → **Create Database → Postgres** → اربطها بالمشروع.
   - ده بيظبط `POSTGRES_URL` تلقائياً.
   - هيّئ الجداول ومستخدم الـ demo:
     ```bash
     vercel env pull .env.local   # يسحب POSTGRES_URL
     npm run db:init              # ينشئ الجداول ويزرع demo@mofta7.com
     ```
   - أعد الـ Deploy.

> **Demo بدون قاعدة بيانات:** لو رفعت من غير Postgres، الموقع هيشتغل ويعرض كل الموتوسيكلات والإكسسوارات والصور والثيم واللغتين والسلة عادي — بس التسجيل وحفظ الطلبات هيتعطّلوا لحد ما تربط Postgres (لأن نظام ملفات Vercel للقراءة فقط).

---

## 📁 هيكل المشروع | Project Structure

```
.
├── db.json                       # قاعدة بيانات json-server (motorcycles, users, orders)
├── .env.local                    # متغيرات البيئة (API URLs + NextAuth secret)
├── .claude/launch.json           # إعداد المعاينة
└── src/
    ├── app/
    │   ├── layout.tsx             # الـ layout الرئيسي + الخط + Navbar/Footer
    │   ├── page.tsx               # الصفحة الرئيسية
    │   ├── motorcycles/
    │   │   ├── page.tsx           # قائمة الموتوسيكلات + الفلاتر
    │   │   └── [id]/page.tsx      # صفحة تفاصيل موتوسيكل
    │   ├── login/page.tsx         # تسجيل الدخول
    │   ├── register/page.tsx      # حساب جديد
    │   ├── orders/page.tsx        # طلباتي (محمية)
    │   └── api/
    │       ├── auth/[...nextauth] # NextAuth route handler
    │       └── register          # API تسجيل مستخدم جديد (bcrypt)
    ├── components/                # كل مكوّنات الواجهة (Navbar, Card, BuyDialog, ...)
    ├── context/LanguageContext.tsx  # سياق اللغة (عربي/إنجليزي)
    ├── lib/                       # api, auth, i18n, types, format
    └── types/next-auth.d.ts       # توسيع أنواع الـ session
```

---

## 🧩 نموذج بيانات الموتوسيكل | Data Model

كل موتوسيكل في `db.json` فيه:
- بيانات أساسية: `brand`, `model`, `origin`, `category`, `year`, `price`, `oldPrice`, `rating`, `inStock`, `badges`.
- `colors`: قائمة ألوان (اسم عربي/إنجليزي + كود اللون).
- `specs`: كل المواصفات الفنية (سعة المحرك، الصبابات، التبريد، سعة الزيت... إلخ).
- `description`: وصف عربي وإنجليزي.
- `image`: حقل جاهز لإضافة صورة حقيقية للموديل (لو فاضي، بيظهر تصميم placeholder أنيق بالماركة والموديل).

### إضافة صور حقيقية
حط رابط صورة في حقل `image` لأي موتوسيكل داخل `db.json` (مثال: `"image": "https://..."`)، وهتظهر تلقائياً مكان الـ placeholder. لو الصورة فشلت في التحميل، بيرجع للتصميم الافتراضي تلقائياً.

---

## 🔐 ملاحظات أمان للإنتاج | Production Notes

- غيّر `NEXTAUTH_SECRET` في `.env.local` لقيمة عشوائية قوية (`openssl rand -base64 32`).
- `json-server` للتطوير فقط — استبدله بـ backend حقيقي (Node/Express أو قاعدة بيانات) قبل النشر.
- الأسعار تقريبية للسوق المصري وقابلة للتعديل من `db.json`.

---

## 📜 الأوامر | Scripts

| الأمر | الوظيفة |
|---|---|
| `npm run dev` | تشغيل Next.js (تطوير) |
| `npm run server` | تشغيل json-server |
| `npm run dev:all` | تشغيل الاتنين مع بعض |
| `npm run build` | بناء نسخة الإنتاج |
| `npm run start` | تشغيل نسخة الإنتاج |

---

صُنع بـ ❤️ لعشاق الموتوسيكلات في مصر.
