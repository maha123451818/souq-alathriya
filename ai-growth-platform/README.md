# نموّ — منصة وكالة المبيعات والنمو بالذكاء الاصطناعي

منصة SaaS عربية أولاً (مع الإنجليزية) لوكالة تنمية مبيعات المتاجر: موقع عام، بوابة عميل، لوحة إدارة، مكتبة 30 مهارة ذكاء اصطناعي، ومحرك تشغيل مرتبط بـ n8n وSupabase.

**التقنيات:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · ThreeUI (`@designcodeio/threeui`) · Supabase (Postgres + Auth + Storage + RLS) · Anthropic SDK · n8n · Zod.

## التشغيل السريع

```bash
cd ai-growth-platform
npm install
cp .env.example .env.local   # اتركه فارغاً لتشغيل وضع العرض (Demo)
npm run dev                  # http://localhost:3000
```

### وضع العرض (Demo)
إذا لم تُضبط متغيرات Supabase تعمل المنصة بالكامل ببيانات تجريبية في الذاكرة:
- من صفحة `/login` اختر «دخول تجريبي كعميل» أو «كمدير».
- كل البيانات التجريبية تظهر بشارة **Demo** ولافتة أعلى اللوحة، ولا تُعرض أبداً كأرقام حقيقية.
- تُمسح البيانات عند إعادة تشغيل الخادم.

## متغيرات البيئة

| المتغير | الاستخدام | أين يُستخدم |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | الاتصال بـ Supabase (يُلغي وضع العرض) | المتصفح والخادم |
| `SUPABASE_SERVICE_ROLE_KEY` | محرك المهارات وwebhook n8n | الخادم فقط |
| `SESSION_SECRET` | توقيع جلسة العرض | الخادم فقط |
| `AI_API_KEY`, `AI_MODEL` | استدعاء نموذج الذكاء الاصطناعي | الخادم فقط |
| `N8N_BASE_URL`, `N8N_WEBHOOK_SECRET` | تشغيل تدفقات n8n والتحقق من توقيع الطلبات | الخادم فقط |

لا يوجد أي مفتاح سري في الواجهة الأمامية؛ كل استدعاءات الذكاء الاصطناعي وn8n تتم من الخادم.

## إعداد Supabase
1. أنشئ مشروعاً، ثم نفّذ `supabase/migrations/0001_init.sql` ثم `0002_seed_skills.sql` (عبر `supabase db push` أو محرر SQL).
2. أنشئ أول مستخدم، ثم رقّه إلى مدير: `update profiles set platform_role = 'admin' where id = '<user-id>';`
3. ضع المتغيرات في `.env.local`.

تفاصيل الجداول والسياسات في [`docs/DATABASE.md`](docs/DATABASE.md)، والمعمارية في [`docs/ARCHITECTURE.md`](docs/ARCHITECTURE.md)، وخريطة الصفحات في [`docs/SITEMAP.md`](docs/SITEMAP.md).

## n8n
استورد ملفات `n8n/workflows/*.json` في n8n، واضبط فيه `PLATFORM_URL` و`N8N_WEBHOOK_SECRET` (نفس القيمة في المنصة). كل طلب بين الطرفين موقّع بـ HMAC-SHA256 مع حماية من إعادة الإرسال (5 دقائق). نقطة الاستقبال: `POST /api/webhooks/n8n`.

## حالة التكاملات (بصراحة)

| التكامل | الحالة |
|---|---|
| Supabase (قاعدة البيانات وRLS) | المخطط والسياسات مُختبرة محلياً على PGlite (`npm run test:db`)؛ **لم تُختبر على مشروع Supabase فعلي** |
| الذكاء الاصطناعي | الكود جاهز ويعيد 503 بوضوح دون مفتاح؛ **لم يُختبر باستدعاء حقيقي** |
| n8n | التوقيع وwebhook مُختبران؛ ملفات التدفقات **لم تُختبر على n8n فعلي**. تدفق `publish-approved` نموذج غير مفعّل بلا ملف |
| منصات الإعلانات (Meta / TikTok / Snap / Google) | غير مربوطة |
| واتساب | غير مربوط |

لوحة الإدارة → «النظام» تعرض هذه الحالات، ولا تعرض أي تكامل على أنه «يعمل» قبل التحقق منه فعلياً.

## قواعد المحرك
- لا يُنشر إعلان ولا تُرسل رسالة لعميل دون موافقة صريحة من مالك المؤسسة (مفروضة في قاعدة البيانات أيضاً).
- لا اختلاق لبيانات المبيعات أو نتائج الحملات؛ المهارات تُصرّح بالافتراضات والبيانات الناقصة.
- كل تشغيل لمهارة يُسجَّل في `skill_runs` بحالته وأخطائه واستهلاكه.

## الاختبارات

```bash
npm run typecheck && npm run lint && npm run build
npm run test:db                      # سياسات RLS والقيود (PGlite، 30 فحصاً)
PORT=3200 N8N_WEBHOOK_SECRET=test-secret-123 npm start &
npm run test:e2e                     # Playwright: كل الصفحات، النماذج، الصلاحيات، webhook
```
