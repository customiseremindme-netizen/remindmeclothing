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
import { pageMeta } from "@/lib/meta";
import { site } from "@/config/site";

/** Home: a short overview. Detail lives on the guide, process and contact pages. */
/* Built with pageMeta() like every other page, so the home page keeps its share image. */
export const metadata = pageMeta(site.seo.title, site.seo.description, "/");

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
    </SiteShell>
  );
}
