# إعداد Supabase — فنون لتنسيق الحدائق (المدينة المنورة)

تم ربط المشروع **`fonon-madinah`** (`hhysnqekyunjtzgdkvky`) وتفعيل كل الجداول والسياسات والـ Storage وربط الأدمن بنجاح:

- **Project URL:** `https://hhysnqekyunjtzgdkvky.supabase.co`
- **Storage Bucket:** `fonon-media` (قراءة عامة، رفع/حذف للأدمن فقط، حتى 25MB)
- **حساب الأدمن المفعّل:** `hadadsaeed45@gmail.com`
- **الصور والفيديوهات التجريبية:** تم حذفها بالكامل من قاعدة البيانات ومن الموقع لتبدأ برفع أعمالك الحقيقية.
- **عمود `orientation` في جدول `videos`:** تمت إضافته لدعم الفيديوهات العادية (`16:9`) والعمودية (`9:16` — ريلز/شورتس/تيك توك).

---

## تفعيل الإشعارات الفورية للطلبات (تليجرام أو إيميل)
ملف الدالة جاهز في: [supabase/functions/notify-inquiry/index.ts](./supabase/functions/notify-inquiry/index.ts)

### 1) نشر الدالة
من لوحة Supabase → **Edge Functions** → **Deploy a new function** (باسم `notify-inquiry` وإيقاف **Verify JWT** لأن الزوار يستدعونها بعد إرسال الطلب، بينما الدالة نفسها تتحقق من `inquiry_id` داخل قاعدة البيانات وأن الطلب حديث خلال آخر 10 دقائق)، أو عبر الطرفية:
```bash
npx supabase functions deploy notify-inquiry --project-ref hhysnqekyunjtzgdkvky --no-verify-jwt
```

### 2) إضافة المفاتيح السرية (Edge Function Secrets)
من **Project Settings → Edge Functions → Secrets**:

**لإشعارات تليجرام (مجاني وسريع):**
- `TELEGRAM_BOT_TOKEN`: التوكن من `@BotFather`
- `TELEGRAM_CHAT_ID`: معرّف حسابك أو الجروب (من `@userinfobot`)

**أو لإشعارات البريد الإلكتروني (عبر Resend):**
- `RESEND_API_KEY`: مفتاح API من [resend.com](https://resend.com)
- `NOTIFY_EMAIL`: `hadadsaeed45@gmail.com`

---

## نصائح أمنية إضافية
- من **Authentication → Sign In / Providers → Email** تأكد من إيقاف **Enable Sign Ups**.
- من **Authentication → Attack Protection** يمكنك تفعيل حماية كلمات المرور المسربة (إن كانت متاحة في خطتك).
