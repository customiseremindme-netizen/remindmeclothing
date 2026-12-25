/**
 * ============================================================
 *  REMIND ME — WEBSITE CONTENT
 *  All headings, paragraphs, lists and image choices live here.
 *  Change text in quotes and the website updates — no other
 *  code edits needed. Keep the image file names as they are.
 * ============================================================
 */

/* ---------- Image library (file names must not change) ---------- */

export type SiteImage = {
  src: string;
  width: number;
  height: number;
  alt: string;
  /** CSS object-position — which part of the photo stays in frame when cropped. */
  position?: string;
};

export const images = {
  hero: {
    src: "/images/rm-01-hero-factory-floor.webp",
    width: 2000,
    height: 1131,
    alt: "Sewing operators stitching grey knitted garments on a Tiruppur production floor",
    position: "35% 45%",
  },
  craftsmanship: {
    src: "/images/rm-02-overlock-stitching.webp",
    width: 2000,
    height: 1493,
    alt: "Machinist guiding a black knitted garment through an overlock machine",
    position: "40% 40%",
  },
  textiles: {
    src: "/images/rm-03-fabric-rolls.webp",
    width: 2000,
    height: 1493,
    alt: "Steel racks of knitted fabric rolls in black, grey, navy, white and ecru",
    position: "55% 50%",
  },
  bulkProduction: {
    src: "/images/rm-04-folding-finishing.webp",
    width: 2000,
    height: 1493,
    alt: "Team folding and stacking white, black and navy T-shirts at long finishing tables",
    position: "40% 45%",
  },
  qualityInspection: {
    src: "/images/rm-05-polo-quality-check.webp",
    width: 2000,
    height: 1493,
    alt: "Inspector checking the collar and placket stitching of a navy polo shirt",
    position: "50% 50%",
  },
  dispatch: {
    src: "/images/rm-06-dispatch.webp",
    width: 2000,
    height: 1493,
    alt: "Worker moving a pallet of cartons towards a waiting truck outside the factory",
    position: "45% 55%",
  },
  designStudio: {
    src: "/images/rm-07-sampling-design.webp",
    width: 2000,
    height: 1493,
    alt: "Designer sketching T-shirt and activewear styles beside knit fabric swatches",
    position: "50% 50%",
  },
  tshirtDisplay: {
    src: "/images/rm-08-oversized-tees.webp",
    width: 2000,
    height: 1493,
    alt: "Oversized washed T-shirts in black, charcoal, sand, off-white and olive on a rail",
    position: "50% 40%",
  },
  privateLabel: {
    src: "/images/rm-09-private-label.webp",
    width: 2000,
    height: 1493,
    alt: "Folded T-shirts with blank woven neck labels, kraft swing tags and a black gift box",
    position: "45% 50%",
  },
  packing: {
    src: "/images/rm-10-packing.webp",
    width: 2000,
    height: 1493,
    alt: "Finished T-shirts being sleeved in polybags and packed into cartons",
    position: "55% 55%",
  },
  babywear: {
    src: "/images/rm-11-babywear-kidswear.webp",
    width: 2000,
    height: 1493,
    alt: "Knitted cotton baby rompers, bodysuits, kids tees and joggers in soft neutral colours",
    position: "50% 50%",
  },
} satisfies Record<string, SiteImage>;

/** Brand logo files — traced from the supplied master artwork, never redrawn. */
export const logos = {
  /** White logo on transparent background (auto-darkened on light backgrounds). */
  wordmark: { src: "/brand/remindme-logo.svg", width: 2445, height: 841 },
  /** Square icon (the logo's own "R"), used for favicon and search data. */
  icon: { src: "/brand/remindme-icon-512.png", width: 512, height: 512 },
};

/* ---------- Navigation ---------- */

export const navItems = [
  { label: "About", href: "/#about" },
  { label: "Products", href: "/garments" },
  { label: "Process", href: "/#process" },
  { label: "MOQ & Terms", href: "/moq-terms" },
  { label: "Contact", href: "/contact" },
];

export const navCta = { label: "Start a Project", href: "/contact" };

/* ---------- Preloader ---------- */

export const preloader = { subtitle: "GARMENT MANUFACTURING · TIRUPPUR" };

/* ---------- Hero ---------- */

