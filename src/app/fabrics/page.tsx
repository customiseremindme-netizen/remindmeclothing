import { Check } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import Materials from "@/components/sections/Materials";
import GsmChart from "@/components/guides/GsmChart";
import FabricCards from "@/components/guides/FabricCards";
import GuideNext from "@/components/guides/GuideCta";
import BigCta from "@/components/sections/BigCta";
import { fabrics } from "@/data/guides";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Knit Fabrics & GSM Guide",
  "Knit fabrics for garment manufacturing — single jersey, interlock, rib, pique, French terry, fleece and dri-fit — with typical GSM ranges and uses.",
  "/fabrics",
);

export default function FabricsPage() {
  return (
    <SiteShell>
      <PageHero overline={fabrics.overline} heading={fabrics.heading} intro={fabrics.intro} crumb="Fabrics" path="/fabrics" />
      <Materials />

      <section data-nav-theme="light" aria-labelledby="gsm-title" className="bg-canvas py-20 text-fg sm:py-28">
        <div className="container-x">
          <h2 id="gsm-title" data-reveal="lines" className="heading-lg max-w-3xl">
            Weight, Feel and Use at a Glance.
          </h2>
          <div className="mt-12">
            <GsmChart />
          </div>
          <div className="mt-16">
            <FabricCards />
          </div>
          <div data-reveal="fade" className="mt-16 rounded-sm border border-line bg-canvas-2 p-6 sm:p-8">
            <h3 className="text-lg font-semibold tracking-tight">{fabrics.options.title}</h3>
            <ul className="mt-5 grid gap-x-8 gap-y-3 sm:grid-cols-2 lg:grid-cols-3">
              {fabrics.options.items.map((o) => (
                <li key={o} className="flex items-center gap-3 text-[15px]">
                  <Check size={16} className="shrink-0 text-accent" aria-hidden="true" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <GuideNext current="/fabrics" />
      <BigCta />
    </SiteShell>
  );
}
