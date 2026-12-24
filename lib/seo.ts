import type { Metadata } from "next";
import { appearance, workshop } from "./content";
import { site } from "./site";

const shareImage = { url: "/images/share-card.jpg", width: 1200, height: 630, alt: "Carepit Pro. Drive better, drive protected." };

/** Title, description, canonical address and link preview for one page. */
export function pageMeta({ title, description, path, type = "website" }: { title: string; description: string; path: string; type?: "website" | "article" }): Metadata {
  const full = path === "/" ? title : `${title} | ${site.name}`;
  return {
    title: { absolute: full },
    description,
    alternates: { canonical: path },
    openGraph: { title: full, description, url: path, type, siteName: site.name, locale: "en_AE", images: [shareImage] },
    twitter: { card: "summary_large_image", title: full, description, images: [shareImage] },
  };
}

const businessId = `${site.url}/#business`;
export const businessRef = { "@id": businessId };

/** Who and where the business is. Fields appear once they are filled in in lib/site.ts. */
export const businessData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "AutoRepair", "@id": businessId, name: site.name, description: site.description, url: site.url,
      logo: `${site.url}/icon-512.png`, image: `${site.url}${shareImage.url}`,
      address: { "@type": "PostalAddress", streetAddress: `${site.address.sector}, ${site.address.area}`, addressLocality: site.address.city, addressRegion: site.address.city, addressCountry: "AE" },
      areaServed: { "@type": "City", name: site.address.city },
      makesOffer: [...workshop, ...appearance].map((s) => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.name, url: `${site.url}/services/${s.slug}` } })),
      ...(site.phone && { telephone: site.phone }),
      ...(site.email && { email: site.email }),
      ...(site.instagram && { sameAs: [site.instagram] }),
      ...(site.hours.length && { openingHours: site.hours.map((h) => h.google) }),
    },
    { "@type": "WebSite", "@id": `${site.url}/#website`, name: site.name, url: site.url, inLanguage: "en", publisher: businessRef },
  ],
};

export const breadcrumbs = (trail: [name: string, path: string][]) => ({
  "@type": "BreadcrumbList",
  itemListElement: trail.map(([name, path], i) => ({ "@type": "ListItem", position: i + 1, name, item: site.url + path })),
});
