import type { MetadataRoute } from "next";
import { guides } from "@/lib/guides";
import { services } from "@/lib/services";
import { site } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "", "/services", ...services.map((s) => `/services/${s.slug}`),
    "/accessories", "/guides", ...guides.map((g) => `/guides/${g.slug}`),
    "/about", "/faq", "/contact", "/privacy",
  ].map((p) => ({ url: site.url + p }));
}
