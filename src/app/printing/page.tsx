import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import PrintMethods from "@/components/guides/PrintMethods";
import PrintMatrix from "@/components/guides/PrintMatrix";
import DecisionFlow from "@/components/guides/DecisionFlow";
import GuideNext from "@/components/guides/GuideCta";
import BigCta from "@/components/sections/BigCta";
import BrandingSupport from "@/components/sections/BrandingSupport";
import { printing } from "@/data/guides";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Garment Printing & Embroidery Options",
  "Screen printing, DTF, DTG, sublimation, embroidery, puff print, heat transfer and water-based printing for custom garments — compared side by side.",
  "/printing",
);

export default function PrintingPage() {
  return (
    <SiteShell>
      <PageHero overline={printing.overline} heading={printing.heading} intro={printing.intro} crumb="Printing" path="/printing" />

      <section data-nav-theme="light" aria-labelledby="methods-title" className="bg-canvas py-20 text-fg sm:py-28">
        <div className="container-x">
          <h2 id="methods-title" className="sr-only">
            Print Methods
          </h2>
          <PrintMethods />
        </div>
      </section>

      <section data-nav-theme="light" aria-labelledby="compare-title" className="bg-canvas-2 py-20 text-fg sm:py-28">
        <div className="container-x">
          <h2 id="compare-title" data-reveal="lines" className="heading-lg max-w-3xl">
            Compared Side by Side.
          </h2>
          <p data-reveal="fade" className="mt-6 max-w-xl text-base leading-relaxed text-fg-muted">
            Rated 1–5 for each quality. More dots means the method is stronger on that point.
          </p>
          <div className="mt-12">
            <PrintMatrix />
          </div>
          <div className="mt-16 max-w-4xl">
            <DecisionFlow />
          </div>
        </div>
      </section>

      <BrandingSupport />
      <GuideNext current="/printing" />
      <BigCta />
    </SiteShell>
  );
}
