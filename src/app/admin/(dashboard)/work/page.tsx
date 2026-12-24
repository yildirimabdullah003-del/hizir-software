import type { Metadata } from "next";
import { requireRole } from "@/features/admin/auth/session";
import { listWorkForAdmin } from "@/features/admin/work/data";
import { WorkForm } from "./work-form";

export const metadata: Metadata = { title: "İşler" };

export default async function AdminWorkPage() {
  await requireRole("ADMIN");
  const items = await listWorkForAdmin();

  return (
    <div className="max-w-3xl">
      <h1 className="text-2xl font-semibold tracking-tight">İşler</h1>
      <p className="mt-1 text-sm text-muted-foreground">
        Sitedeki sıra buradaki sıradır. En üstteki iş ana sayfada büyük gösterilir, ilk üçü
        açılışta yer alır.
      </p>
      <WorkForm
        initial={items.map(({ work, visible }) => ({
          slug: work.slug,
          client: work.client,
          title: work.title.tr,
          kind: work.kind,
          cover: work.cover.src,
          domain: work.domain ?? "",
          visible,
          featured: work.featured,
          liveUrl: work.liveUrl?.href ?? "",
        }))}
      />
    </div>
  );
}
