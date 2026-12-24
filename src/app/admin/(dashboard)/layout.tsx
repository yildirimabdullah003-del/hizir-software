import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { LogoMark } from "@/components/layout/logo-mark";
import { siteConfig } from "@/config/site";
import { logout } from "@/features/admin/auth/actions";
import { requireSession } from "@/features/admin/auth/session";
import { initials } from "@/features/admin/format";
import { isPreviewMode, PREVIEW_STATS } from "@/features/admin/preview";
import { prisma } from "@/lib/prisma";
import { SidebarNav } from "./sidebar-nav";

// Oturum kontrolü her istekte yapılır; bu segment statik üretilemez.
export const dynamic = "force-dynamic";

const ROLE_LABELS: Record<string, string> = {
  OWNER: "Sahip",
  ADMIN: "Yönetici",
  EDITOR: "Editör",
};

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const auth = await requireSession();

  // Menüdeki "Mesajlar" rozeti için okunmamış (NEW) mesaj sayısı. DB'ye
  // ulaşılamazsa rozet gösterilmez; panel çökmez. Önizlemede demo sayı.
  let newSubmissions = 0;
  if (isPreviewMode()) {
    newSubmissions = PREVIEW_STATS.newSubmissions;
  } else {
    try {
      newSubmissions = await prisma.contactSubmission.count({ where: { status: "NEW" } });
    } catch {
      newSubmissions = 0;
    }
  }

  return (
    <div className="min-h-screen bg-surface lg:flex">
      {/* Telefonda üstte yatay menü, geniş ekranda solda sabit menü */}
      <aside className="sticky top-0 z-20 flex flex-col border-b border-border bg-background lg:h-screen lg:w-60 lg:shrink-0 lg:border-r lg:border-b-0">
        <div className="flex items-center gap-2.5 px-4 pt-3 pb-1 lg:px-5 lg:pt-5 lg:pb-3">
          <LogoMark size={32} />
          <Link href="/admin" className="flex-1 text-sm font-semibold">
            HIZIR Software
          </Link>
          <a
            href={siteConfig.url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Siteyi görüntüle"
            title="Siteyi görüntüle"
            className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
          >
            <ExternalLink className="size-4" aria-hidden="true" />
          </a>
          <LogoutButton className="lg:hidden" />
        </div>

        <SidebarNav newSubmissions={newSubmissions} canManage={auth.role !== "EDITOR"} />

        <div className="hidden items-center gap-3 border-t border-border p-4 lg:flex">
          <span
            className="flex size-9 shrink-0 items-center justify-center rounded-full bg-muted text-xs font-semibold"
            aria-hidden="true"
          >
            {initials(auth.name)}
          </span>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-medium">{auth.name || "Yönetici"}</p>
            <p className="truncate text-xs text-muted-foreground">
              {ROLE_LABELS[auth.role] ?? auth.role}
            </p>
          </div>
          <LogoutButton />
        </div>
      </aside>

      <main className="min-w-0 flex-1">
        {isPreviewMode() ? (
          <p className="border-b border-border bg-muted px-4 py-2.5 text-center text-xs text-warning">
            Önizleme modu: veriler örnektir, değişiklikler kaydedilmez.
          </p>
        ) : null}
        <div className="mx-auto max-w-6xl px-4 py-6 sm:px-8 sm:py-10">{children}</div>
      </main>
    </div>
  );
}

function LogoutButton({ className }: { className?: string }) {
  return (
    <form action={logout} className={className}>
      <button
        type="submit"
        aria-label="Çıkış yap"
        title="Çıkış yap"
        className="flex size-9 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
      >
        <LogOut className="size-4" aria-hidden="true" />
      </button>
    </form>
  );
}
