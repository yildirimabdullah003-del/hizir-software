"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Bir demo sitenin giriş anının sessiz, döngülü kaydı.
 * - Önce sabit kapak (poster) yüklenir; video dosyası yalnızca ekrana girince iner.
 * - Aynı anda yalnızca bir video oynar: görünürlüğü en yüksek olan (≥ %50).
 * - prefers-reduced-motion veya veri tasarrufu açıksa video hiç yüklenmez, kapak kalır.
 * Video dekoratiftir (aria-hidden); anlamı kapak görselinin alt metni taşır.
 */

type Entry = { el: HTMLVideoElement; ratio: number; activate: () => void };
const registry = new Set<Entry>();
let current: Entry | null = null;

function pickActive() {
  let best: Entry | null = null;
  for (const e of registry) {
    if (e.ratio >= 0.5 && (!best || e.ratio > best.ratio)) best = e;
  }
  if (best === current) return;
  if (current) current.el.pause();
  current = best;
  if (best) {
    best.activate();
    void best.el.play().catch(() => {
      /* otomatik oynatma engellendiyse kapak kalır */
    });
  }
}

export function LoopVideo({
  src,
  poster,
  alt,
  width,
  height,
  sizes,
  priority = false,
  className,
}: {
  src: string;
  poster: string;
  alt: string;
  width: number;
  height: number;
  sizes: string;
  priority?: boolean;
  className?: string;
}) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [enabled, setEnabled] = useState(false); // hareket ve veri izni
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const saveData =
      (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData ===
      true;
    setEnabled(!reduce && !saveData);
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!enabled || !el) return;
    // Video dosyası yalnızca ilk kez seçildiğinde iner (src elle atanır ki play() hemen çalışsın).
    const entry: Entry = {
      el,
      ratio: 0,
      activate: () => {
        if (!el.getAttribute("src")) el.setAttribute("src", src);
      },
    };
    registry.add(entry);
    const io = new IntersectionObserver(
      ([e]) => {
        entry.ratio = e.isIntersecting ? e.intersectionRatio : 0;
        pickActive();
      },
      { threshold: [0, 0.25, 0.5, 0.75, 1] }
    );
    io.observe(el);
    return () => {
      io.disconnect();
      registry.delete(entry);
      if (current === entry) {
        current = null;
        pickActive();
      }
    };
  }, [enabled, src]);

  return (
    <div className={cn("relative overflow-hidden", className)} style={{ aspectRatio: `${width} / ${height}` }}>
      <Image src={poster} alt={alt} fill sizes={sizes} priority={priority} className="object-cover" />
      {enabled ? (
        <video
          ref={videoRef}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden="true"
          tabIndex={-1}
          onPlaying={() => setPlaying(true)}
          onPause={() => setPlaying(false)}
          className={cn(
            "absolute inset-0 h-full w-full object-cover transition-opacity duration-300",
            playing ? "opacity-100" : "opacity-0"
          )}
        />
      ) : null}
    </div>
  );
}
