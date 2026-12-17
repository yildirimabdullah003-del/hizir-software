import { Link } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

/**
 * v4.1 butonu: hap biçimi, gölge/parlama/ok yok.
 * - primary: Hızır yeşili — yalnızca ana eylem (ekranda bir kez).
 * - secondary: nötr gri hap (vurgu rengi taşımaz).
 * - night / night-secondary: koyu panelde (ana buton beyaz zemin, koyu yazı).
 * Metin fiil ile başlar ("Projenizi anlatın"). Form submit için `buttonClasses()`.
 */
export type ButtonVariant = "primary" | "secondary" | "night" | "night-secondary";

const VARIANTS: Record<ButtonVariant, string> = {
  primary: "bg-hizir text-paper hover:bg-hizir-deep",
  secondary: "bg-stone text-ink shadow-[inset_0_0_0_1px_var(--color-rule)] hover:bg-rule/60",
  night: "bg-night-ink text-ink hover:bg-paper",
  "night-secondary": "bg-coal text-night-ink shadow-[inset_0_0_0_1px_#3a3a37] hover:bg-[#2a2a27]",
};

export function buttonClasses(variant: ButtonVariant = "primary", className?: string) {
  return cn(
    "inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-6 text-[15px] font-medium transition-colors duration-150 disabled:pointer-events-none disabled:opacity-50",
    VARIANTS[variant],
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
