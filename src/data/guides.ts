/**
 * ============================================================
 *  REMIND ME — GUIDE PAGES CONTENT
 *  Garment types, fabrics, printing options, MOQ and terms.
 *  Everything shown on /garments, /fabrics, /printing and
 *  /moq-terms lives here. Edit the text or numbers in quotes.
 *
 *  ⚠ MOQ quantities, lead times and terms below are INDICATIVE
 *    defaults. Confirm them against how the business actually
 *    quotes before launch.
 * ============================================================
 */

/* ---------- Guide index (used in nav, footer and homepage) ---------- */

/** `reading`: what is offered next at the foot of the guide. */
export const guidePages = [
  {
    href: "/garments",
    label: "Garment Types",
    short: "Garments",
    blurb: "Every knitted garment we make, with fabrics, weights and finishing options for each.",
    reading: ["/private-label", "/blog/t-shirt-gsm-guide", "/blog/tech-pack-checklist"],
  },
  {
    href: "/fabrics",
    label: "Fabrics & GSM",
    short: "Fabrics",
    blurb: "Knit structures, compositions and the GSM range that suits each garment.",
    reading: ["/blog/t-shirt-gsm-guide", "/blog/combed-cotton-bio-wash-pre-shrunk", "/blog/french-terry-vs-fleece"],
  },
  {
    href: "/printing",
    label: "Printing & Embellishment",
    short: "Printing",
    blurb: "Screen, DTF, DTG, sublimation, embroidery and more — compared side by side.",
    reading: ["/blog/dtf-vs-screen-printing-vs-dtg", "/garments/sports-jerseys", "/blog/custom-t-shirt-cost-factors"],
  },
  {
    href: "/moq-terms",
    label: "MOQ & Terms",
    short: "MOQ & Terms",
    blurb: "Minimum quantities, the order timeline, payment and production terms.",
    reading: ["/blog/clothing-moq-size-ratio", "/blog/custom-t-shirt-cost-factors", "/faq"],
  },
] as const;

export type GarmentShape = "tee" | "oversized" | "polo" | "hoodie" | "sweatshirt" | "romper" | "joggers" | "jersey" | "tank" | "kidsTee";

/* ---------- Garment types ---------- */

