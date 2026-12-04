import type { ReactNode } from "react";
import type { Metadata } from "next";
import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listApprovals } from "@/lib/data";
import { AppShell } from "@/components/app/shell";
import type { NavGroup } from "@/components/app/nav-links";

export const metadata: Metadata = { robots: { index: false } };

export default async function PortalLayout({ children }: { children: ReactNode }) {
  const session = await requireClient();
  const { t } = await getDictionary();
  const n = t.portal.nav;
  const pending = (await listApprovals(session.user.organizationId).catch(() => [])).filter((a) => a.status === "pending").length;
  const groups: NavGroup[] = [
    { items: [{ href: "/portal", label: n.overview, icon: "home" }] },
    { label: t.portal.groups.business, items: [
      { href: "/portal/organization", label: n.organization, icon: "building" },
      { href: "/portal/products", label: n.products, icon: "box" },
      { href: "/portal/files", label: n.files, icon: "file" },
    ] },
    { label: t.portal.groups.plan, items: [
      { href: "/portal/audit", label: n.audit, icon: "market" },
      { href: "/portal/strategy", label: n.strategy, icon: "strategy" },
      { href: "/portal/plan", label: n.plan, icon: "calendar" },
      { href: "/portal/tasks", label: n.tasks, icon: "list" },
    ] },
    { label: t.portal.groups.marketing, items: [
      { href: "/portal/content", label: n.content, icon: "studio" },
      { href: "/portal/approvals", label: n.approvals, icon: "approve", badge: pending },
      { href: "/portal/campaigns", label: n.campaigns, icon: "megaphone" },
    ] },
    { label: t.portal.groups.results, items: [
      { href: "/portal/analytics", label: n.analytics, icon: "chart" },
      { href: "/portal/reports", label: n.reports, icon: "report" },
      { href: "/portal/activity", label: n.activity, icon: "history" },
    ] },
  ];
  return (
    <AppShell session={session} title={t.portal.title} root="/portal" groups={groups}>
      {children}
    </AppShell>
  );
}
