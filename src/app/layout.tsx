import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Manrope } from "next/font/google";
import "./globals.css";
import { site } from "@/config/site";
import { themeInitScript } from "@/lib/theme-script";
import { ogImage } from "@/lib/meta";

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-manrope",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["italic"],
  variable: "--font-cormorant",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: site.seo.title,
  description: site.seo.description,
  keywords: [...site.seo.keywords],
  applicationName: site.name,
  openGraph: {
    type: "website",
    siteName: site.legalName,
    title: site.seo.title,
    description: site.seo.description,
    locale: "en_IN",
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.seo.title,
    description: site.seo.description,
    images: [ogImage],
  },
  robots: { index: true, follow: true },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#E8EBF0",
  width: "device-width",
  initialScale: 1,
};

/*
 * Runs before paint: enables reveal start-states only when motion is allowed.
 * If the site's scripts haven't started after 6 seconds (lost connection), the page shows itself without them.
 */
const motionScript = `try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches)document.documentElement.classList.add('motion-ok')}catch(e){}try{if(sessionStorage.getItem('rm-preloaded'))document.documentElement.dataset.skipPreloader='1'}catch(e){}setTimeout(function(){var h=document.documentElement;if(!h.dataset.motionReady){h.classList.remove('motion-ok');h.dataset.skipPreloader='1'}},6000)`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${manrope.variable} ${cormorant.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript + motionScript }} />
        <noscript>
          <style>{`[data-preloader]{display:none!important}`}</style>
        </noscript>
      </head>
      <body>{children}</body>
    </html>
  );
}