export const garments = {
  overline: "GARMENT TYPES",
  heading: "Every Knitted Garment, From Baby Pieces to Streetwear.",
  intro:
    "We cut, sew and finish knitted garments for every age and purpose. Each style below lists the fabrics, weights and decoration we usually recommend — all of it can be adjusted to your brief.",
  /**
   * `page`: the garment's own page (src/data/topics/products.ts).
   * `enquiry`: the garment type the enquiry form opens with (one of enquiry.garmentTypes in content.ts).
   */
  quoteLabel: "Get a quote",
  detailsLabel: "See details",
  items: [
    {
      shape: "tee" as GarmentShape,
      name: "Regular-Fit T-Shirt",
      page: "/garments/t-shirts",
      enquiry: "T-Shirts & Polos",
      category: "Everyday & Promotional",
      fabrics: ["Single jersey", "Organic cotton", "Cotton-poly"],
      gsm: "160–200",
      finishes: ["Screen print", "DTF", "Embroidery"],
      note: "Crew or V-neck, set-in sleeves, rib collar with neck tape.",
    },
    {
      shape: "oversized" as GarmentShape,
      name: "Oversized / Streetwear Tee",
      page: "/garments/oversized-t-shirts",
      enquiry: "Oversized / Streetwear Tees",
      category: "Streetwear",
      fabrics: ["Heavy single jersey", "Combed cotton", "Garment-dyed"],
      gsm: "220–300",
      finishes: ["Puff print", "Screen print", "Acid / enzyme wash"],
      note: "Drop shoulder, boxy body, wider rib collar, longer sleeve.",
    },
    {
      shape: "polo" as GarmentShape,
      name: "Polo T-Shirt",
      page: "/garments/polo-t-shirts",
      enquiry: "T-Shirts & Polos",
      category: "Corporate & Uniforms",
      fabrics: ["Pique", "Honeycomb pique", "Dri-fit pique"],
      gsm: "200–240",
      finishes: ["Embroidery", "Woven badge", "Screen print"],
      note: "Flat-knit collar and cuffs, two or three-button placket.",
    },
    {
      shape: "hoodie" as GarmentShape,
      name: "Hoodie",
      page: "/garments/hoodies-sweatshirts",
      enquiry: "Hoodies & Sweatshirts",
      category: "Streetwear & Merch",
      fabrics: ["French terry", "Brushed fleece"],
      gsm: "280–400",
      finishes: ["Embroidery", "Puff print", "DTF"],
      note: "Lined hood, kangaroo pocket, rib cuffs and hem.",
    },
    {
      shape: "sweatshirt" as GarmentShape,
      name: "Sweatshirt",
      page: "/garments/hoodies-sweatshirts",
      enquiry: "Hoodies & Sweatshirts",
      category: "Casual & Uniforms",
      fabrics: ["French terry", "Fleece", "Loopknit"],
      gsm: "260–360",
      finishes: ["Embroidery", "Screen print", "Applique"],
      note: "Crew neck with rib trims; optional V-insert at the neck.",
    },
    {
      shape: "romper" as GarmentShape,
      name: "Baby Romper / Bodysuit",
      page: "/garments/babywear",
      enquiry: "Babywear & Kidswear",
      category: "Babywear",
      fabrics: ["Interlock", "Organic cotton", "Rib"],
      gsm: "160–220",
      finishes: ["Water-based print", "Soft embroidery", "Snap buttons"],
      note: "Envelope neck or front snaps, flat seams, nickel-free snaps.",
    },
    {
      shape: "kidsTee" as GarmentShape,
      name: "Kids T-Shirt & Set",
      page: "/garments/kidswear",
      enquiry: "Babywear & Kidswear",
      category: "Kidswear",
      fabrics: ["Single jersey", "Interlock", "Organic cotton"],
      gsm: "150–200",
      finishes: ["Water-based print", "DTF", "Applique"],
      note: "Graded kids sizing, soft trims, child-safe finishing.",
    },
    {
      shape: "joggers" as GarmentShape,
      name: "Joggers & Track Pants",
      page: "/garments/joggers",
      enquiry: "Joggers & Loungewear",
      category: "Loungewear & Activewear",
      fabrics: ["French terry", "Fleece", "Poly-spandex"],
      gsm: "240–340",
      finishes: ["Embroidery", "Heat transfer", "Screen print"],
      note: "Elastic waist with drawcord, rib or open hem, side pockets.",
    },
    {
      shape: "jersey" as GarmentShape,
      name: "Sports Jersey",
      page: "/garments/sports-jerseys",
      enquiry: "Sports & Activewear",
      category: "Sports & Activewear",
      fabrics: ["Polyester dri-fit", "Micro-mesh", "Interlock poly"],
      gsm: "140–180",
      finishes: ["Sublimation", "Heat transfer", "Numbering"],
      note: "Moisture-wicking knit, raglan or set-in sleeve, flatlock seams.",
    },
    {
      shape: "tank" as GarmentShape,
      name: "Tank Top & Vest",
      page: "/garments/sports-jerseys",
      enquiry: "Sports & Activewear",
      category: "Activewear & Basics",
      fabrics: ["Single jersey", "Rib", "Lycra jersey"],
      gsm: "140–200",
      finishes: ["Screen print", "DTF", "Heat transfer"],
      note: "Racer or regular back, bound or turned armholes.",
    },
  ],
  other: {
    overline: "SOMETHING ELSE IN MIND?",
    heading: "Don't See Your Garment Here?",
    copy: "Send us your design, a reference photo or your size specifications, and we'll work out the right way to make it.",
    cta: "Send Your Design",
    whatsapp: "WhatsApp Us",
  },
  anatomy: {
    overline: "INSIDE A T-SHIRT",
    heading: "What Goes Into One Garment.",
    copy: "Even a simple tee is a dozen decisions. These are the details we confirm with you during sampling.",
    parts: [
      { id: "collar", label: "Rib collar", detail: "1×1 or 2×2 rib, width and stretch matched to the neckline." },
      { id: "tape", label: "Neck tape", detail: "Covers the back-neck seam for comfort and a clean finish." },
      { id: "label", label: "Neck / care label", detail: "Woven, printed or tagless; carries your brand and care symbols." },
      { id: "shoulder", label: "Shoulder seam", detail: "Taped or overlocked so it keeps its shape after washing." },
      { id: "sleeve", label: "Sleeve hem", detail: "Twin-needle or cover-stitch hem; raw or cuffed for streetwear." },
      { id: "print", label: "Print area", detail: "Front, back, sleeve or all-over — sized to your artwork." },
      { id: "side", label: "Side seam", detail: "Overlocked; tubular bodies for seamless basics." },
      { id: "hem", label: "Bottom hem", detail: "Cover-stitch hem; straight, curved or split." },
    ],
  },
};

