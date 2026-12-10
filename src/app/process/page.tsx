import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import BulkProduction from "@/components/sections/BulkProduction";
import Quality from "@/components/sections/Quality";
import Gallery from "@/components/sections/Gallery";
import ExportInfo from "@/components/sections/ExportInfo";
import BigCta from "@/components/sections/BigCta";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Garment Production & Quality Control",
  "How Remind Me takes knitted garments from sampling and approval to bulk production, quality inspection, packing and dispatch in Tiruppur.",
  "/process",
);

export default function ProcessPage() {
  return (
    <SiteShell>
      <PageHero
        overline="PRODUCTION & QUALITY"
        heading="Organised Production. Checked at Every Stage."
        intro="Planned bulk runs and inspection from fabric to final pack, so the last garment of your order matches the approved sample."
        crumb="Production & Quality" path="/process"
      />
      <BulkProduction />
      <Quality />
      <ExportInfo />
      <Gallery />
      <BigCta />
    </SiteShell>
  );
}
