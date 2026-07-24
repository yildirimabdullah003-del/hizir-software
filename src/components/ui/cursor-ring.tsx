"use client";

import { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * İmleç halkası — masaüstünde imleci yay fiziğiyle takip eden ince premium
 * halka (Linear/Framer dili). Native imleç KALIR; bu yalnızca ölçülü bir
 * katman. İnteraktif öğe (a, button, [role=button], input) üzerinde büyür ve
 * hafifçe dolar. Dokunmatik/kaba imleçte ve reduced-motion'da hiç render
 * edilmez. Yalnızca public sitede (marketing layout) monte edilir.
 */
export function CursorRing() {
  const [enabled, setEnabled] = useState(false);
  const [active, setActive] = useState(false);
  const [visible, setVisible] = useState(false);

  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const sx = useSpring(x, { stiffness: 380, damping: 30, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 380, damping: 30, mass: 0.4 });

  useEffect(() => {
    const fine =
      window.matchMedia("(pointer: fine)").matches &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine) return;
    setEnabled(true);

    const INTERACTIVE = "a, button, [role='button'], input, textarea, select, label";
    function onMove(e: MouseEvent) {
      x.set(e.clientX);
      y.set(e.clientY);
      if (!visible) setVisible(true);
      const t = e.target as HTMLElement | null;
      setActive(!!t?.closest(INTERACTIVE));
    }
    function onLeave() {
      setVisible(false);
    }
    window.addEventListener("mousemove", onMove, { passive: true });
    document.addEventListener("mouseleave", onLeave);
    return () => {
      window.removeEventListener("mousemove", onMove);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, [x, y, visible]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[60] hidden lg:block"
      style={{ x: sx, y: sy }}
      animate={{ opacity: visible ? 1 : 0 }}
      transition={{ duration: 0.2 }}
    >
      <motion.div
        className="rounded-full border border-accent"
        animate={{
          width: active ? 44 : 26,
          height: active ? 44 : 26,
          x: active ? -22 : -13,
          y: active ? -22 : -13,
          backgroundColor: active
            ? "color-mix(in srgb, var(--color-accent) 10%, transparent)"
            : "color-mix(in srgb, var(--color-accent) 0%, transparent)",
          opacity: active ? 0.9 : 0.45,
        }}
        transition={{ type: "spring", stiffness: 300, damping: 22 }}
      />
    </motion.div>
  );
}
