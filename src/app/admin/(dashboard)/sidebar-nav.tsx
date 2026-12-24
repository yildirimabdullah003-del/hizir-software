"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GalleryHorizontalEnd,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Settings,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Panel menüsü: telefonda yana kayan tek satır, geniş ekranda dikey liste.
 * Yalnızca sitede gerçekten karşılığı olan bölümler burada durur.
 */
export function SidebarNav({
  newSubmissions,
  canManage,
}: {
  newSubmissions: number;
  /** Editör yalnızca mesaj, medya ve kendi hesabını görür. */
  canManage: boolean;
}) {
  const pathname = usePathname();
  const navRef = useRef<HTMLElement>(null);

  // Telefonda açık bölüm menünün görünen kısmına kaydırılır.
  useEffect(() => {
    const nav = navRef.current;
    const current = nav?.querySelector<HTMLElement>("[aria-current]");
    if (nav && current) nav.scrollLeft = current.offsetLeft - nav.clientWidth / 3;
  }, [pathname]);

  const items = [
    { href: "/admin", label: "Genel bakış", icon: LayoutDashboard },
    { href: "/admin/submissions", label: "Mesajlar", icon: Inbox, badge: newSubmissions },
    { href: "/admin/work", label: "İşler", icon: GalleryHorizontalEnd, manage: true },
    { href: "/admin/media", label: "Medya", icon: ImageIcon },
    { href: "/admin/settings", label: "İletişim bilgileri", icon: Settings, manage: true },
    { href: "/admin/users", label: "Kullanıcılar", icon: Users, manage: true },
    { href: "/admin/account", label: "Hesabım", icon: KeyRound },
  ].filter((item) => canManage || !item.manage);

  return (
    <nav
      ref={navRef}
      aria-label="Panel menüsü"
      // Sağ kenarın solması menünün devam ettiğini gösterir.
      className="overflow-x-auto [mask-image:linear-gradient(to_right,black_85%,transparent)] px-3 py-2 pr-12 lg:flex-1 lg:[mask-image:none] lg:pr-3"
    >
      <ul className="flex gap-1 lg:flex-col">
        {items.map((item) => {
          const active =
            item.href === "/admin"
              ? pathname === "/admin"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <li key={item.href} className="shrink-0">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm whitespace-nowrap transition-colors",
                  active
                    ? "bg-muted font-medium text-foreground"
                    : "text-muted-foreground hover:bg-muted/60 hover:text-foreground"
                )}
              >
                <item.icon className="size-4 shrink-0" aria-hidden="true" />
                <span className="flex-1">{item.label}</span>
                {item.badge ? (
                  <span className="min-w-5 rounded-full bg-accent px-1.5 text-center text-xs leading-5 font-semibold text-accent-foreground">
                    {item.badge}
                    <span className="sr-only"> yeni</span>
                  </span>
                ) : null}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
