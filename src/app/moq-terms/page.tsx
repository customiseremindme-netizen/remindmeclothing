import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import { MoqHighlights, MoqTable, OrderTimeline, TermsList } from "@/components/guides/MoqBlocks";
import GuideNext from "@/components/guides/GuideCta";
import BigCta from "@/components/sections/BigCta";
import Faq from "@/components/guides/Faq";
import { moq } from "@/data/guides";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "MOQ & Terms — Garment Manufacturer Tiruppur | Remind Me",
  "Minimum order quantities, sampling and production timelines, payment terms and order conditions for garment manufacturing with Remind Me, Tiruppur.",
  "/moq-terms",
);

export default function MoqPage() {
  return (
    <SiteShell>
      <PageHero overline={moq.overline} heading={moq.heading} intro={moq.intro} crumb="MOQ & Terms" path="/moq-terms" />

      <section data-nav-theme="light" aria-labelledby="moq-title" className="bg-canvas py-20 text-fg sm:py-28">
        <div className="container-x">
          <h2 id="moq-title" data-reveal="lines" className="heading-lg max-w-3xl">
            Minimum Order Quantities.
          </h2>
          <MoqHighlights />
          <div className="mt-10">
            <MoqTable />
          </div>
          <p className="mt-4 text-sm text-fg-muted">{moq.disclaimer}</p>
        </div>
      </section>

      <section data-nav-theme="light" aria-label="Order timeline" className="bg-canvas-2 py-20 text-fg sm:py-28">
        <div className="container-x max-w-4xl">
          <OrderTimeline />
        </div>
      </section>

      <section data-nav-theme="light" aria-label="Terms and conditions" className="bg-canvas py-20 text-fg sm:py-28">
        <div className="container-x max-w-5xl">
          <TermsList />
        </div>
      </section>

      <Faq />
      <GuideNext current="/moq-terms" />
      <BigCta />
    </SiteShell>
  );
}
