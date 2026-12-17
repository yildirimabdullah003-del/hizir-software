import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * v4 butonu: 2px köşe, gölge/parlama/ok yok. Birincil = Hızır yeşili dolgu,
 * ikincil = siyah çerçeve. Metin fiil ile başlar ("Projenizi anlatın").
 * Form submit butonları için `buttonClasses()` kullanılır.
 */
export type ButtonVariant = "primary" | "secondary";

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(
    "inline-flex h-12 items-center justify-center whitespace-nowrap rounded-xs px-5 text-[15px] font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50",
    variant === "primary"
      ? "bg-hizir text-paper hover:bg-ink"
      : "border border-ink bg-transparent text-ink hover:bg-ink hover:text-paper",
    className
  );
}

export function Button({
  href,
  variant = "primary",
  className,
  children,
  external = false,
}: {
  href: string;
  variant?: ButtonVariant;
  className?: string;
  children: React.ReactNode;
  /** Site dışı bağlantı (yeni sekmede açılır). */
  external?: boolean;
}) {
  const classes = buttonClasses(variant, className);

  if (external) {
    return (
      <a href={href} className={classes} target="_blank" rel="noopener noreferrer">
        {children}
      </a>
    );
  }

  // Sayfa içi çapa, mailto ve tel bağlantıları locale-aware Link'ten geçmez.
  if (/^(#|mailto:|tel:)/.test(href)) {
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
