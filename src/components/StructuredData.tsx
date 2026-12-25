import { site, isPlaceholder, socialLinks } from "@/config/site";
import { images, logos, products } from "@/data/content";
import { garments } from "@/data/guides";

/**
 * Organization / LocalBusiness / WebSite schema using only supplied facts.
 * Phone, founder, street address and social profiles are added automatically
 * once they are filled in src/config/site.ts.
 */
export default function StructuredData() {
  const { phone, email, openingHours } = site.contact;
  const { street, city, region, postalCode, countryCode, geo, mapsUrl } = site.location;
  // Google Business Profile, social profiles (LinkedIn: TODO in site.ts) and our design studio
  const telephone = phone.replace(/^(\+\d{2})\s*(\d{5})\s*(\d{5})$/, "$1 $2$3"); // "+91 9600908127", as on Google
  const sameAs = [mapsUrl, ...socialLinks().map((link) => link.href), site.designPartner.url];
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
        // "ClothingManufacturer" is not a schema.org type, so Organization + LocalBusiness it is.
        "@type": ["Organization", "LocalBusiness"],
        "@id": `${site.url}/#organization`,
        name: site.name,
        legalName: site.legalName,
        // Other ways people search for the brand.
        alternateName: [site.legalName, "RemindMe", "Remind Me Garments"],
        slogan: site.tagline,
        description: site.seo.description,
        url: site.url,
        logo: `${site.url}${logos.icon.src}`,
        image: `${site.url}${images.hero.src}`,
        address,
        geo: { "@type": "GeoCoordinates", latitude: geo.latitude, longitude: geo.longitude },
        hasMap: mapsUrl,
        foundingDate: site.foundingDate,
        areaServed: ["India", "Worldwide"],
        knowsAbout: [
          "Knitted garment manufacturing",
          "Private label clothing",
          "Screen printing, DTF, sublimation and embroidery",
          ...products.items.map((p) => p.title),
        ],
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "sales",
            ...(isPlaceholder(phone) ? {} : { telephone }),
            ...(isPlaceholder(email) ? {} : { email }),
            areaServed: "Worldwide",
            availableLanguage: ["English"],
          },
        ],
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "Knitted garment manufacturing",
          itemListElement: garments.items.map((g) => ({
            "@type": "Offer",
            itemOffered: {
              "@type": "Service",
              name: `${g.name} manufacturing`,
              url: `${site.url}${g.page}`,
              description: `${g.note} Fabrics: ${g.fabrics.join(", ")}. Typical weight ${g.gsm} GSM.`,
            },
          })),
        },
        openingHoursSpecification: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: openingHours.days,
          opens: openingHours.opens,
          closes: openingHours.closes,
        },
        ...founder,
        ...(isPlaceholder(phone) ? {} : { telephone }),
        ...(isPlaceholder(email) ? {} : { email }),
        sameAs,
      },
      {
        "@type": "WebSite",
        "@id": `${site.url}/#website`,
        url: site.url,
        // Google's site name in results: the full brand, with the short name as the alternative.
        name: site.legalName,
        alternateName: [site.name, "RemindMe", "Remind Me Garments"],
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
