import type { NextConfig } from "next";

/**
 * Content-Security-Policy: the site loads everything from its own origin
 * (fonts are self-hosted by next/font, images and SVGs live in /public), so
 * scripts, styles, images, fonts and network requests are limited to 'self'.
 * Injected scripts from other sites can't load, and nothing can send data
 * to another server. Inline scripts stay allowed for Next.js and the
 * theme script; 'unsafe-eval' is only needed by the development server.
 * If you add a third-party service later (analytics, maps, chat), add its
 * domain to the matching directive here.
 */
const isDev = process.env.NODE_ENV === "development";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self'",
  "media-src 'self'",
  "worker-src 'self' blob:",
  "manifest-src 'self'",
  "frame-src https://maps.google.com https://www.google.com", // Google Maps embed on /contact
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

/** Security headers sent with every page. */
const securityHeaders = [
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains; preload" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=(), interest-cohort=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
];

const nextConfig: NextConfig = {
  images: {
    formats: ["image/avif", "image/webp"],
    qualities: [75, 85, 90],
  },
  poweredByHeader: false,
  /**
   * Common addresses from the old WordPress / WooCommerce site, sent permanently
   * to the nearest new page so old Google results and links don't end on a 404.
   * Add any other old paths here (old path → new page).
   */
  async redirects() {
    return [
      { source: "/about-us", destination: "/#about", permanent: true },
      { source: "/about", destination: "/#about", permanent: true },
      { source: "/contact-us", destination: "/contact", permanent: true },
      { source: "/shop/:path*", destination: "/garments", permanent: true },
      { source: "/products", destination: "/garments", permanent: true },
      { source: "/product/:path*", destination: "/garments", permanent: true },
      { source: "/product-category/:path*", destination: "/garments", permanent: true },
      { source: "/cart", destination: "/", permanent: true },
      { source: "/checkout/:path*", destination: "/", permanent: true },
      { source: "/my-account/:path*", destination: "/", permanent: true },
    ];
  },
  async headers() {
    return [
      { source: "/:path*", headers: securityHeaders },
      // The admin dashboard is private: never indexed or cached
      {
        source: "/admin/:path*",
        headers: [
          { key: "X-Robots-Tag", value: "noindex, nofollow" },
          { key: "Cache-Control", value: "private, no-store" },
        ],
      },
    ];
  },
};

export default nextConfig;
