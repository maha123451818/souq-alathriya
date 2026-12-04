export type PlatformRole = "client" | "staff" | "admin";
export type MemberRole = "client_owner" | "client_member";
export type ApprovalStatus = "pending" | "approved" | "rejected" | "changes_requested";
export type CampaignStatus = "draft" | "awaiting_approval" | "scheduled" | "live" | "paused" | "ended";
export type ProjectStatus = "onboarding" | "active" | "paused" | "completed" | "cancelled";
export type RunStatus = "queued" | "running" | "succeeded" | "failed" | "cancelled";
export type IntegrationStatus = "not_configured" | "configured_untested" | "verified" | "error";
export type Channel = "instagram" | "tiktok" | "whatsapp" | "meta_ads" | "tiktok_ads" | "google_ads" | "snapchat" | "store" | "other";

export type SessionUser = {
  id: string;
  name: string;
  email: string;
  role: PlatformRole;
  organizationId: string | null;
  memberRole: MemberRole | null;
};

export type Organization = {
  id: string;
  name: string;
  industry: string | null;
  website_url: string | null;
  instagram_url: string | null;
  tiktok_url: string | null;
  whatsapp_number: string | null;
  monthly_ad_budget_sar: number | null;
  plan_id: string | null;
  assigned_staff: string | null;
  is_demo: boolean;
};

export type Integration = { provider: string; status: IntegrationStatus; last_error?: string | null };

export type Product = {
  id: string;
  organization_id: string;
  name: string;
  description: string | null;
  price_sar: number | null;
  product_url: string | null;
  category: string | null;
  image_path: string | null;
  is_demo: boolean;
  created_at: string;
};

export type FileAsset = { id: string; organization_id: string; name: string; mime_type: string; size_bytes: number; created_at: string; is_demo: boolean };

export type Project = {
  id: string;
  organization_id: string;
  name: string;
  status: ProjectStatus;
  start_date: string | null;
  current_phase: number;
  current_day: number;
  is_demo: boolean;
};

export type Task = {
  id: string;
  organization_id: string;
  title: string;
  day_number: number | null;
  phase: number | null;
  owner: "agency" | "client";
  status: "todo" | "in_progress" | "blocked" | "done";
};

export type Ad = {
  id: string;
  organization_id: string;
  format: "image" | "video" | "carousel" | "story" | "text" | "message";
  channel: Channel;
  headline: string;
  body: string;
  hook: string;
  call_to_action: string;
  product_name: string | null;
  approval_status: ApprovalStatus;
  is_demo: boolean;
  created_at: string;
};

export type Approval = {
  id: string;
  organization_id: string;
  kind: "ad" | "message" | "campaign_launch" | "content" | "budget_change";
  ref_id: string;
  title: string;
  summary: string;
  status: ApprovalStatus;
  comment: string | null;
  decided_at: string | null;
  created_at: string;
};

export type Campaign = {
  id: string;
  organization_id: string;
  name: string;
  channel: Channel;
  objective: string;
  status: CampaignStatus;
  budget_sar: number | null;
  starts_at: string | null;
  ends_at: string | null;
  is_demo: boolean;
};

export type DailyMetric = { date: string; visits: number; leads: number; orders: number; revenue: number };
export type Analytics = {
  source: "demo" | "ga4" | "store" | "ads_api" | "manual" | "none";
  daily: DailyMetric[];
  byChannel: { channel: Channel; visits: number; orders: number }[];
};

export type Report = {
  id: string;
  organization_id: string;
  kind: "weekly" | "final" | "audit" | "strategy";
  title: string;
  period_start: string | null;
  period_end: string | null;
  highlights: string[];
  next_steps: string[];
  is_demo: boolean;
  published_at: string | null;
};

export type ActivityEntry = { id: string; organization_id: string | null; actor: string; action: string; detail: string; created_at: string };

export type AuditReport = {
  score: number;
  strengths: string[];
  issues: { title: string; detail: string; priority: "high" | "medium" | "low" }[];
  is_demo: boolean;
};

export type Strategy = {
  segments: { name: string; description: string }[];
  offers: { name: string; description: string }[];
  channels: { channel: Channel; role: string; budget_share: number }[];
  messages: string[];
  is_demo: boolean;
};

export type SkillRun = {
  id: string;
  organization_id: string;
  organization_name: string;
  skill_id: string;
  status: RunStatus;
  triggered_by: "user" | "n8n" | "schedule";
  input: Record<string, unknown>;
  output: Record<string, unknown> | null;
  error_code: string | null;
  review_status: "pending" | "accepted" | "rejected" | null;
  created_at: string;
  duration_ms: number | null;
  is_demo: boolean;
};

export type Workflow = { id: string; name: string; description: string; is_active: boolean; last_run_at: string | null; last_status: RunStatus | null };

export type AdminOrgRow = Organization & { members: number; phase: number; project_status: ProjectStatus | null };

export type Plan = { id: string; name: string; monthly_price_sar: number | null; features: string[]; is_active: boolean; subscribers: number };

export type StaffMember = { id: string; name: string; email: string; role: PlatformRole; organizations: string[]; is_demo: boolean };

export type AuditRequest = {
  id: string;
  business_name: string;
  contact_name: string;
  phone: string;
  email: string | null;
  industry: string | null;
  channels: string[];
  store_url: string | null;
  products_summary?: string | null;
  audience?: string | null;
  monthly_budget_range: string | null;
  goals: string | null;
  status: "new" | "reviewing" | "accepted" | "declined";
  created_at: string;
};

export type ContactMessage = { id: string; name: string; phone: string | null; email: string | null; message: string; created_at: string };
