"use client";

import type { VariantProps } from "class-variance-authority";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * Buton görünümlü bağlantı. <Link><Button>...</Button></Link> deseni
 * <a> içinde <button> üretir — geçersiz HTML ve erişilebilirlik hatası.
 * Navigasyon amaçlı tüm "buton"lar bu bileşeni kullanmalı.
 */
export function ButtonLink({
  href,
  variant,
  size,
  className,
  children,
}: {
  href: string;
  className?: string;
  children: React.ReactNode;
} & VariantProps<typeof buttonVariants>) {
  const classes = cn(buttonVariants({ variant, size }), className);

  // Sayfa içi çapa ve mailto bağlantıları locale-aware Link'ten geçmemeli.
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
