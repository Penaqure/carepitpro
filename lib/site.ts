// The real number, used for both calls and WhatsApp, e.g. "+971 50 123 4567".
// TODO: fill this in. While it is empty, `npm run dev` shows a placeholder so you can see the buttons,
// and the published website shows no number at all.
const phone = "";
const shownPhone = phone || (process.env.NODE_ENV === "development" ? "+971 50 000 0000" : "");

const url = (
  process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL && `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`) ||
  "http://localhost:3000"
).replace(/\/+$/, "");

/**
 * Business details shown across the website.
 * Anything left as an empty string stays hidden, so nothing unconfirmed is published.
 */
export const site = {
  name: "Carepit Pro",
  url,
  description:
    "Oil changes, minor mechanical and electrical work, ceramic polishing, graphene and borophene coatings, PPF, window tinting and car accessories in Mohamed Bin Zayed City, Abu Dhabi.",
  address: { area: "Mohamed Bin Zayed City", sector: "Sector 24", city: "Abu Dhabi", country: "United Arab Emirates" },

  // TODO: fill these in once the client confirms them.
  phone: shownPhone,
  whatsapp: shownPhone.replace(/\D/g, ""), // digits only with country code. Replace if WhatsApp uses another number.
  email: "info@carepitpro.com", // the main address, used across the website and sent to Google
  otherEmails: ["hayathrosh@carepitpro.com"], // also shown on the Contact page
  // "google" is the same hours in the format search engines read (24-hour clock).
  // e.g. { days: "Saturday to Thursday", time: "8 am to 9 pm", google: "Sa-Th 08:00-21:00" }
  hours: [] as { days: string; time: string; google: string }[],
  instagram: "", // full link

  // Replace with the exact Google Maps pin when it is available.
  mapQuery: "Mohamed Bin Zayed City Sector 24, Abu Dhabi",
};

export const mapLink = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.mapQuery)}`;
export const mapEmbed = `https://www.google.com/maps?q=${encodeURIComponent(site.mapQuery)}&output=embed`;
export const telLink = site.phone ? `tel:${site.phone.replace(/[^\d+]/g, "")}` : "";
export const whatsappTo = (message: string) =>
  site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : "";
export const whatsappLink = whatsappTo("Hello Carepit Pro, I would like to ask about a service for my car.");