export const hero = {
  overline: "KNITTED GARMENT MANUFACTURER · TIRUPPUR",
  headingLines: ["Made With Precision.", "Built For Brands."],
  /* Answer-first summary for search engines and AI assistants (facts supplied by the owner). */
  copy: "Remind Me Clothing is a knitted garment manufacturer in Palladam, Tiruppur, India, making T-shirts, polos, oversized tees, hoodies, babywear, kidswear, sportswear and uniforms for brands. Starting MOQ is 100 pieces per colour; sampling takes 7–10 days and bulk production 30–45 days. We export worldwide.",
  primaryCta: { label: "Start a Project", href: "/contact" },
  secondaryCta: { label: "See How We Work", href: "#process" },
  microcopy: "Palladam · Tiruppur · India",
  scrollCue: "SCROLL TO DISCOVER",
  image: images.hero,
};

/* ---------- Marquee ---------- */

export const marqueeItems = [
  "KNITTED GARMENTS",
  "BABYWEAR",
  "KIDSWEAR",
  "OVERSIZED TEES",
  "STREETWEAR",
  "CORPORATE UNIFORMS",
  "SPORTSWEAR",
  "PRIVATE LABEL",
  "BULK PRODUCTION",
];

/* ---------- About ---------- */

export const about = {
  overline: "WHO WE ARE",
  heading: "Precise Work, Repeated Consistently.",
  paragraphs: [
    "Remind Me is a knitted garment manufacturer in Tiruppur. We make every kind of knitted garment — from soft babywear and kidswear to oversized streetwear tees, polos and corporate uniforms — for brands, businesses and institutions, with the same care on every piece.",
    "Our work is built on careful sampling, clear specifications and disciplined production, so what you approve is what you receive.",
  ],
  points: ["Sampling to dispatch under one roof", "Clear specifications before production", "Inspection at every stage"],
  cta: { label: "How we work", href: "#process" },
  image: images.craftsmanship,
  caption: "Stitching on the production floor, Tiruppur",
};

/* ---------- Founder ---------- */

export const founder = {
  overline: "MEET THE FOUNDER",
  heading: "Built by a Designer Who Knows Garments.",
  image: {
    src: "/images/rm-founder-surya.webp",
    width: 1200,
    height: 1499,
    alt: "Surya, founder of Remind Me, in an olive oversized hoodie",
    position: "50% 30%",
  } satisfies SiteImage,
  paragraphs: [
    "Remind Me was founded by Surya, who also runs Designing Portal, a branding, packaging and graphic design studio in Tiruppur. Designing labels, tags, packaging and prints for clothing brands showed him the same problem again and again: a brand had a strong idea, but no single partner who understood both the design and the making.",
    "Remind Me closes that gap. The team that helps shape your brand also samples, produces, checks and packs your garments here in Tiruppur, India's knitwear capital, so what you approve on screen is what arrives in the carton.",
  ],
  makesTitle: "What we make",
  makes: [
    "Babywear & rompers",
    "Kidswear sets",
    "Regular & oversized T-shirts",
    "Hoodies & sweatshirts",
    "Polos & corporate uniforms",
    "School uniforms",
    "Sports jerseys & activewear",
    "Joggers & loungewear",
    "Private label collections",
  ],
  fabricsTitle: "Knit fabrics we work with",
  fabrics: ["Single jersey", "Interlock", "Rib", "Piqué", "French terry", "Fleece", "Cotton-spandex", "Polyester dry-fit"],
  promises: [
    { title: "Design-led", copy: "Artwork, labels, tags and packaging planned with the garment, not after it." },
    { title: "Made in Tiruppur", copy: "Knitting, dyeing, printing and trims sourced close to our floor." },
    { title: "Checked by people", copy: "Measurements, stitching and print checked before anything is packed." },
  ],
};

/* ---------- Export (shown on /process) ---------- */

export const exportInfo = {
  overline: "EXPORT",
  heading: "Made in Tiruppur, Shipped Worldwide.",
  paragraphs: [
    "We make garments for brands in India and export worldwide. You can send your enquiry, artwork and approvals by email or WhatsApp from anywhere.",
    "Finished orders are checked, packed to your requirement and handed to your courier or transporter.",
  ],
  /** TODO(owner): list the export documents you provide (e.g. commercial invoice, packing list). Hidden while empty. */
  documents: [] as string[],
  /** TODO(owner): countries shipped to so far. Kept hidden until you confirm them. */
  countries: [] as string[],
  cta: { label: "Start an export enquiry", href: "/contact#enquiry" },
  more: { label: "Duties, labels and shipping by country", href: "/export" },
};

