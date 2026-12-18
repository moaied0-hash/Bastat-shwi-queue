# طابور بسطة شوي

ملفات المشروع:
- `index.html` صفحة العميل
- `staff.html` شاشة الموظفين
- `firebase-config.js` إعدادات Firebase (تعدلها أنت)
- `firestore.rules` قواعد الأمان (تلصقها في Firebase)
- `assets/man.png` صورة الرجل

## 1) إعداد Firebase
1. ادخل https://console.firebase.google.com وأنشئ مشروعا جديدا.
2. Build > Firestore Database > Create database (اختر Production mode).
3. Project settings > Your apps > Web: سجل تطبيقا وانسخ قيم firebaseConfig والصقها في firebase-config.js.
4. Build > Authentication > Get started > Sign-in method: فعل Email/Password.
5. Authentication > Users > Add user: أضف حساب الموظف (بريد وكلمة مرور) وانسخ User UID له.
6. Firestore > Start collection: اسم المجموعة staff، رقم الوثيقة = الـ UID اللي نسخته، وأضف أي حقل (مثلا name). كل موظف جديد يحتاج حسابا ووثيقة بنفس الطريقة.
7. Firestore > Rules: امسح الموجود والصق محتوى firestore.rules ثم Publish.

## 2) الرفع على GitHub Pages
1. أنشئ مستودعا جديدا على GitHub (Public).
2. ارفع كل الملفات (مع مجلد assets).
3. Settings > Pages > Source: Deploy from a branch > main / (root) ثم Save.
4. بعد دقيقة يظهر الرابط: https://اسمك.github.io/اسم-المستودع/
5. ارجع لـ Firebase: Authentication > Settings > Authorized domains وأضف اسمك.github.io

## 3) أول تشغيل
افتح staff.html وسجل دخول مرة واحدة، فتنشأ وثيقة العداد تلقائيا. بعدها صفحة العميل تشتغل.
رابط العميل: .../index.html ورابط الموظفين: .../staff.html (لا تنشر الثاني).

## ملاحظات
- لا تفتح الملفات بالضغط عليها مباشرة من الجهاز (file://)، لازم تعمل من الرابط بعد الرفع.
- قيم firebaseConfig ليست سرية، والحماية تتم عبر قواعد firestore.rules.
- أرقام العملاء لا يقرأها إلا الموظفون المسجلون في مجموعة staff.
- زر "يوم جديد" في شاشة الموظفين يحذف كل الحجوزات ويبدأ الترقيم من 1.
