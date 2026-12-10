import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import EnquiryForm from "@/components/sections/EnquiryForm";
import Contact from "@/components/sections/Contact";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Contact Remind Me — Garment Manufacturer, Palladam, Tiruppur",
  "Remind Me Clothing, A.S.M Garden, Semmipalayam, Palladam, Tamil Nadu 641662. Call or WhatsApp +91 96009 08127, or send your garment enquiry online.",
  "/contact",
);

export default function ContactPage() {
  return (
    <SiteShell>
      <PageHero
        overline="CONTACT"
        heading="Let's Talk About Your Order."
        intro="Share your garment, quantity and timeline. We usually reply within one working day."
        crumb="Contact" path="/contact"
      />
      <EnquiryForm />
      <Contact />
    </SiteShell>
  );
}
