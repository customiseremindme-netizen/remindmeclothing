import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import Process from "@/components/sections/Process";
import BulkProduction from "@/components/sections/BulkProduction";
import Quality from "@/components/sections/Quality";
import Gallery from "@/components/sections/Gallery";
import BigCta from "@/components/sections/BigCta";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Manufacturing Process & Quality",
  "How Remind Me takes knitted garments from sampling and approval to bulk production, quality inspection, packing and dispatch in Tiruppur.",
  "/process",
);

export default function ProcessPage() {
  return (
    <SiteShell>
      <PageHero
        overline="PROCESS & QUALITY"
        heading="From Sample to Dispatch, Step by Step."
        intro="A structured workflow with checks at every stage, so the last garment of your order matches the approved sample."
        crumb="Process" path="/process"
      />
      <Process />
      <BulkProduction />
      <Quality />
      <Gallery />
      <BigCta />
    </SiteShell>
  );
}
