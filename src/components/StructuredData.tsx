import { site, isPlaceholder, socialLinks } from "@/config/site";
import { logos, products } from "@/data/content";

/**
 * Organization / LocalBusiness / WebSite schema using only supplied facts.
 * Phone, founder, street address and social profiles are added automatically
 * once they are filled in src/config/site.ts.
 */
export default function StructuredData() {
  const { phone, email } = site.contact;
  const { street, city, region, postalCode, countryCode } = site.location;
  const sameAs = socialLinks().map((link) => link.href);
  const address = {
    "@type": "PostalAddress",
    ...(street ? { streetAddress: street } : {}),
    addressLocality: city,
    addressRegion: region,
    ...(postalCode ? { postalCode } : {}),
    addressCountry: countryCode,
  };
  const founder = site.founder.name
    ? {
        founder: {
          "@type": "Person",
          name: site.founder.name,
          jobTitle: site.founder.role,
          ...(site.founder.linkedin ? { sameAs: [site.founder.linkedin] } : {}),
        },
      }
    : {};

  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        slogan: site.tagline,
        description: site.seo.description,
        url: site.url,
        logo: `${site.url}${logos.icon.src}`,
        image: `${site.url}${site.seo.ogImage}`,
        address,
        areaServed: "IN",
        knowsAbout: products.items.map((p) => p.title),
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:00",
          closes: "19:00",
        },
        ...founder,
        ...(isPlaceholder(phone) ? {} : { telephone: phone }),
        ...(isPlaceholder(email) ? {} : { email }),
        ...(sameAs.length ? { sameAs } : {}),
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        name: site.name,
        alternateName: site.legalName,
        inLanguage: "en-IN",
        publisher: { "@id": `${site.url}/#organization` },
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
