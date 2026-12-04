import type {
  ActivityEntry, Ad, Analytics, Approval, AuditReport, AuditRequest, Campaign, ContactMessage, FileAsset,
  Integration, Organization, Plan, Product, Project, Report, SkillRun, StaffMember, Strategy, Task, Workflow,
} from "@/lib/types";

/**
 * DEMO DATA. Every record here is fictional and flagged is_demo = true.
 * It exists so the platform can be explored without a Supabase project.
 * None of these numbers are real client results.
 */

export const DEMO_ORG_ID = "00000000-0000-4000-8000-000000000001";
const ORG2 = "00000000-0000-4000-8000-000000000002";
const ORG3 = "00000000-0000-4000-8000-000000000003";

const daysAgo = (n: number) => new Date(Date.now() - n * 86_400_000).toISOString();
const dateOnly = (n: number) => daysAgo(n).slice(0, 10);

export function createSeed() {
  const organizations: Organization[] = [
    { id: DEMO_ORG_ID, name: "متجر جوري للعطور (Demo)", industry: "عطور وتجميل", website_url: "https://example.com/jory", instagram_url: "https://instagram.com/example", tiktok_url: null, whatsapp_number: "0500000000", monthly_ad_budget_sar: 8000, plan_id: "growth", assigned_staff: "سارة (Demo)", is_demo: true },
    { id: ORG2, name: "دار لين للعبايات (Demo)", industry: "أزياء وعبايات", website_url: "https://example.com/leen", instagram_url: null, tiktok_url: "https://tiktok.com/@example", whatsapp_number: null, monthly_ad_budget_sar: 4000, plan_id: "starter", assigned_staff: "سارة (Demo)", is_demo: true },
    { id: ORG3, name: "حلويات سُكّر (Demo)", industry: "أغذية وحلويات", website_url: null, instagram_url: "https://instagram.com/example2", tiktok_url: null, whatsapp_number: "0500000001", monthly_ad_budget_sar: 15000, plan_id: "advanced", assigned_staff: "خالد (Demo)", is_demo: true },
  ];

  const integrations: Record<string, Integration[]> = {
    [DEMO_ORG_ID]: [
      { provider: "Meta Ads", status: "not_configured" },
      { provider: "TikTok Ads", status: "not_configured" },
      { provider: "Google Analytics 4", status: "not_configured" },
      { provider: "WhatsApp Business", status: "not_configured" },
      { provider: "Salla / Zid / Shopify", status: "not_configured" },
    ],
  };

  const projects: Project[] = [
    { id: "p1", organization_id: DEMO_ORG_ID, name: "برنامج 30 يوماً", status: "active", start_date: dateOnly(13), current_phase: 3, current_day: 14, is_demo: true },
    { id: "p2", organization_id: ORG2, name: "برنامج 30 يوماً", status: "active", start_date: dateOnly(4), current_phase: 1, current_day: 5, is_demo: true },
    { id: "p3", organization_id: ORG3, name: "برنامج 30 يوماً", status: "onboarding", start_date: null, current_phase: 1, current_day: 0, is_demo: true },
  ];

  const products: Product[] = [
    { id: "pr1", organization_id: DEMO_ORG_ID, name: "عطر جوري الملكي 100مل", description: "عطر شرقي بالورد الطائفي والعود.", price_sar: 289, product_url: "https://example.com/jory/royal", category: "عطور", image_path: null, is_demo: true, created_at: daysAgo(12) },
    { id: "pr2", organization_id: DEMO_ORG_ID, name: "مجموعة هدايا جوري", description: "عطر + معطر شعر + بخور في علبة هدية.", price_sar: 449, product_url: "https://example.com/jory/gift", category: "هدايا", image_path: null, is_demo: true, created_at: daysAgo(12) },
    { id: "pr3", organization_id: DEMO_ORG_ID, name: "معطر شعر ورد 50مل", description: null, price_sar: 89, product_url: null, category: "عناية", image_path: null, is_demo: true, created_at: daysAgo(10) },
  ];

  const files: FileAsset[] = [
    { id: "f1", organization_id: DEMO_ORG_ID, name: "logo-jory.png", mime_type: "image/png", size_bytes: 48_200, created_at: daysAgo(12), is_demo: true },
    { id: "f2", organization_id: DEMO_ORG_ID, name: "royal-100ml-front.jpg", mime_type: "image/jpeg", size_bytes: 1_240_000, created_at: daysAgo(11), is_demo: true },
  ];

  const taskSeeds: [string, number, number, "agency" | "client", Task["status"]][] = [
    ["جلسة البداية وجمع الصلاحيات", 1, 1, "client", "done"],
    ["تدقيق المتجر وصفحات المنتجات", 2, 1, "agency", "done"],
    ["تحليل المنافسين والأسعار", 4, 1, "agency", "done"],
    ["مراجعة تقرير التشخيص", 5, 1, "client", "done"],
    ["بناء شخصيات العملاء", 6, 2, "agency", "done"],
    ["تصميم العروض والباقات", 8, 2, "agency", "done"],
    ["اعتماد العروض", 9, 2, "client", "done"],
    ["خطة الحملات والميزانية", 10, 2, "agency", "done"],
    ["إنتاج الإعلانات والمحتوى", 12, 3, "agency", "done"],
    ["مراجعة الإعلانات والموافقة عليها", 14, 3, "client", "todo"],
    ["تجهيز صور المنتجات الإضافية", 14, 3, "client", "todo"],
    ["إعداد التتبع والتحليلات", 15, 3, "agency", "in_progress"],
    ["إطلاق الحملات المعتمدة", 16, 3, "agency", "todo"],
    ["اعتماد رسائل متابعة واتساب", 22, 4, "client", "todo"],
  ];
  const tasks: Task[] = taskSeeds.map(([title, day, phase, owner, status], i) => ({
    id: `t${i + 1}`, organization_id: DEMO_ORG_ID, title, day_number: day, phase, owner, status,
  }));

  const ads: Ad[] = [
    { id: "ad1", organization_id: DEMO_ORG_ID, format: "video", channel: "tiktok", headline: "الورد الطائفي كما لم تجربيه", body: "فيديو 15 ثانية: فتح العلبة، أول رشة، ردة فعل حقيقية.", hook: "جربت 3 عطور ورد… وهذا اللي بقيت عليه", call_to_action: "اطلبيه الآن", product_name: "عطر جوري الملكي 100مل", approval_status: "pending", is_demo: true, created_at: daysAgo(1) },
    { id: "ad2", organization_id: DEMO_ORG_ID, format: "image", channel: "instagram", headline: "هدية تقول كل شيء", body: "صورة المجموعة على خلفية وردية ناعمة مع شريط ذهبي.", hook: "هديتها جاهزة… بدون تفكير", call_to_action: "اطلب الهدية", product_name: "مجموعة هدايا جوري", approval_status: "pending", is_demo: true, created_at: daysAgo(1) },
    { id: "ad3", organization_id: DEMO_ORG_ID, format: "message", channel: "whatsapp", headline: "تذكير السلة", body: "مرحباً {الاسم}، سلتك ما زالت محفوظة. الشحن مجاني لطلبك حتى نهاية اليوم.", hook: "سلتك محفوظة", call_to_action: "أكمل الطلب", product_name: null, approval_status: "pending", is_demo: true, created_at: daysAgo(0) },
    { id: "ad4", organization_id: DEMO_ORG_ID, format: "carousel", channel: "instagram", headline: "3 أسباب تخلي جوري يدوم", body: "كاروسيل من 4 شرائح عن الثبات والمكونات.", hook: "ليش عطرك يختفي بعد ساعة؟", call_to_action: "اكتشف جوري", product_name: "عطر جوري الملكي 100مل", approval_status: "approved", is_demo: true, created_at: daysAgo(3) },
  ];

  const approvals: Approval[] = [
    { id: "ap1", organization_id: DEMO_ORG_ID, kind: "ad", ref_id: "ad1", title: "فيديو TikTok: الورد الطائفي", summary: "جربت 3 عطور ورد… وهذا اللي بقيت عليه", status: "pending", comment: null, decided_at: null, created_at: daysAgo(1) },
    { id: "ap2", organization_id: DEMO_ORG_ID, kind: "ad", ref_id: "ad2", title: "صورة Instagram: مجموعة الهدايا", summary: "هديتها جاهزة… بدون تفكير", status: "pending", comment: null, decided_at: null, created_at: daysAgo(1) },
    { id: "ap3", organization_id: DEMO_ORG_ID, kind: "message", ref_id: "ad3", title: "رسالة واتساب: تذكير السلة", summary: "تُرسل فقط للعملاء الذين وافقوا على التواصل.", status: "pending", comment: null, decided_at: null, created_at: daysAgo(0) },
    { id: "ap4", organization_id: DEMO_ORG_ID, kind: "ad", ref_id: "ad4", title: "كاروسيل Instagram: الثبات", summary: "ليش عطرك يختفي بعد ساعة؟", status: "approved", comment: "ممتاز", decided_at: daysAgo(2), created_at: daysAgo(3) },
  ];

  const campaigns: Campaign[] = [
    { id: "c1", organization_id: DEMO_ORG_ID, name: "إطلاق جوري الملكي", channel: "tiktok_ads", objective: "مبيعات", status: "awaiting_approval", budget_sar: 4000, starts_at: dateOnly(-2), ends_at: dateOnly(-16), is_demo: true },
    { id: "c2", organization_id: DEMO_ORG_ID, name: "هدايا المناسبات", channel: "meta_ads", objective: "مبيعات", status: "draft", budget_sar: 3000, starts_at: null, ends_at: null, is_demo: true },
    { id: "c3", organization_id: DEMO_ORG_ID, name: "استرجاع السلات", channel: "whatsapp", objective: "استرجاع", status: "draft", budget_sar: null, starts_at: null, ends_at: null, is_demo: true },
  ];

  // Deterministic sample series (clearly demo).
  let seed = 7;
  const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
  const daily = Array.from({ length: 30 }, (_, i) => {
    const trend = 1 + i * 0.035;
    const visits = Math.round((380 + rnd() * 140) * trend);
    const leads = Math.round(visits * (0.045 + rnd() * 0.02));
    const orders = Math.round(visits * (0.012 + rnd() * 0.008));
    return { date: dateOnly(29 - i), visits, leads, orders, revenue: orders * (210 + Math.round(rnd() * 80)) };
  });
  const analytics: Record<string, Analytics> = {
    [DEMO_ORG_ID]: {
      source: "demo",
      daily,
      byChannel: [
        { channel: "instagram", visits: 5200, orders: 61 },
        { channel: "tiktok", visits: 4100, orders: 38 },
        { channel: "whatsapp", visits: 1300, orders: 44 },
        { channel: "store", visits: 2600, orders: 29 },
      ],
    },
  };

  const reports: Report[] = [
    { id: "r1", organization_id: DEMO_ORG_ID, kind: "weekly", title: "التقرير الأسبوعي 1", period_start: dateOnly(13), period_end: dateOnly(7), highlights: ["اكتمل تدقيق المتجر: 7 ملاحظات، 3 منها عالية الأولوية", "تحديد شريحتين رئيسيتين: مشترو الهدايا، ومحبو العطور الشرقية"], next_steps: ["اعتماد العروض", "بدء إنتاج الإعلانات"], is_demo: true, published_at: daysAgo(6) },
    { id: "r2", organization_id: DEMO_ORG_ID, kind: "weekly", title: "التقرير الأسبوعي 2", period_start: dateOnly(6), period_end: dateOnly(0), highlights: ["اعتماد 3 عروض", "إنتاج 4 إعلانات، 1 معتمد و3 بانتظار الموافقة"], next_steps: ["الموافقة على الإعلانات", "ربط حسابات الإعلانات لبدء الإطلاق"], is_demo: true, published_at: daysAgo(0) },
  ];

  const activity: ActivityEntry[] = [
    { id: "a1", organization_id: DEMO_ORG_ID, actor: "النظام", action: "skill.succeeded", detail: "Store Auditor أنهى تحليل المتجر", created_at: daysAgo(11) },
    { id: "a2", organization_id: DEMO_ORG_ID, actor: "سارة (Demo)", action: "review.accepted", detail: "اعتماد تقرير التشخيص بعد المراجعة", created_at: daysAgo(9) },
    { id: "a3", organization_id: DEMO_ORG_ID, actor: "نورة (Demo)", action: "offer.approved", detail: "اعتماد العروض الثلاثة", created_at: daysAgo(5) },
    { id: "a4", organization_id: DEMO_ORG_ID, actor: "نورة (Demo)", action: "approval.approved", detail: "الموافقة على كاروسيل Instagram: الثبات", created_at: daysAgo(2) },
    { id: "a5", organization_id: DEMO_ORG_ID, actor: "النظام", action: "approval.requested", detail: "3 عناصر جديدة بانتظار الموافقة", created_at: daysAgo(1) },
  ];

  const auditReport: Record<string, AuditReport> = {
    [DEMO_ORG_ID]: {
      score: 62,
      strengths: ["صور منتجات واضحة وعالية الجودة", "تقييمات إيجابية على المنتج الأكثر مبيعاً", "رد سريع على واتساب في ساعات العمل"],
      issues: [
        { title: "صفحة المنتج بلا سبب واضح للشراء الآن", detail: "لا يوجد عرض أو ضمان أو توقيت توصيل ظاهر أعلى الصفحة.", priority: "high" },
        { title: "خطوات الدفع طويلة على الجوال", detail: "5 خطوات قبل إتمام الطلب، وحقل البريد إلزامي.", priority: "high" },
        { title: "لا متابعة للسلات المتروكة", detail: "لا توجد رسائل تذكير بعد ترك السلة.", priority: "high" },
        { title: "وصف المنتجات قصير", detail: "لا يجيب عن أسئلة الثبات والحجم والمناسبة.", priority: "medium" },
        { title: "لا يوجد بكسل تتبع على المتجر", detail: "لا يمكن قياس أثر الإعلانات بدقة.", priority: "medium" },
      ],
      is_demo: true,
    },
  };

  const strategy: Record<string, Strategy> = {
    [DEMO_ORG_ID]: {
      segments: [
        { name: "مشترو الهدايا", description: "رجال ونساء 25–40 يبحثون عن هدية جاهزة لمناسبة قريبة." },
        { name: "محبو العطور الشرقية", description: "نساء 22–45 يفضلن الورد والعود ويهتممن بالثبات." },
      ],
      offers: [
        { name: "مجموعة الهدية + تغليف مجاني", description: "رفع قيمة السلة في المواسم." },
        { name: "عينة مع كل طلب أول", description: "تقليل تردد الشراء الأول." },
        { name: "الثانية بنصف السعر", description: "لإعادة الشراء خلال 45 يوماً." },
      ],
      channels: [
        { channel: "tiktok_ads", role: "جذب عملاء جدد بالفيديو", budget_share: 45 },
        { channel: "meta_ads", role: "إعادة الاستهداف والهدايا", budget_share: 40 },
        { channel: "whatsapp", role: "المتابعة واسترجاع السلات", budget_share: 0 },
        { channel: "google_ads", role: "البحث عن اسم العلامة", budget_share: 15 },
      ],
      messages: ["ورد طائفي يدوم حتى آخر اليوم", "هدية جاهزة بتغليف فاخر", "توصيل سريع داخل المدينة"],
      is_demo: true,
    },
  };

  const skillRuns: SkillRun[] = [
    { id: "run1", organization_id: DEMO_ORG_ID, organization_name: "متجر جوري للعطور (Demo)", skill_id: "hook-generator", status: "succeeded", triggered_by: "n8n", input: { product: "عطر جوري الملكي", audience: "محبو العطور الشرقية" }, output: { hooks: ["جربت 3 عطور ورد… وهذا اللي بقيت عليه", "ليش عطرك يختفي بعد ساعة؟", "رشة وحدة تكفي يومك"] }, error_code: null, review_status: "pending", created_at: daysAgo(1), duration_ms: 8400, is_demo: true },
    { id: "run2", organization_id: DEMO_ORG_ID, organization_name: "متجر جوري للعطور (Demo)", skill_id: "whatsapp-followup", status: "succeeded", triggered_by: "n8n", input: { trigger: "cart_abandoned", delay_hours: 3 }, output: { message: "مرحباً {الاسم}، سلتك ما زالت محفوظة. الشحن مجاني لطلبك حتى نهاية اليوم.", requires_consent: true }, error_code: null, review_status: "pending", created_at: daysAgo(0), duration_ms: 5100, is_demo: true },
    { id: "run3", organization_id: ORG2, organization_name: "دار لين للعبايات (Demo)", skill_id: "store-auditor", status: "failed", triggered_by: "n8n", input: { store_url: "https://example.com/leen" }, output: null, error_code: "store_unreachable", review_status: null, created_at: daysAgo(1), duration_ms: 30000, is_demo: true },
    { id: "run4", organization_id: DEMO_ORG_ID, organization_name: "متجر جوري للعطور (Demo)", skill_id: "offer-builder", status: "succeeded", triggered_by: "user", input: { products: 3 }, output: { offers: 3 }, error_code: null, review_status: "accepted", created_at: daysAgo(6), duration_ms: 12000, is_demo: true },
    { id: "run5", organization_id: ORG2, organization_name: "دار لين للعبايات (Demo)", skill_id: "market-research", status: "running", triggered_by: "n8n", input: { industry: "أزياء وعبايات" }, output: null, error_code: null, review_status: null, created_at: daysAgo(0), duration_ms: null, is_demo: true },
  ];

  const workflows: Workflow[] = [
    { id: "project-kickoff", name: "Project kickoff", description: "Store Auditor → Market Research → Competitor Intelligence → Customer Persona", is_active: true, last_run_at: daysAgo(1), last_status: "failed" },
    { id: "strategy-build", name: "Strategy build", description: "Sales Strategy → Offer Builder → Campaign Planner", is_active: true, last_run_at: daysAgo(6), last_status: "succeeded" },
    { id: "creative-production", name: "Creative production", description: "Hook Generator → Ad Copywriter → Product Image Studio → approvals", is_active: true, last_run_at: daysAgo(1), last_status: "succeeded" },
    { id: "publish-approved", name: "Publish approved", description: "Publishes only approved items through verified integrations", is_active: false, last_run_at: null, last_status: null },
    { id: "cart-recovery", name: "Cart recovery", description: "Cart Recovery → WhatsApp Follow-up (consented leads, approved templates)", is_active: false, last_run_at: null, last_status: null },
    { id: "weekly-report", name: "Weekly report", description: "Sales Analytics → ROAS Analyst → Growth Reporter", is_active: true, last_run_at: daysAgo(0), last_status: "succeeded" },
  ];

  const plans: Plan[] = [
    { id: "starter", name: "Starter", monthly_price_sar: 2900, features: ["تحليل المتجر", "خطة 30 يوماً", "8 إعلانات", "منصتان"], is_active: true, subscribers: 1 },
    { id: "growth", name: "Growth", monthly_price_sar: 6900, features: ["20 إعلاناً", "4 منصات", "متابعة واتساب", "A/B"], is_active: true, subscribers: 1 },
    { id: "advanced", name: "Advanced", monthly_price_sar: null, features: ["تكاملات مخصصة", "مدير حساب"], is_active: true, subscribers: 1 },
  ];

  const staff: StaffMember[] = [
    { id: "s1", name: "مدير تجريبي (Demo)", email: "admin@demo.local", role: "admin", organizations: [], is_demo: true },
    { id: "s2", name: "سارة (Demo)", email: "sara@demo.local", role: "staff", organizations: ["متجر جوري للعطور (Demo)", "دار لين للعبايات (Demo)"], is_demo: true },
    { id: "s3", name: "خالد (Demo)", email: "khaled@demo.local", role: "staff", organizations: ["حلويات سُكّر (Demo)"], is_demo: true },
  ];

  const auditRequests: AuditRequest[] = [
    { id: "req-demo-1", business_name: "متجر تجريبي (Demo)", contact_name: "عميل تجريبي", phone: "0500000002", email: null, industry: "إكسسوارات ومجوهرات", channels: ["instagram", "whatsapp"], store_url: "https://example.com/demo", monthly_budget_range: "3,000 – 10,000 ر.س", goals: "زيادة الطلبات من إنستغرام", status: "new", created_at: daysAgo(0) },
  ];
  const contactMessages: ContactMessage[] = [];

  return {
    organizations, integrations, projects, products, files, tasks, ads, approvals, campaigns, analytics, reports,
    activity, auditReport, strategy, skillRuns, workflows, plans, staff, auditRequests, contactMessages,
    skillsEnabled: {} as Record<string, boolean>,
  };
}

export type DemoStore = ReturnType<typeof createSeed>;
