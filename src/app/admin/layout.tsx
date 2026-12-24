import type { Metadata, Viewport } from "next";
import { Schibsted_Grotesk } from "next/font/google";
import "../globals.css";

const grotesk = Schibsted_Grotesk({
  subsets: ["latin", "latin-ext"],
  variable: "--font-grotesk",
  display: "swap",
});

/**
 * Admin panelin kök layout'u — [locale] segmentinin DIŞINDA, ayrı bir
 * uygulama yüzeyi. Panel arayüzü tek dildir (Türkçe).
 * Arama motorlarına kapalıdır.
 */
export const metadata: Metadata = {
  title: {
    default: "Yönetim paneli, HIZIR Software",
    template: "%s, HIZIR yönetim",
  },
  robots: { index: false, follow: false },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
};

export default function AdminRootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="tr" className={grotesk.variable} suppressHydrationWarning>
      <body className="bg-surface text-foreground antialiased">{children}</body>
    </html>
  );
}
