import { getDictionary } from "@/i18n/server";
import { requireClient } from "@/lib/auth/session";
import { listProducts } from "@/lib/data";
import { removeProduct } from "@/lib/portal/actions";
import { Card, DemoBadge, EmptyState, PageHeader } from "@/components/ui";
import { Icon } from "@/components/ui/icons";
import { ProductForm } from "@/components/portal/forms";
import { formatMoney } from "@/lib/utils";

export default async function ProductsPage() {
  const { user } = await requireClient();
  const { t, locale } = await getDictionary();
  const p = t.portal.products;
  const products = await listProducts(user.organizationId);
  return (
    <>
      <PageHeader title={p.title} subtitle={p.subtitle} />
      <div className="grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        <div>
          {products.length === 0 ? (
            <EmptyState icon={<Icon name="box" className="size-7" />} title={p.emptyTitle} body={p.emptyBody} />
          ) : (
            <ul className="grid gap-4 sm:grid-cols-2">
              {products.map((pr, i) => (
                <li key={pr.id}>
                  <Card className="flex h-full flex-col p-0">
                    <div className={`relative grid aspect-[16/10] place-items-center rounded-t-(--radius-card) bg-gradient-to-br ${["from-petal to-blush", "from-mist to-petal", "from-[#e7efe9] to-petal"][i % 3]}`}>
                      <Icon name="box" className="size-10 text-fuchsia-brand/60" />
                      {pr.is_demo && <span className="absolute start-3 top-3"><DemoBadge /></span>}
                    </div>
                    <div className="flex flex-1 flex-col p-5">
                      <p className="text-xs text-muted">{pr.category}</p>
                      <h2 className="font-semibold text-ink">{pr.name}</h2>
                      {pr.description && <p className="mt-1 line-clamp-2 text-sm text-muted">{pr.description}</p>}
                      <div className="mt-auto flex items-center justify-between pt-4">
                        <span className="font-bold text-fuchsia-deep">{pr.price_sar !== null ? formatMoney(pr.price_sar, locale) : "—"}</span>
                        <div className="flex gap-1">
                          {pr.product_url && (
                            <a href={pr.product_url} target="_blank" rel="noopener noreferrer" className="grid size-9 place-items-center rounded-full text-muted hover:bg-petal hover:text-fuchsia-deep" aria-label={p.url}>
                              <Icon name="link" className="size-4" />
                            </a>
                          )}
                          <form action={removeProduct}>
                            <input type="hidden" name="id" value={pr.id} />
                            <button className="grid size-9 place-items-center rounded-full text-muted hover:bg-red-50 hover:text-err" aria-label={`${t.common.delete} ${pr.name}`}>
                              <Icon name="trash" className="size-4" />
                            </button>
                          </form>
                        </div>
                      </div>
                    </div>
                  </Card>
                </li>
              ))}
            </ul>
          )}
        </div>
        <Card className="h-fit p-6">
          <h2 className="mb-5 text-lg font-semibold text-ink">{p.add}</h2>
          <ProductForm t={p} common={t.common} />
        </Card>
      </div>
    </>
  );
}
