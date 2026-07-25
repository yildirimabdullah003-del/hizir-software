"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import { Menu, X, ArrowRight } from "lucide-react";
import { useLocale, useTranslations } from "next-intl";
import { Link, usePathname, useRouter } from "@/i18n/navigation";
import { routing, type Locale } from "@/i18n/routing";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/utils";
import { LogoMark } from "@/components/layout/logo-mark";

/**
 * Site başlığı — YÜZEN CAM ADA (floating glass island). Kenara yapışık düz
 * bar yerine üstten ayrık, yuvarlatılmış cam bir ada: H-marka rozeti +
 * navigasyon + belirgin CTA. Adanın alt kenarında scroll ilerlemesini gösteren
 * ince accent hattı (imza öğe). Scroll'da cam yoğunlaşır ve ada hafif daralır.
 * Mobilde sade bar + tam ekran menü.
 */
export function SiteHeader() {
  const t = useTranslations();
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);

  // Sayfa okuma ilerlemesi — adanın alt hattı bununla dolar (imza öğe).
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  useEffect(() => {
    let raf = 0;
    function measure() {
      setScrolled(window.scrollY > 8);
    }
    function onScroll() {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(measure);
    }
    measure();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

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
    <header className="sticky top-0 z-50 w-full">
      {/* Dış kutu: üstten boşluk verir → ada "yüzer". Blur AYRI katmanda değil,
          doğrudan adada; mobil menü ada DIŞINDA (fixed) olduğundan containing
          block sorunu oluşmaz. */}
      <div className="mx-auto max-w-6xl px-3 pt-3 sm:px-4">
        <div
          className={cn(
            "relative flex items-center justify-between gap-2 rounded-2xl border px-3 backdrop-blur-xl transition-[height,background-color,border-color,box-shadow] duration-base ease-out-soft sm:px-4",
            scrolled
              ? "h-14 border-border bg-background/80 shadow-lifted"
              : "h-16 border-border/60 bg-background/50 shadow-soft"
          )}
        >
          {/* Marka: H rozeti + wordmark */}
          <Link
            href="/"
            className="group flex shrink-0 items-center gap-2.5 rounded-lg pr-2 transition-opacity duration-fast hover:opacity-90"
          >
            <motion.span
              whileHover={{ rotate: -6, scale: 1.05 }}
              transition={{ type: "spring", stiffness: 380, damping: 18 }}
              className="flex shadow-[0_4px_14px_-4px_rgba(5,5,10,0.5)]"
              style={{ borderRadius: 11 }}
            >
              <LogoMark size={32} />
            </motion.span>
            <span className="text-[15px] font-semibold tracking-tight">
              HIZIR <span className="text-muted-foreground">Software</span>
            </span>
          </Link>

          <DesktopNav pathname={pathname} />

          <div className="flex items-center gap-2">
            <div className="hidden md:flex">
              <LanguageSwitcher />
            </div>
            {/* Belirgin CTA — premium şirket sitesi imzası */}
            <Link
              href="/iletisim"
              className="shine group hidden items-center gap-1.5 rounded-full bg-accent px-4 py-2 text-sm font-medium text-white shadow-[0_4px_16px_-4px_color-mix(in_srgb,var(--color-accent)_60%,transparent)] transition-[transform,box-shadow] duration-fast hover:-translate-y-0.5 md:inline-flex"
            >
              {t("home.hero.primaryCta")}
              <ArrowRight
                className="h-3.5 w-3.5 transition-transform duration-fast group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>

            <button
              ref={menuButtonRef}
              type="button"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-foreground transition-colors duration-fast hover:bg-muted md:hidden"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              onClick={() => setMenuOpen((open) => !open)}
            >
              <motion.span
                initial={false}
                animate={{ rotate: menuOpen ? 90 : 0 }}
                className="flex"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" aria-hidden="true" />
                ) : (
                  <Menu className="h-5 w-5" aria-hidden="true" />
                )}
              </motion.span>
              <span className="sr-only">
                {menuOpen ? t("nav.closeMenu") : t("nav.openMenu")}
              </span>
            </button>
          </div>

          {/* İmza: adanın alt kenarında scroll ilerleme hattı */}
          <motion.span
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-4 bottom-0 h-px origin-left rounded-full bg-accent/70"
            style={{ scaleX: progress }}
          />
        </div>
      </div>

      <AnimatePresence>{menuOpen && <MobileNav pathname={pathname} />}</AnimatePresence>
    </header>
  );
}

function DesktopNav({ pathname }: { pathname: string }) {
  const t = useTranslations();

  return (
    <nav aria-label={t("nav.mainNav")} className="hidden items-center gap-1 md:flex">
      {siteConfig.navItems.map((item) => {
        const isActive = pathname === item.href;
        return (
          <Link
            key={item.key}
            href={item.href}
            aria-current={isActive ? "page" : undefined}
            className={cn(
              "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-fast",
              isActive
                ? "text-foreground"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            {isActive ? (
              <motion.span
                layoutId="nav-active-pill"
                className="absolute inset-0 rounded-full bg-muted"
                transition={{ type: "spring", stiffness: 380, damping: 32 }}
              />
            ) : null}
            <span className="relative z-10">{t(`nav.${item.key}`)}</span>
          </Link>
        );
      })}
    </nav>
  );
}

function LanguageSwitcher() {
  const t = useTranslations();
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      role="group"
      aria-label={t("nav.languageSwitcher")}
      className="flex items-center gap-0.5 rounded-full border border-border p-0.5"
    >
      {routing.locales.map((loc) => (
        <motion.button
          key={loc}
          type="button"
          aria-pressed={locale === loc}
          onClick={() => router.replace(pathname, { locale: loc as Locale })}
          whileTap={{ scale: 0.92 }}
          className={cn(
            "rounded-full px-2.5 py-1 text-xs font-semibold uppercase tracking-wide transition-colors duration-fast",
            locale === loc
              ? "bg-foreground text-background"
              : "text-muted-foreground hover:text-foreground"
          )}
        >
          {loc}
        </motion.button>
      ))}
    </div>
  );
}

function MobileNav({ pathname }: { pathname: string }) {
  const t = useTranslations();

  return (
    <motion.nav
      id="mobile-nav"
      aria-label={t("nav.mainNav")}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
      className="fixed inset-0 top-[76px] z-40 border-t border-border bg-background/98 backdrop-blur-xl md:hidden"
    >
      <div className="flex h-full flex-col gap-1 overflow-y-auto px-6 py-8">
        {siteConfig.navItems.map((item, index) => {
          const isActive = pathname === item.href;
          return (
            <motion.div
              key={item.key}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Link
                href={item.href}
                aria-current={isActive ? "page" : undefined}
                className={cn(
                  "block rounded-md px-3 py-3.5 text-2xl font-semibold tracking-tight transition-colors duration-fast",
                  isActive
                    ? "text-accent"
                    : "text-foreground hover:text-accent"
                )}
              >
                {t(`nav.${item.key}`)}
              </Link>
            </motion.div>
          );
        })}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: siteConfig.navItems.length * 0.05 }}
          className="mt-6 flex flex-col gap-5 border-t border-border pt-6"
        >
          <Link
            href="/iletisim"
            className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3.5 text-base font-medium text-white"
          >
            {t("home.hero.primaryCta")}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <LanguageSwitcher />
        </motion.div>
      </div>
    </motion.nav>
  );
}
