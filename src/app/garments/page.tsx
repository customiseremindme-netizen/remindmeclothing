import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import Overline from "@/components/ui/Overline";
import GarmentGrid from "@/components/guides/GarmentGrid";
import TeeAnatomy from "@/components/diagrams/TeeAnatomy";
import GuideNext from "@/components/guides/GuideCta";
import BigCta from "@/components/sections/BigCta";
import { garments } from "@/data/guides";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "T-shirts, Hoodies & Babywear We Make | Remind Me Clothing",
  "Knitted garments made in Tiruppur: T-shirts, oversized streetwear tees, polos, hoodies, sweatshirts, babywear, kidswear, joggers, sports jerseys and tanks.",
  "/garments",
);

export default function GarmentsPage() {
  return (
    <SiteShell>
      <PageHero overline={garments.overline} heading={garments.heading} intro={garments.intro} crumb="Garments" path="/garments" />

      <section data-nav-theme="light" aria-labelledby="styles-title" className="bg-canvas py-14 text-fg sm:py-28">
        <div className="container-x">
          <h2 id="styles-title" className="sr-only">
            Garment Styles We Make
          </h2>
          <GarmentGrid />
        </div>
      </section>

      <section data-nav-theme="light" aria-labelledby="anatomy-title" className="bg-canvas-2 py-20 text-fg sm:py-28">
        <div className="container-x">
          <Overline>{garments.anatomy.overline}</Overline>
          <h2 id="anatomy-title" data-reveal="lines" className="heading-lg mt-6 max-w-3xl">
            {garments.anatomy.heading}
          </h2>
          <p data-reveal="fade" className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted">
            {garments.anatomy.copy}
          </p>
          <div className="mt-14">
            <TeeAnatomy parts={garments.anatomy.parts} />
          </div>
        </div>
      </section>

      <GuideNext current="/garments" />
      <BigCta />
    </SiteShell>
  );
}
