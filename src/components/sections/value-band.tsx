"use client";

import { motion } from "framer-motion";
import { ShieldCheck, RefreshCw, LayoutGrid, Languages } from "lucide-react";
import { Reveal } from "@/components/motion/reveal";

/**
 * Değer şeridi — hero'dan sonra ince bir güven bandı. Sahte metrik/rakam YOK
 * (dürüstlük ilkesi); yalnızca gerçek, doğrulanabilir farklar. Görünürken
 * sırayla belirir, ikonlar tek seferlik mikro jest yapar. Bölümler arası
 * ritmi kırmadan "bu ciddi bir ürün" hissini pekiştirir.
 */

type Item = {
  icon: typeof ShieldCheck;
  value: string;
  label: string;
  gesture: { rotate?: number[]; scale?: number[]; y?: number[] };
};

const ITEMS: Item[] = [
  { icon: ShieldCheck, value: "Sözleşme yok", label: "dilediğinde iptal", gesture: { scale: [1, 1.15, 1] } },
  { icon: RefreshCw, value: "Saniyeler", label: "içinde güncelleme", gesture: { rotate: [0, 180] } },
  { icon: LayoutGrid, value: "Tek panel", label: "QR · Web · POS", gesture: { scale: [1, 0.85, 1.08, 1] } },
  { icon: Languages, value: "TR & EN", label: "çok dilli", gesture: { y: [0, -4, 0] } },
];

export function ValueBand() {
  return (
    <section className="border-y border-border bg-surface/60">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <ul className="grid grid-cols-2 gap-x-6 gap-y-8 sm:grid-cols-4">
          {ITEMS.map((item, i) => (
            <Reveal key={item.value} delay={i * 0.08}>
              <li className="flex items-center gap-3">
                <motion.span
                  className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-accent/10 text-accent"
                  initial={false}
                  whileInView={{ transition: { duration: 0.6 } }}
                >
                  <motion.span
                    className="flex"
                    initial={{ opacity: 0.6 }}
                    whileInView={item.gesture}
                    viewport={{ once: true }}
                    transition={{ duration: 0.7, delay: i * 0.08 + 0.2, ease: [0.22, 1, 0.36, 1] }}
                  >
                    <item.icon className="h-5 w-5" aria-hidden="true" />
                  </motion.span>
                </motion.span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold tracking-tight sm:text-base">
                    {item.value}
                  </p>
                  <p className="truncate text-xs text-muted-foreground">{item.label}</p>
                </div>
              </li>
            </Reveal>
          ))}
        </ul>
      </div>
    </section>
  );
}
