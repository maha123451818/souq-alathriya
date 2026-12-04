import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listFiles } from "@/lib/data";
import { Card, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { UploadForm } from "@/components/portal/forms";
import { formatDate } from "@/lib/utils";

export default async function FilesPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const f = t.portal.files;
  const files = await listFiles(user.organizationId);
  return (
    <>
      <PageHeader title={f.title} subtitle={f.subtitle} />
      <div className="grid gap-6 xl:grid-cols-[1fr_1.4fr]">
        <Card className="h-fit p-6">
          <UploadForm t={f} common={t.common} />
          {files.some((x) => x.is_demo) && <p className="mt-4 text-xs text-muted">{f.demoNote}</p>}
        </Card>
        {files.length === 0 ? (
          <EmptyState icon={<Icon name="file" className="size-7" />} title={f.emptyTitle} body={f.emptyBody} />
        ) : (
          <ul className="grid content-start gap-2">
            {files.map((file) => (
              <li key={file.id} className="flex items-center gap-4 rounded-2xl border border-line bg-white p-4">
                <span className="grid size-11 place-items-center rounded-xl bg-petal text-fuchsia-brand">
                  <Icon name={file.mime_type === "application/pdf" ? "file" : "studio"} className="size-5" />
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate font-medium text-ink" dir="ltr">{file.name}</p>
                  <p className="text-xs text-muted">{(file.size_bytes / 1024 / 1024).toFixed(2)} MB · {formatDate(file.created_at, locale)}</p>
                </div>
                {file.is_demo && <DemoBadge />}
              </li>
            ))}
          </ul>
        )}
      </div>
    </>
  );
}