/* ---------- Fabrics ---------- */

export const fabrics = {
  overline: "FABRICS & GSM",
  heading: "The Right Knit for Every Garment.",
  intro:
    "GSM is the weight of fabric in grams per square metre. Lighter fabrics breathe and drape; heavier ones feel substantial and hold shape. Here's how our main knits compare.",
  gsmChart: {
    title: "Typical GSM range by fabric",
    caption: "Indicative ranges we commonly knit and source. Your exact weight is confirmed at sampling.",
    axis: { min: 100, max: 450, ticks: [100, 160, 220, 280, 340, 400] },
  },
  items: [
    {
      name: "Single Jersey",
      gsm: [140, 240] as [number, number],
      composition: "100% cotton · cotton-poly · cotton-spandex",
      feel: "Smooth face, light and breathable",
      bestFor: "T-shirts, tanks, kidswear",
      ratings: { breathability: 5, stretch: 3, warmth: 2, structure: 2 },
    },
    {
      name: "Heavy Jersey",
      gsm: [220, 300] as [number, number],
      composition: "100% combed cotton",
      feel: "Dense, structured, premium hand-feel",
      bestFor: "Oversized & streetwear tees",
      ratings: { breathability: 3, stretch: 2, warmth: 3, structure: 4 },
    },
    {
      name: "Interlock",
      gsm: [160, 240] as [number, number],
      composition: "100% cotton · organic cotton",
      feel: "Soft on both sides, very gentle on skin",
      bestFor: "Babywear, kidswear, premium tees",
      ratings: { breathability: 4, stretch: 3, warmth: 3, structure: 3 },
    },
    {
      name: "Rib (1×1, 2×2)",
      gsm: [180, 280] as [number, number],
      composition: "Cotton · cotton-spandex",
      feel: "Highly stretchy with vertical ribs",
      bestFor: "Collars, cuffs, fitted tops, tanks",
      ratings: { breathability: 4, stretch: 5, warmth: 3, structure: 3 },
    },
    {
      name: "Pique",
      gsm: [180, 240] as [number, number],
      composition: "Cotton · cotton-poly · poly dri-fit",
      feel: "Textured honeycomb surface",
      bestFor: "Polos, corporate uniforms",
      ratings: { breathability: 4, stretch: 2, warmth: 2, structure: 4 },
    },
    {
      name: "French Terry",
      gsm: [240, 340] as [number, number],
      composition: "Cotton · cotton-poly",
      feel: "Smooth face, looped back",
      bestFor: "Sweatshirts, hoodies, joggers",
      ratings: { breathability: 3, stretch: 2, warmth: 4, structure: 4 },
    },
    {
      name: "Fleece",
      gsm: [280, 400] as [number, number],
      composition: "Cotton-poly, brushed back",
      feel: "Warm, fluffy brushed inside",
      bestFor: "Winter hoodies and sweatshirts",
      ratings: { breathability: 2, stretch: 2, warmth: 5, structure: 4 },
    },
    {
      name: "Polyester Dri-fit",
      gsm: [130, 180] as [number, number],
      composition: "100% polyester · poly-spandex",
      feel: "Light, smooth, moisture-wicking",
      bestFor: "Sports jerseys, activewear",
      ratings: { breathability: 5, stretch: 3, warmth: 1, structure: 2 },
    },
  ],
  ratingLabels: { breathability: "Breathability", stretch: "Stretch", warmth: "Warmth", structure: "Structure" },
  options: {
    title: "Ask us about",
    items: ["Organic & BCI cotton", "Combed and compact yarns", "Garment dyeing & washes", "Bio-wash & silicone softening", "Pre-shrunk / compacted fabric", "Custom colour (lab-dip) matching"],
  },
};