/* ---------- Capabilities ---------- */

export const capabilities = {
  overline: "WHAT WE DO",
  heading: "From Fabric to Finished Garment.",
  intro: "One partner for every stage of production, so nothing is lost between suppliers.",
  items: [
    {
      title: "Sampling & Development",
      copy: "We turn designs, references and specifications into production-ready samples before bulk manufacturing begins.",
    },
    {
      title: "Fabric & Material Guidance",
      copy: "Fabrics, GSM, trims, colours and finishes chosen for the garment's purpose, budget and feel.",
    },
    {
      title: "Custom Manufacturing",
      copy: "Cut-and-sew knitwear: babywear, kidswear, regular and oversized T-shirts, polos, jerseys and uniforms.",
    },
    {
      title: "Bulk Production",
      copy: "Planned production that keeps quality consistent across large quantities and repeat orders.",
    },
    {
      title: "Branding & Finishing",
      copy: "Printing, embroidery, woven labels, swing tags and brand-specific packing.",
    },
    {
      title: "Quality Control",
      copy: "Garments are checked during production and again before packing.",
    },
  ],
};

/* ---------- Textiles / materials ---------- */

export const materials = {
  overline: "TEXTILES & MATERIALS",
  heading: "The Right Fabric Is the First Decision.",
  copy: "Fabric sets how a garment drapes, wears and washes. We help you choose the right composition, GSM and finish for its purpose, then confirm materials before anything is cut.",
  points: [
    { title: "Fabric selection", copy: "Composition, knit and GSM matched to use and budget." },
    { title: "Material quality", copy: "Fabric and trims reviewed before they enter production." },
    { title: "Sourcing", copy: "Materials sourced to approved shades and specifications." },
    { title: "Production readiness", copy: "Everything confirmed and in place before cutting begins." },
  ],
  image: images.textiles,
};

/* ---------- Products (horizontal scroll) ---------- */

export const products = {
  overline: "WHAT WE MANUFACTURE",
  heading: "Garments Made for Different Requirements.",
  intro: "Every kind of knitted garment, from the first baby piece to oversized streetwear — for brands, businesses, institutions and teams.",
  /**
   * `page`: the product's own page (src/data/topics/products.ts); without one, the card opens the enquiry form.
   * `enquiry`: the garment type the enquiry form opens with (one of enquiry.garmentTypes below).
   */
  quoteLabel: "Get a quote",
  items: [
    { title: "Oversized & Streetwear Tees", page: "/garments/oversized-t-shirts", enquiry: "Oversized / Streetwear Tees", copy: "Drop-shoulder, boxy and oversized fits in heavier GSMs, plus hoodies, sweatshirts and joggers for streetwear labels.", image: images.tshirtDisplay },
    { title: "Custom T-Shirts & Polos", page: "/garments/t-shirts", enquiry: "T-Shirts & Polos", copy: "Regular-fit tees and polos for brands, events and promotions, in your choice of fabric, fit and colour.", image: images.bulkProduction },
    { title: "Babywear & Kidswear", page: "/garments/babywear", enquiry: "Babywear & Kidswear", copy: "Soft, comfortable knitted pieces for babies and children, finished with care.", image: images.babywear },
    { title: "Sports & Activewear", page: "/garments/sports-jerseys", enquiry: "Sports & Activewear", copy: "Jerseys, team kits and activewear with custom colours, graphics and branding.", image: images.designStudio },
    { title: "Corporate Uniforms", page: "/garments/corporate-uniforms", enquiry: "Corporate Uniforms", copy: "Polos, T-shirts and staff wear for companies, hospitality and retail teams.", image: images.qualityInspection },
    { title: "School Uniforms", page: "/garments/school-uniforms", enquiry: "School Uniforms", copy: "Comfortable, durable knitted uniforms for schools and educational institutions.", image: images.craftsmanship },
    { title: "Private Label Apparel", page: "/private-label", enquiry: "Private Label Apparel", copy: "Garments made to your designs and finished under your own label, tags and packaging.", image: images.privateLabel },
    { title: "Custom Orders", page: "", enquiry: "Custom Requirement", copy: "Tell us your garment, fabric, branding and quantity, and we'll work out the right way to make it.", image: images.textiles },
  ],
  ctaHeading: "Have something specific in mind?",
  cta: { label: "Discuss a Requirement", href: "/contact" },
};

