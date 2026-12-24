import { ImageResponse } from "next/og";
import { getTranslations } from "next-intl/server";
import { routing } from "@/i18n/routing";

export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

// v4 renkleri (docs/redesign-v4/DESIGN.md). Satori CSS custom property
// okuyamadığı için hardcode; globals.css ile senkron tutulmalı.
const PAPER = "#FFFFFF";
const INK = "#1D1D1F";
const GRAPHITE = "#5F5F5C";
const HIZIR = "#0F6B52";

export function generateStaticParams() {
  return routing.locales.map((locale) => ({ locale }));
}

type FontWeight = 500 | 600;

/**
 * Google Fonts'tan yalnızca görselde geçen glifleri içeren TTF alt kümesini
 * çeker (next/og deseni; Satori woff2 okuyamaz). Görsel build sırasında
 * statik üretilir. Ağ yoksa null döner ve Satori'nin varsayılan fontuna düşülür.
 */
async function loadGoogleFont(
  family: string,
  axes: string,
  text: string
): Promise<ArrayBuffer | null> {
  try {
    const url = `https://fonts.googleapis.com/css2?family=${family}:${axes}&text=${encodeURIComponent(text)}`;
    // Tarayıcı olmayan bir user-agent ile Google woff2 yerine truetype verir.
    const css = await (await fetch(url, { headers: { "User-Agent": "Mozilla/5.0" } })).text();
    const src = css.match(/src: url\((.+?)\) format\('(?:opentype|truetype)'\)/)?.[1];
    if (!src) return null;
    const res = await fetch(src);
    return res.ok ? await res.arrayBuffer() : null;
  } catch {
    return null;
  }
}

export default async function OpengraphImage({
  params,
}: {
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const [home, site] = await Promise.all([
    getTranslations({ locale, namespace: "v4.home.opening" }),
    getTranslations({ locale, namespace: "v4.common.site" }),
  ]);

  // Ana sayfanın açılış cümlesi, aynı satır kırılımlarıyla.
  const lines = home.raw("lines") as string[];
  const name = site("name");

  const [heading, grotesk] = await Promise.all([
    loadGoogleFont("Unbounded", "wght@600", lines.join(" ")),
    loadGoogleFont("Schibsted+Grotesk", "wght@500", name),
  ]);

  const fonts: { name: string; data: ArrayBuffer; weight: FontWeight; style: "normal" }[] = [];
  if (heading) fonts.push({ name: "Unbounded", data: heading, weight: 600, style: "normal" });
  if (grotesk) fonts.push({ name: "Schibsted Grotesk", data: grotesk, weight: 500, style: "normal" });

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "72px 80px",
          background: PAPER,
          color: INK,
        }}
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            fontFamily: heading ? "Unbounded" : "sans-serif",
            fontSize: 68,
            fontWeight: 600,
            lineHeight: 1.18,
            letterSpacing: "-0.045em",
          }}
        >
          {lines.map((line) => (
            <div key={line} style={{ display: "flex" }}>
              {line}
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 14,
            fontFamily: grotesk ? "Schibsted Grotesk" : "sans-serif",
            fontSize: 28,
            fontWeight: 500,
            color: GRAPHITE,
          }}
        >
          {/* Tek vurgu: Hızır yeşili kare. */}
          <div style={{ width: 16, height: 16, background: HIZIR }} />
          <div style={{ display: "flex", color: INK }}>{name}</div>
        </div>
      </div>
    ),
    { ...size, fonts: fonts.length > 0 ? fonts : undefined }
  );
}
