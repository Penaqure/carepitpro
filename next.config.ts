import type { NextConfig } from "next";

// Without the real address, Google and link previews would be pointed at localhost.
const address = process.env.NEXT_PUBLIC_SITE_URL || process.env.VERCEL_PROJECT_PRODUCTION_URL;
if (process.env.NODE_ENV === "production" && (!address || address.includes("example.com")))
  console.warn("\n⚠ NEXT_PUBLIC_SITE_URL is not set. Set it to the real website address before you publish, or search engines will get the wrong links.\n");

const config: NextConfig = {
  images: { formats: ["image/avif", "image/webp"] },
  poweredByHeader: false,
  async headers() {
    return [{
      source: "/:path*",
      headers: [
        { key: "X-Content-Type-Options", value: "nosniff" },
        { key: "X-Frame-Options", value: "SAMEORIGIN" },
        { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
      ],
    }];
  },
};
export default config;
