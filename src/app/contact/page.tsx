import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import EnquiryForm, { type EnquiryPreset } from "@/components/sections/EnquiryForm";
import Contact from "@/components/sections/Contact";
import { enquiry } from "@/data/content";
import { garments } from "@/data/guides";
import { pageMeta } from "@/lib/meta";
import { slug } from "@/lib/quote-link";

export const metadata = pageMeta(
  "Contact Remind Me — Garment Manufacturer, Palladam, Tiruppur",
  "Remind Me Clothing, A.S.M Garden, Semmipalayam, Palladam, Tamil Nadu 641662. Call or WhatsApp +91 96009 08127, or send your garment enquiry online.",
  "/contact",
);

/** What each "Get a quote" link chooses in the form: every garment on /garments, and every form option itself. */
const presets: EnquiryPreset[] = [
  ...garments.items.map((g) => ({ slug: slug(g.name), garmentType: g.enquiry, style: g.name })),
  ...enquiry.garmentTypes.map((type) => ({ slug: slug(type), garmentType: type })),
].filter((p) => enquiry.garmentTypes.includes(p.garmentType));

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        overline="CONTACT"
        heading="Let's Talk About Your Order."
        intro="Share your garment, quantity and timeline. We usually reply within one working day."
        crumb="Contact" path="/contact"
      />
      <EnquiryForm presets={presets} />
      <Contact />
    </SiteShell>
  );
}
