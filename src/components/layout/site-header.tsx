"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/layout/logo-mark";
import { Container } from "@/components/site/container";
import { buttonClasses } from "@/components/site/button";

/**
 * v4 site başlığı: düz beyaz bar, altta tek ince çizgi. Logo, dört bağlantı,
 * TR/EN ve tek birincil eylem. Cam efekti, gölge, ilerleme çizgisi yok.
 * Mobilde tam ekran sade menü (Esc ile kapanır, odak tetikleyiciye döner).
 */
export function SiteHeader() {
  const t = useTranslations("v4.common.nav");
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Rota değiştiğinde mobil menüyü kapat.
  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  // Menü açıkken arka plan kaydırmasını kilitle.
  useEffect(() => {
    if (!menuOpen) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Menü açıkken arkadaki içerik odak alamasın (Tab menünün dışına kaçmasın).
  useEffect(() => {
    if (!menuOpen) return;
    const behind = Array.from(
      document.querySelectorAll<HTMLElement>("main, footer, [data-behind-menu]")
    );
    behind.forEach((el) => el.setAttribute("inert", ""));
    return () => behind.forEach((el) => el.removeAttribute("inert"));
  }, [menuOpen]);

  // Esc ile kapat, odağı tetikleyici düğmeye geri ver.
  useEffect(() => {
    if (!menuOpen) return;
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-50 w-full border-b border-rule bg-paper">
      <a
        href="#icerik"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[60] focus:bg-paper focus:px-3 focus:py-2"
      >
        {t("skipToContent")}
      </a>
      <Container className="flex h-16 items-center justify-between gap-6">
        <Link
          href="/"
          aria-label={t("home")}
          className="flex shrink-0 items-center gap-2.5"
        >
          <LogoMark size={28} />
          <span className="text-[15px] font-medium text-ink">HIZIR Software</span>
        </Link>

        <nav aria-label={t("mainNav")} className="hidden items-center gap-8 lg:flex">
          {siteConfig.navItems.map((item) => {
            const isActive = isActivePath(pathname, item.href);
            return (
              <Link
                key={item.key}
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "text-[15px] underline-offset-[0.35em] transition-colors duration-150 hover:text-ink",
                  isActive
                    ? "text-ink underline decoration-hizir decoration-1"
                    : "text-graphite"
                )}
              >
                {t(item.key)}
              </Link>
            );
          })}
        </nav>

        <div className="flex items-center gap-5">
          <div className="hidden lg:flex">
            <LanguageSwitcher />
          </div>
          <Link
            href="/iletisim"
            className={buttonClasses("primary", "hidden h-10 px-4 text-sm lg:inline-flex")}
          >
            {t("cta")}
          </Link>

          <button
            ref={menuButtonRef}
            type="button"
            className="-mr-2 inline-flex h-10 w-10 items-center justify-center text-ink lg:hidden"
            aria-expanded={menuOpen}
            aria-controls={menuOpen ? "mobile-nav" : undefined}
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
            <span className="sr-only">{menuOpen ? t("closeMenu") : t("openMenu")}</span>
          </button>
        </div>
      </Container>

      {menuOpen ? <MobileNav pathname={pathname} /> : null}
    </header>
  );
}

/** "/calismalar/varol-bayi-portali" gibi alt yollarda da üst bağlantı etkin görünür. */
function isActivePath(pathname: string, href: string) {
  return pathname === href || pathname.startsWith(`${href}/`);
}

function LanguageSwitcher() {
  const t = useTranslations("v4.common.nav");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div role="group" aria-label={t("languageSwitcher")} className="flex items-center gap-3">
      {routing.locales.map((loc) => (
        <button
          key={loc}
          type="button"
          lang={loc}
          aria-pressed={locale === loc}
          onClick={() => router.replace(pathname, { locale: loc as Locale })}
          className={cn(
            "inline-flex min-h-11 min-w-11 items-center justify-center text-sm transition-colors duration-150 lg:min-h-0 lg:min-w-0",
            locale === loc ? "text-ink underline decoration-hizir underline-offset-[0.35em]" : "text-graphite hover:text-ink"
          )}
        >
          {loc === "tr" ? "TR" : "EN"}
        </button>
      ))}
    </div>
  );
}

function MobileNav({ pathname }: { pathname: string }) {
  const t = useTranslations("v4.common.nav");

  return (
    <nav
      id="mobile-nav"
      aria-label={t("mainNav")}
      className="fixed inset-x-0 bottom-0 top-16 z-40 overflow-y-auto bg-paper lg:hidden"
    >
      <Container className="flex flex-col py-6">
        {siteConfig.navItems.map((item) => {
          const isActive = isActivePath(pathname, item.href);
          return (
            <Link
              key={item.key}
              href={item.href}
              aria-current={isActive ? "page" : undefined}
              className={cn(
                "border-b border-rule py-4 font-display text-title",
                isActive ? "text-hizir" : "text-ink"
              )}
            >
              {t(item.key)}
            </Link>
          );
        })}
        <div className="mt-8 flex flex-col gap-6">
          <Link href="/iletisim" className={buttonClasses("primary")}>
            {t("cta")}
          </Link>
          <LanguageSwitcher />
        </div>
      </Container>
    </nav>
  );
}
