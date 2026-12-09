import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import EnquiryForm from "@/components/sections/EnquiryForm";
import Contact from "@/components/sections/Contact";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "Contact Us — Garment Manufacturing Enquiry",
  "Start a garment manufacturing project with Remind Me in Tiruppur. Send your requirement, quantity and timeline, or reach us on WhatsApp or email.",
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