/* ---------- Printing & embellishment ---------- */

export const printing = {
  overline: "PRINTING & EMBELLISHMENT",
  heading: "Decoration That Suits the Garment.",
  intro:
    "Each method has a sweet spot. The comparison below shows where each one is strongest, so you can choose with confidence — or let us recommend one from your artwork.",
  criteria: [
    { key: "detail", label: "Fine detail & gradients" },
    { key: "colours", label: "Many colours" },
    { key: "durability", label: "Wash durability" },
    { key: "feel", label: "Soft hand-feel" },
    { key: "smallRuns", label: "Small runs" },
  ] as const,
  methods: [
    {
      name: "Screen Printing",
      icon: "screen",
      summary: "Ink pushed through a mesh screen, one screen per colour. The standard for bulk orders.",
      bestFor: "Bulk T-shirts, merch, 1–6 colour logos",
      fabrics: "Cotton, cotton-poly",
      ratings: { detail: 3, colours: 3, durability: 5, feel: 4, smallRuns: 1 },
    },
    {
      name: "DTF (Direct to Film)",
      icon: "dtf",
      summary: "Artwork printed on film with adhesive powder, then heat-pressed onto the garment.",
      bestFor: "Full-colour art, small batches, dark fabrics",
      fabrics: "Cotton, poly, blends",
      ratings: { detail: 5, colours: 5, durability: 4, feel: 3, smallRuns: 5 },
    },
    {
      name: "DTG (Direct to Garment)",
      icon: "dtg",
      summary: "Inkjet printing straight onto the fabric, like a photo printer for garments.",
      bestFor: "Photographic prints, samples, one-offs",
      fabrics: "100% cotton",
      ratings: { detail: 5, colours: 5, durability: 3, feel: 5, smallRuns: 5 },
    },
    {
      name: "Sublimation",
      icon: "sublimation",
      summary: "Dye turned to gas and bonded into polyester fibres — the print becomes part of the fabric.",
      bestFor: "All-over sportswear and jerseys",
      fabrics: "Polyester (light colours)",
      ratings: { detail: 5, colours: 5, durability: 5, feel: 5, smallRuns: 3 },
    },
    {
      name: "Embroidery",
      icon: "embroidery",
      summary: "Thread stitched directly into the fabric for a raised, premium finish.",
      bestFor: "Corporate logos, polos, caps, premium basics",
      fabrics: "Pique, fleece, heavy jersey",
      ratings: { detail: 2, colours: 2, durability: 5, feel: 3, smallRuns: 3 },
    },
    {
      name: "Puff & High-Density",
      icon: "puff",
      summary: "Screen-printed inks that rise when cured for a 3D, tactile effect.",
      bestFor: "Streetwear graphics and logos",
      fabrics: "Cotton, heavy jersey, fleece",
      ratings: { detail: 2, colours: 2, durability: 4, feel: 3, smallRuns: 1 },
    },
    {
      name: "Heat Transfer & Vinyl",
      icon: "heat",
      summary: "Pre-cut vinyl or printed transfers pressed on with heat.",
      bestFor: "Names, numbers, small text on sportswear",
      fabrics: "Poly, cotton, blends",
      ratings: { detail: 3, colours: 2, durability: 3, feel: 2, smallRuns: 5 },
    },
    {
      name: "Water-Based & Discharge",
      icon: "water",
      summary: "Inks that soak into the fibres instead of sitting on top — almost no hand-feel.",
      bestFor: "Babywear, kidswear, vintage looks",
      fabrics: "100% cotton",
      ratings: { detail: 3, colours: 3, durability: 4, feel: 5, smallRuns: 1 },
    },
  ],
  decision: {
    title: "Which method is right for you?",
    steps: [
      { question: "Is the garment polyester sportswear with an all-over design?", yes: "Sublimation" },
      { question: "Do you want a premium, raised logo?", yes: "Embroidery" },
      { question: "Is the artwork full-colour or photographic, or the order small?", yes: "DTF or DTG" },
      { question: "Is it for babies or children, or should the print feel invisible?", yes: "Water-based print" },
    ],
    fallback: "Screen printing — the best value and durability for bulk orders.",
  },
};

