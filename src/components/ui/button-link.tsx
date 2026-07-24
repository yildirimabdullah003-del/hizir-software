"use client";

import { useRef, type MouseEvent } from "react";
import { motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import type { VariantProps } from "class-variance-authority";
import { Link } from "@/i18n/navigation";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const MotionLink = motion.create(Link);

/**
 * Buton görünümlü bağlantı. <Link><Button>...</Button></Link> deseni
 * <a> içinde <button> üretir — geçersiz HTML ve erişilebilirlik hatası.
 * Navigasyon amaçlı tüm "buton"lar bu bileşeni kullanmalı.
 *
 * MIKNATIS ETKİSİ: imleç yaklaşınca buton hafifçe imlece doğru çekilir
 * (Linear/Framer dili). Yay fiziğiyle yumuşak; imleç çıkınca yerine döner.
 * Yalnızca ince-imleçli (masaüstü) cihazlarda; dokunmatikte ve reduced-motion'da
 * devre dışı — o zaman sade hover/tap tepkisi kalır.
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
  const reduced = useReducedMotion();
  const ref = useRef<HTMLAnchorElement>(null);
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 260, damping: 18, mass: 0.5 });
  const y = useSpring(my, { stiffness: 260, damping: 18, mass: 0.5 });

  // .shine: hover'da soldan sağa geçen ışık süpürmesi (globals.css).
  const classes = cn(buttonVariants({ variant, size }), "shine", className);

  function onMove(e: MouseEvent<HTMLAnchorElement>) {
    if (reduced || !window.matchMedia("(pointer: fine)").matches) return;
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    // Merkeze göre imleç yönünde ~%22 çekim (sınırlı).
    mx.set(((e.clientX - (r.left + r.width / 2)) / r.width) * 22);
    my.set(((e.clientY - (r.top + r.height / 2)) / r.height) * 14);
  }
  function onLeave() {
    mx.set(0);
    my.set(0);
  }

  const common = {
    ref,
    className: classes,
    style: reduced ? undefined : { x, y },
    onMouseMove: onMove,
    onMouseLeave: onLeave,
    whileTap: reduced ? undefined : { scale: 0.96 },
    transition: { type: "spring", stiffness: 420, damping: 28 } as const,
  };

  // Sayfa içi çapa ve mailto bağlantıları locale-aware Link'ten geçmemeli.
  if (href.startsWith("#") || href.startsWith("mailto:")) {
    return (
      <motion.a href={href} {...common}>
        {children}
      </motion.a>
    );
  }

  return (
    <MotionLink href={href} {...common}>
      {children}
    </MotionLink>
  );
}
