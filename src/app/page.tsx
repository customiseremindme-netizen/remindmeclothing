import SiteShell from "@/components/layout/SiteShell";
import Hero from "@/components/sections/Hero";
import Marquee from "@/components/sections/Marquee";
import About from "@/components/sections/About";
import Founder from "@/components/sections/Founder";
import Process from "@/components/sections/Process";
import Products from "@/components/sections/Products";
import GuidesTeaser from "@/components/sections/GuidesTeaser";
import BrandingSupport from "@/components/sections/BrandingSupport";
import WhyUs from "@/components/sections/WhyUs";
import BigCta from "@/components/sections/BigCta";
import StructuredData from "@/components/StructuredData";

/** Home: a short overview. Detail lives on the guide, process and contact pages. */
/* The home page's own canonical; every other page sets its own through pageMeta(). */
export const metadata = { alternates: { canonical: "/" }, openGraph: { url: "/" } };

export default function HomePage() {
  return (
    <SiteShell preloader>
      <Hero />
      <Marquee />
      <About />
      <Founder />
      <Process />
      <Products />
      <GuidesTeaser />
      <BrandingSupport />
      <WhyUs />
      <BigCta />
      <StructuredData />
    </SiteShell>
  );
}
