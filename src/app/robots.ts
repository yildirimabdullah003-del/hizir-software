import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

export default function robots(): MetadataRoute.Robots {
  return {
    // Yönetim paneli ve API taranmaz (panel ayrıca noindex meta taşır).
    rules: { userAgent: "*", allow: "/", disallow: ["/admin", "/api"] },
    sitemap: `${siteConfig.url}/sitemap.xml`,
  };
}