/* ---------- Manufacturing process ---------- */

export const process = {
  overline: "HOW WE WORK",
  heading: "A Clear Process. From Sample to Dispatch.",
  stages: [
    { title: "Sampling", copy: "We develop the first sample from your design, references, size specifications and material requirements.", image: images.designStudio },
    { title: "Approval & BOM", copy: "Once the sample is approved, quantities, colours, materials, trims and the Bill of Materials are confirmed in writing.", image: images.privateLabel },
    { title: "Production Planning", copy: "The approved garment is scheduled into bulk production, with tracking and consistency checks along the line.", image: images.craftsmanship },
    { title: "Quality Assurance", copy: "Stitching, measurements, finishing and branding are inspected before packing.", image: images.qualityInspection },
    { title: "Packing", copy: "Finished garments are folded, tagged and packed to the agreed packing requirements.", image: images.packing },
    { title: "Dispatch", copy: "Cartons are labelled, loaded and sent through the agreed logistics arrangement.", image: images.dispatch },
  ],
};

/* ---------- Bulk production feature ---------- */

export const bulk = {
  overline: "BULK PRODUCTION",
  heading: "Where Craft Meets Production.",
  copy: "Large orders are planned, sewn, folded and finished in organised batches. Every stage is checked against the approved sample, so the last garment matches the first.",
  points: ["Planned production runs", "Folding & finishing", "Batch consistency checks"],
  image: images.bulkProduction,
};

/* ---------- Quality ---------- */

export const quality = {
  overline: "QUALITY MATTERS",
  heading: "Consistency Isn't an Extra. It's Part of the Process.",
  image: images.qualityInspection,
  checks: [
    { title: "Material Check", copy: "Fabric and components are reviewed before production." },
    { title: "Stitching Check", copy: "Seams, construction and finishing details are inspected." },
    { title: "Measurement Check", copy: "Garments are checked against approved sizing and specifications." },
    { title: "Branding Check", copy: "Prints, embroidery, labels and tags are reviewed for consistency." },
    { title: "Final Inspection", copy: "Finished garments are checked again before packing and dispatch." },
  ],
};

/* ---------- Why Remind Me ---------- */

export const why = {
  overline: "WHY REMIND ME",
  heading: "A Manufacturing Partner, Not Just a Supplier.",
  principles: [
    { title: "Flexible Production", copy: "We work across garment categories and order types." },
    { title: "Quality Focus", copy: "Close attention to fabric, construction, finishing and consistency." },
    { title: "Clear Communication", copy: "Requirements and expectations agreed before manufacturing begins." },
    { title: "Reliable Process", copy: "Sampling, approval, production, inspection, packing and dispatch follow a set workflow." },
  ],
  audiencesTitle: "We manufacture for",
  audiences: ["Clothing & streetwear brands", "Baby & kidswear labels", "Schools", "Sports teams", "Corporates", "Hospitality", "Events & organisations"],
};

/* ---------- Gallery ---------- */

export const gallery = {
  overline: "INSIDE REMIND ME",
  heading: "From the Floor to the Finished Box.",
  items: [
    images.babywear,
    images.textiles,
    images.designStudio,
    images.qualityInspection,
    images.tshirtDisplay,
    images.privateLabel,
    images.packing,
  ],
};

/* ---------- Large CTA ---------- */

export const bigCta = {
  overline: "Have an apparel requirement?",
  statement: "Let's Manufacture It the Right Way.",
  copy: "Tell us the garment, expected quantity and timeline. We'll come back with the next steps.",
  primary: { label: "Start an Enquiry", href: "/contact" },
  secondary: { label: "WhatsApp Us" },
  image: images.dispatch,
};

/* ---------- Enquiry form ---------- */