/* ---------- MOQ & terms ---------- */

export const moq = {
  overline: "MOQ & TERMS",
  heading: "Clear Quantities. Clear Terms.",
  intro:
    "Minimum order quantities depend on the garment, fabric and decoration. These are our starting points — talk to us if your order is smaller, and we'll tell you honestly what's possible.",
  disclaimer: "Indicative figures. Final MOQ, pricing and timelines are confirmed in your written quotation.",
  table: {
    headers: ["Garment", "MOQ per style", "Per colour", "Sizes per colour"],
    rows: [
      ["T-shirts & polos", "300 pcs", "100 pcs", "Up to 5"],
      ["Oversized & streetwear tees", "300 pcs", "100 pcs", "Up to 5"],
      ["Hoodies & sweatshirts", "300 pcs", "100 pcs", "Up to 5"],
      ["Babywear & kidswear", "500 pcs", "150 pcs", "Up to 6"],
      ["Joggers & activewear", "300 pcs", "100 pcs", "Up to 5"],
      ["Sports jerseys (sublimated)", "100 pcs", "Any design mix", "All sizes"],
      ["Corporate & school uniforms", "200 pcs", "100 pcs", "Full size run"],
    ],
  },
  highlights: [
    { value: 100, suffix: " pcs", label: "Per colour, starting MOQ" },
    { value: 7, suffix: "–10 days", label: "Typical sampling time" },
    { value: 30, suffix: "–45 days", label: "Typical bulk production" },
  ],
  timeline: {
    title: "From enquiry to dispatch",
    steps: [
      { title: "Enquiry & quote", time: "1–2 days", detail: "Share your design, quantity and target price. We reply with a written quotation." },
      { title: "Sampling", time: "7–10 days", detail: "Fabric, fit and decoration are sampled for your approval." },
      { title: "Approval & advance", time: "1–3 days", detail: "Sample signed off, order confirmed with the advance payment." },
      { title: "Fabric & trims", time: "7–12 days", detail: "Yarn knitted, fabric dyed and compacted, trims sourced." },
      { title: "Cutting & sewing", time: "10–20 days", detail: "Bulk cutting, printing or embroidery, and stitching." },
      { title: "Finishing & QC", time: "3–5 days", detail: "Checking, ironing, folding, tagging and final inspection." },
      { title: "Packing & dispatch", time: "1–3 days", detail: "Packed to your requirement and handed to the courier or transporter." },
    ],
  },
  terms: {
    title: "Terms & Conditions",
    intro: "A summary of how we work. The full terms are part of every quotation and order confirmation.",
    items: [
      {
        title: "Quotations",
        body: "Quotes are valid for 15 days and are based on the quantity, fabric, GSM and decoration specified. Changes to any of these may change the price.",
      },
      {
        title: "Samples",
        body: "Sampling is charged per style and adjusted against the bulk order once confirmed. Courier charges for samples are borne by the buyer.",
      },
      {
        title: "Payment",
        body: "50% advance to confirm the order and begin fabric procurement; the balance before dispatch. Prices are exclusive of GST and freight unless stated.",
      },
      {
        title: "Production & lead time",
        body: "Lead time starts after sample approval and receipt of the advance. Delays in approvals, artwork or payment move the delivery date accordingly.",
      },
      {
        title: "Quantity tolerance",
        body: "Knitting and dyeing can vary output slightly, so a tolerance of ±3–5% on ordered quantity applies and is invoiced at actuals.",
      },
      {
        title: "Colour & measurements",
        body: "Shades are matched to the approved lab-dip or sample within normal dye-lot variation. Garment measurements carry a standard tolerance of ±1–2 cm.",
      },
      {
        title: "Artwork & branding",
        body: "Buyers confirm they own or are licensed to use all logos and artwork supplied. Approved artwork is printed as signed off.",
      },
      {
        title: "Inspection & claims",
        body: "Please inspect goods on receipt. Quality claims must be raised in writing with photos within 7 days of delivery; accepted defects are repaired, replaced or credited.",
      },
      {
        title: "Cancellations",
        body: "Once fabric is in production the advance covers materials and work already done and is non-refundable.",
      },
      {
        title: "Shipping",
        body: "Goods are dispatched ex-factory Tiruppur unless agreed otherwise. Risk passes to the buyer once handed to the transporter.",
      },
    ],
  },
};

