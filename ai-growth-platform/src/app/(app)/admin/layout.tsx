import type { ReactNode } from "react";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { requireStaff } from "@/lib/auth/session";
import { adminListAuditRequests, adminListRuns } from "@/lib/data";
import { AppShell } from "@/components/app/shell";
import type { NavGroup } from "@/components/app/nav-links";

export const metadata: Metadata = { robots: { index: false } };

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const session = await requireStaff();
  const { t } = await getDictionary();
  const n = t.admin.nav;
  const [runs, requests] = await Promise.all([adminListRuns().catch(() => []), adminListAuditRequests().catch(() => [])]);
  const groups: NavGroup[] = [
    { items: [{ href: "/admin", label: n.overview, icon: "home" }] },
    { items: [
      { href: "/admin/requests", label: n.requests, icon: "inbox", badge: requests.filter((r) => r.status === "new").length },
      { href: "/admin/organizations", label: n.organizations, icon: "building" },
      { href: "/admin/projects", label: n.projects, icon: "calendar" },
    ] },
    { items: [
      { href: "/admin/reviews", label: n.reviews, icon: "review", badge: runs.filter((r) => r.review_status === "pending").length },
      { href: "/admin/workflows", label: n.workflows, icon: "workflow" },
      { href: "/admin/skills", label: n.skills, icon: "skills" },
    ] },
    { items: [
      { href: "/admin/plans", label: n.plans, icon: "plans" },
      { href: "/admin/staff", label: n.staff, icon: "users" },
      { href: "/admin/reports", label: n.reports, icon: "report" },
      { href: "/admin/system", label: n.system, icon: "system" },
    ] },
  ];
  return (
    <AppShell session={session} title={t.admin.title} root="/admin" groups={groups}>
      {children}
    </AppShell>
  );
}
