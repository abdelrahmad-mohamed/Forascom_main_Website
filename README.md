# Forascom — فرصكم

موقع Forascom متعدد الصفحات (Multi-Page Website) — موقع ثابت بدون build tools، مبني بـ HTML + Tailwind CSS (CDN) + JavaScript خالص.

## بنية المشروع

```
Forascom/
├── index.html          ← الصفحة الرئيسية (Home) — القصة الكاملة + Hero + أقسام
├── about.html          ← عن فرصكم + فلسفة العمل
├── services.html       ← الخدمات الثلاث + تقنيات المدار (Orbit)
├── portfolio.html      ← معرض الأعمال (يُعرض ديناميكياً عبر portfolio.js)
├── contact.html        ← نموذج التواصل + قنوات الاتصال
└── assets/
    ├── css/styles.css  ← الأنماط المخصصة + نظام الحركة (motion system)
    ├── js/main.js      ← Wizard، Scroll Reveal، شريط التقدم، زر العودة
    ├── js/orbit.js     ← المدار التقني التفاعلي
    ├── js/portfolio.js ← شبكة المشاريع + الفلترة + المودال
    └── images/         ← الشعارات وصور الأقسام
```

## التنقل بين الصفحات

- الهيدر موحّد في كل الصفحات بروابط `*.html` مع تمييز الصفحة النشطة عبر كلاس `nav-active`.
- لعرض رابط جديد في الصفحات، عدّل **نسخة الهيدر في كل ملف HTML** (لا يوجد استيراد مكونات حتى الآن).
- الفوتر متوحد مع روابط سريعة + سوشيال.

## أنظمة الحركة (Animations)

كل التحسينات الحركية في `assets/css/styles.css` تحت قسم `ENHANCED MOTION SYSTEM`:

| الكلاس | الوظيفة |
|---|---|
| `hero-enter` + `--d` | دخول متتالٍ لعناصر الهيرو |
| `animate-gradient-text` | تدرج لوني متحرك للنصوص |
| `reveal-on-scroll` + `is-visible` | كشف عند التمرير (يضيفه `main.js` عبر IntersectionObserver) |
| `reveal-group` | كشف متدرج لكل عناصر حاوية (stagger) |
| `reveal-left / right / scale / blur` | اتجاهات كشف مختلفة |
| `card-enter` | دخول بطاقات المعرض عند تغيير الفلتر |
| `tech-ticker` | شريط تقنيات متحرك (Marquee) |
| `project-overlay` | طبقة "عرض دراسة الحالة" عند الهوفر |
| `shine-sweep` / `icon-pulse` | لمعان وبث الأيقونات عند الهوفر |
| `philosophy-line` | لمعان خط الفلسفة الزمني |
| `step-enter` | انتقال خطوات مستشار الحلول |
| `modal-open` / `modal-panel` | حركة المودال |
| `nav-scrolled` | حالة الهيدر بعد التمرير |

يدعم الموقع `prefers-reduced-motion` عبر media query في نهاية `styles.css`.

## جافاسكريبت

- `main.js` — فحص أمان لكل العناصر (`if (el)`), لذا يمكن تحميله في أي صفحة حتى لو لم تحتوِ كل الأقسام.
- `portfolio.js` — يرسم الشبكة تلقائياً في `#projects-grid`؛ أضف مشاريعك الجديدة في مصفوفة `projectsData`.
- `orbit.js` — يرسم المدار في `#orbit-container`.

## إضافة صفحة جديدة

1. انسخ `index.html` وامسح أقسام المحتوى مع إبقاء:
   - الـ `<head>` كاملاً
   - شريط التقدم `<div id="scroll-progress">`
   - الهيدر (عدّل رابط الصفحة الحالية بإضافة `nav-active`)
   - الفوتر + أزرار WhatsApp و Back To Top
   - السكربتات الثلاثة قبل `</body>`
2. أضف قسم الـ hero الخاص بالصفحة كما في الصفحات الموجودة.
3. حدّث الفوتر في جميع الصفحات عند إضافة روابط جديدة.

## ملاحظات

- Tailwind يُحمَّل عبر CDN، لذا يتطلب إنترنت عند التشغيل.
- أرقام الهواتف والواتساب (`201090000000`) وقنوات التواصل أمثلة — استبدلها بأرقامكم الفعلية.