/* ---------- FAQ (shown on /moq-terms and read by search engines & AI assistants) ---------- */

export const faq = {
  overline: "QUICK ANSWERS",
  heading: "Frequently Asked Questions.",
  items: [
    {
      q: "What is your minimum order quantity (MOQ)?",
      a: "Our starting MOQ is 100 pieces per colour. Most styles start from 300 pieces per style, babywear and kidswear from 500 pieces per style, corporate and school uniforms from 200 pieces per style, and sublimated sports jerseys from 100 pieces in any design mix. The final MOQ is confirmed in your written quotation.",
    },
    {
      q: "How long does sampling take?",
      a: "Sampling usually takes 7–10 days. Fabric, fit and decoration are sampled for your approval before bulk production starts.",
    },
    {
      q: "How long does bulk production take?",
      a: "Bulk production typically takes 30–45 days after sample approval and advance payment, depending on quantity, fabric and decoration.",
    },
    {
      q: "Do you do private label?",
      a: "Yes. We manufacture private-label garments with your woven or printed neck labels, swing tags and custom packaging. Our design studio, Designing Portal, can design the labels, tags and packaging too.",
    },
    {
      q: "Which printing methods do you offer?",
      a: "Screen printing, DTF, DTG, sublimation, embroidery, puff and high-density print, heat transfer and vinyl, and water-based or discharge printing.",
    },
    {
      q: "Do you export?",
      a: "Yes. We make garments for brands in India and export worldwide. Orders are packed to your requirement and handed to your courier or transporter.",
    },
    {
      q: "Where are you located?",
      a: "Remind Me Clothing is at A.S.M Garden, Semmipalayam, Samigoundanpalayam, Palladam, Tamil Nadu 641662, India, in the Tiruppur knitwear cluster. Phone and WhatsApp: +91 96009 08127.",
    },
    {
      q: "How do I start an order?",
      a: "Send your design or reference, garment type, quantity and timeline through the enquiry form, on WhatsApp at +91 96009 08127 or by email to info@remindmeclothing.com. We reply with a written quotation within 1–2 days, then sample for your approval.",
    },
  ],
};