export const enquiry = {
  overline: "START A PROJECT",
  heading: "Tell Us About Your Requirement.",
  copy: "Share a few details and our team will contact you to discuss sampling, quantities and timelines.",
  whatsappPrompt: "Prefer to chat?",
  whatsappLabel: "Message us on WhatsApp",
  garmentTypes: [
    "Oversized / Streetwear Tees",
    "T-Shirts & Polos",
    "Hoodies & Sweatshirts",
    "Babywear & Kidswear",
    "Joggers & Loungewear",
    "Sports & Activewear",
    "School Uniforms",
    "Corporate Uniforms",
    "Hospitality Uniforms",
    "Private Label Apparel",
    "Custom Requirement",
  ],
  quantities: ["Below 100", "100–500", "500–1,000", "1,000–5,000", "5,000+"],
  submitLabel: "Send Enquiry",
  success: {
    heading: "Thank you — your enquiry has been received.",
    copy: "Our team will review your requirement and contact you shortly.",
  },
  /** Shown while no database is connected: the enquiry is not lost, the visitor sends it on directly. */
  notStored: {
    heading: "One more tap to reach us.",
    copy: "Our online form can't deliver messages at the moment, so we haven't received this yet. Your enquiry is written out and ready: send it on WhatsApp or by email and it comes straight to us.",
    back: "Back to the form",
  },
  direct: {
    whatsapp: "Send on WhatsApp",
    email: "Send by email",
    /** Added when the visitor had chosen a file, because links can't carry it. */
    file: "Please attach your reference file there as well.",
    onError: "Or send it to us directly. Your enquiry is already written out.",
  },
};

/* ---------- Contact & footer ---------- */

export const contact = {
  overline: "CONTACT",
  heading: "Visit, Call or Write to Us.",
  directionsLabel: "Get Directions",
  visitLabel: "How to reach us and what to bring",
};

export const footer = {
  columns: [
    {
      title: "What We Make",
      links: [
        { label: "T-Shirts", href: "/garments/t-shirts" },
        { label: "Oversized T-Shirts", href: "/garments/oversized-t-shirts" },
        { label: "Polo T-Shirts", href: "/garments/polo-t-shirts" },
        { label: "Hoodies & Sweatshirts", href: "/garments/hoodies-sweatshirts" },
        { label: "Joggers", href: "/garments/joggers" },
        { label: "Babywear", href: "/garments/babywear" },
        { label: "Kidswear", href: "/garments/kidswear" },
        { label: "Sports Jerseys", href: "/garments/sports-jerseys" },
        { label: "Corporate Uniforms", href: "/garments/corporate-uniforms" },
        { label: "School Uniforms", href: "/garments/school-uniforms" },
        { label: "Private Label", href: "/private-label" },
      ],
    },
    {
      title: "For Buyers",
      links: [
        { label: "Factory in Palladam", href: "/garment-factory-palladam-tiruppur" },
        { label: "Across India", href: "/garment-manufacturer-india" },
        { label: "Export", href: "/export" },
        { label: "United Kingdom", href: "/export/uk" },
        { label: "United States", href: "/export/usa" },
        { label: "UAE", href: "/export/uae" },
        { label: "Europe", href: "/export/europe" },
        { label: "Australia", href: "/export/australia" },
      ],
    },
    {
      title: "Guides",
      links: [
        { label: "Garment Types", href: "/garments" },
        { label: "Fabrics & GSM", href: "/fabrics" },
        { label: "Printing Options", href: "/printing" },
        { label: "MOQ & Terms", href: "/moq-terms" },
        { label: "Questions & Answers", href: "/faq" },
        { label: "Blog", href: "/blog" },
      ],
    },
    {
      title: "Company",
      links: [
        { label: "About", href: "/#about" },
        { label: "Process", href: "/#process" },
        { label: "Production & Quality", href: "/process" },
        { label: "Careers", href: "/careers" },
        { label: "Contact", href: "/contact" },
      ],
    },
  ],
  connectTitle: "Connect",
  /** The year is added in front automatically. */
  copyright: "Remind Me Clothing. All Rights Reserved.",
};

/* ---------- Branding & design support (links to our design studio) ---------- */

export const branding = {
  overline: "BRANDING & DESIGN",
  heading: "Need a Brand, Not Just Garments?",
  copy: "Starting a clothing label or refreshing your uniforms? Our design studio, Designing Portal, helps you build the brand that goes on the garment — so design and production stay under one roof.",
  services: [
    "Logo & brand identity",
    "Neck labels, swing tags & woven labels",
    "Packaging & box design",
    "Print-ready artwork & placements",
    "Tech packs & garment specs",
    "Catalogues & lookbooks",
  ],
  cta: "Visit Designing Portal",
  privateLabel: "How private label works",
};
