import type { Topic } from "@/data/types";
import { images } from "@/data/content";

/**
 * Product pages: /garments/… and /private-label.
 * Quantities, weights and times repeat what /garments and /moq-terms say (src/data/guides.ts):
 * if you change them there, change them here too.
 */

const UPDATED = "2026-12-25";
const GARMENTS = [{ label: "Garments", href: "/garments" }];
const SERVED = ["India", "Worldwide"];
const TIMES = [
  { label: "Samples", value: "7–10 days" },
  { label: "Bulk production", value: "30–45 days" },
];

export const productTopics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    path: "/garments/t-shirts",
    label: "T-shirts",
    blurb: "Regular-fit cotton T-shirts from 160 to 200 GSM, plain or printed, with your label.",
    trail: GARMENTS,
    seo: {
      title: "T-Shirt Manufacturer in Tiruppur, India | Remind Me",
      description:
        "Custom T-shirts made in bulk in Palladam, Tiruppur: 160–200 GSM cotton jersey, crew or V-neck, your print and label. From 100 pieces per colour.",
    },
    overline: "T-SHIRT MANUFACTURER",
    heading: "T-Shirts Made in Bulk, the Way You Specify Them.",
    intro:
      "Remind Me Clothing is a T-shirt manufacturer in Palladam, Tiruppur (Tirupur), India. We cut, sew, print and pack regular-fit T-shirts for brands, events and businesses. Orders start at 300 pieces per style and 100 per colour, with samples in 7–10 days and bulk production in 30–45 days.",
    service: "T-shirt manufacturing",
    areaServed: SERVED,
    quote: "Regular-Fit T-Shirt",
    visual: { shape: "tee" },
    glance: [
      { label: "Minimum per style", value: "300 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Sizes per colour", value: "Up to 5" },
      { label: "Fabric weight", value: "160–200 GSM" },
      { label: "Fabric", value: "Cotton, organic cotton, cotton-poly" },
      { label: "Decoration", value: "Screen print, DTF, embroidery" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "Which GSM should your T-shirt be?" },
      {
        type: "p",
        text: "For an everyday T-shirt, 180 GSM cotton single jersey is the safest choice. It is light enough for Indian weather, thick enough that a white T-shirt doesn't show through easily, and firm enough to carry a print.",
      },
      {
        type: "table",
        caption: "T-shirt weights and what they suit",
        headers: ["Weight", "How it feels", "Good for"],
        rows: [
          ["160 GSM", "Light and soft, hangs close to the body", "Hot weather, giveaways, layering. Check white for show-through."],
          ["180 GSM", "Balanced, keeps its shape", "Everyday retail T-shirts, brand merchandise, staff T-shirts"],
          ["200 GSM", "Fuller and firmer", "Premium basics and T-shirts that should feel expensive"],
        ],
      },
      {
        type: "p",
        text: "From 220 GSM upwards a T-shirt becomes a different product: see [oversized T-shirts](/garments/oversized-t-shirts). For all weights side by side, read the [T-shirt GSM guide](/blog/t-shirt-gsm-guide).",
      },
      { type: "h2", text: "Cotton, cotton-poly or organic cotton?" },
      {
        type: "ul",
        items: [
          "**100% cotton** is soft and breathable, takes every common print and is what most shoppers expect. Combed cotton is smoother than ordinary carded cotton.",
          "**Cotton-poly** dries faster, creases less and shrinks less. It suits T-shirts that are washed every day, such as staff T-shirts.",
          "**Organic cotton** feels the same as good combed cotton. If your customers will ask for a certificate, tell us before sampling, because the fabric has to be bought with it.",
        ],
      },
      { type: "h2", text: "What you decide, and what we suggest" },
      {
        type: "p",
        text: "Send only a photo and we can suggest the rest. If you already know what you want, these are the points we confirm with you on the sample:",
      },
      {
        type: "ul",
        items: [
          "**Fit:** regular, slim or relaxed, for men, women or unisex.",
          "**Neck:** crew or V-neck, with the rib width you prefer and a neck tape inside.",
          "**Sleeves and hem:** double-needle stitching is standard for a clean, strong edge.",
          "**Colour:** from the mill's shade card, or matched to a Pantone number or cloth swatch.",
          "**Label and packing:** printed or woven neck label, care label, swing tag, single polybag.",
        ],
      },
      { type: "h2", text: "Which print works best on a T-shirt?" },
      {
        type: "p",
        text: "For one to six flat colours in bulk, screen printing lasts longest and costs least per piece. For full-colour artwork or smaller quantities, choose DTF. For a small chest logo that should look formal, choose embroidery on 180 GSM or heavier. Our [printing guide](/printing) compares all methods.",
      },
      { type: "h2", text: "What to send for an exact quote" },
      {
        type: "ol",
        items: [
          "A design file, reference photo or sample T-shirt.",
          "The quantity for each colour and size.",
          "The fabric and GSM, or simply \"like this one\".",
          "The artwork, its size in centimetres and its position.",
          "How you want it labelled and packed, where it is going and when you need it.",
        ],
      },
    ],
    faq: [
      {
        q: "What is the minimum order for custom T-shirts?",
        a: "300 pieces per style and 100 pieces per colour, with up to 5 sizes in each colour. One style in three colours of 100 pieces each meets the minimum. If you need fewer, ask us: we'll tell you honestly what is possible.",
      },
      {
        q: "Can I order plain T-shirts without a print?",
        a: "Yes. Printing is optional. Plain T-shirts are made in your fabric, weight, colour and fit, with your own label, and the same minimums apply.",
      },
      {
        q: "Will the T-shirts shrink after washing?",
        a: "Every cotton knit relaxes a little in its first washes. Ask for pre-shrunk (compacted) fabric to keep this small, and wash your sample two or three times before you approve it. Garment measurements carry a tolerance of ±1–2 cm.",
      },
      {
        q: "Can you match our brand colour?",
        a: "Yes. Send a Pantone number or a piece of cloth in the right colour. The fabric is dyed to a small test swatch (lab dip) that you approve first, and the bulk follows it within normal dye-lot variation.",
      },
    ],
    related: ["/garments/oversized-t-shirts", "/garments/polo-t-shirts", "/blog/t-shirt-gsm-guide", "/blog/dtf-vs-screen-printing-vs-dtg"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/oversized-t-shirts",
    label: "Oversized T-shirts",
    blurb: "Drop-shoulder streetwear tees in heavy 220–300 GSM cotton, with puff print or washes.",
    trail: GARMENTS,
    seo: {
      title: "Oversized T-Shirt Manufacturer, Tiruppur | Remind Me",
      description:
        "Oversized and streetwear T-shirts made to order in Tiruppur: 220–300 GSM combed cotton, drop shoulder, puff print, acid wash. From 100 pieces per colour.",
    },
    overline: "OVERSIZED & STREETWEAR TEES",
    heading: "Oversized Tees With the Weight to Hold Their Shape.",
    intro:
      "We manufacture oversized and streetwear T-shirts in Palladam, Tiruppur, for clothing brands in India and abroad: 220–300 GSM cotton, drop shoulders, a boxy body and a wide rib collar, finished with puff print, screen print or a garment wash. Orders start at 300 pieces per style and 100 per colour.",
    service: "Oversized T-shirt manufacturing",
    areaServed: SERVED,
    quote: "Oversized / Streetwear Tee",
    visual: { shape: "oversized" },
    glance: [
      { label: "Minimum per style", value: "300 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Sizes per colour", value: "Up to 5" },
      { label: "Fabric weight", value: "220–300 GSM" },
      { label: "Fabric", value: "Heavy jersey, combed cotton" },
      { label: "Decoration", value: "Puff, screen print, washes" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "Oversized is a pattern, not a bigger size" },
      {
        type: "p",
        text: "A T-shirt two sizes too large has a loose neck, a long body and sleeves that flap. A real oversized T-shirt is drawn differently, and this is what your customers notice when they put it on:",
      },
      {
        type: "ul",
        items: [
          "**Shoulder:** the seam drops a few centimetres down the arm.",
          "**Chest:** wide and straight, so the body looks boxy.",
          "**Neck:** stays close, with a wider and firmer rib collar.",
          "**Length:** only slightly longer than normal, or cropped if you prefer.",
          "**Sleeve:** longer and wider, ending near the elbow.",
        ],
      },
      { type: "h2", text: "Which GSM for an oversized T-shirt?" },
      {
        type: "p",
        text: "240 GSM is a good starting point for a first oversized T-shirt. It is heavy enough to stand away from the body and still wearable in Indian weather for most of the year.",
      },
      {
        type: "table",
        caption: "Weights for oversized T-shirts",
        headers: ["Weight", "Look and feel", "Choose it when"],
        rows: [
          ["220 GSM", "Relaxed, still drapes a little", "Your customers live in hot, humid cities, or price matters most"],
          ["240 GSM", "Boxy, clean folds, prints sit flat", "You want the typical streetwear look for all-year sale"],
          ["260–280 GSM", "Dense and structured", "It is a premium drop, or carries a large puff print"],
          ["300 GSM", "Very heavy, almost like a light sweatshirt", "It is a statement piece or meant for cooler months. Freight costs more."],
        ],
      },
      { type: "h2", text: "Prints and washes that suit heavy cotton" },
      {
        type: "ul",
        items: [
          "**Puff and high-density print** rises from the fabric. It needs a stable, heavy knit underneath, which is why it looks better here than on a thin T-shirt.",
          "**Screen print** gives large back graphics that survive many washes.",
          "**Acid and enzyme wash** gives a faded, vintage surface. Every piece comes out slightly different, and that is the point of it.",
          "**Garment dyeing** colours the finished T-shirt, so seams and edges fade softly with wear.",
        ],
      },
      {
        type: "note",
        title: "Washing and printing together",
        text: "Decide early whether the print goes on before or after the wash. Before gives a worn print, after gives a crisp one on a faded T-shirt. We sample it the way it will be made, because the two look completely different.",
      },
      { type: "h2", text: "The collar is where cheap oversized tees fail" },
      {
        type: "p",
        text: "A heavy body pulls on a thin collar, and after five washes the neck looks wavy. Ask for a rib that is wide enough, has some stretch and is matched to the weight of the body. Put your sample through several washes and look at the neck first.",
      },
      { type: "h2", text: "Planning a first drop with 300 pieces" },
      {
        type: "p",
        text: "One design in three colours of 100 pieces is the usual way to start. With five sizes, that is about 20 pieces per size and colour, more in M and L. Our article on [splitting 300 pieces into colours and sizes](/blog/clothing-moq-size-ratio) shows the numbers, and [how to start a clothing brand](/blog/how-to-start-a-clothing-brand-in-india) covers everything before that.",
      },
    ],
    faq: [
      {
        q: "What is the MOQ for oversized T-shirts?",
        a: "300 pieces per style and 100 pieces per colour, with up to 5 sizes per colour. Three colours of 100 pieces in the same style is a complete order.",
      },
      {
        q: "Can you copy the fit of a T-shirt I already like?",
        a: "Yes. Send us that T-shirt or its measurements. We measure it, make your pattern and sample it in your fabric. You try the sample on, tell us what to change, and we go into bulk only after you approve it.",
      },
      {
        q: "Do you make acid-wash T-shirts?",
        a: "Yes, acid and enzyme washes are available on heavy cotton T-shirts. The wash changes the size and feel slightly, so the sample is washed exactly as the bulk will be.",
      },
      {
        q: "Should an oversized T-shirt be heavy jersey or French terry?",
        a: "Heavy single jersey is the usual fabric up to about 300 GSM: smooth on both sides and it drapes like a T-shirt. French terry has loops inside and feels like a light sweatshirt, so choose it for half-sleeve sweat tops.",
      },
    ],
    related: ["/garments/hoodies-sweatshirts", "/private-label", "/blog/clothing-moq-size-ratio", "/blog/t-shirt-gsm-guide"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/polo-t-shirts",
    label: "Polo T-shirts",
    blurb: "Pique polos from 200 to 240 GSM with flat-knit collars, embroidery and tipping.",
    trail: GARMENTS,
    seo: {
      title: "Polo T-Shirt Manufacturer, Tiruppur | Remind Me",
      description:
        "Custom polo T-shirts made in Tiruppur: cotton, honeycomb or dri-fit pique, 200–240 GSM, flat-knit collar, embroidered logo. From 100 pieces per colour.",
    },
    overline: "POLO T-SHIRT MANUFACTURER",
    heading: "Polo T-Shirts With Collars That Stay Flat.",
    intro:
      "We manufacture custom polo T-shirts in Palladam, Tiruppur, for companies, schools, clubs and clothing brands. They come in cotton, honeycomb or dri-fit pique from 200 to 240 GSM, with a flat-knit collar and your embroidered or printed logo. Orders start at 300 pieces per style and 100 per colour.",
    service: "Polo T-shirt manufacturing",
    areaServed: SERVED,
    quote: "Polo T-Shirt",
    visual: { shape: "polo" },
    glance: [
      { label: "Minimum per style", value: "300 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Sizes per colour", value: "Up to 5" },
      { label: "Fabric weight", value: "200–240 GSM" },
      { label: "Fabric", value: "Cotton, honeycomb, dri-fit pique" },
      { label: "Decoration", value: "Embroidery, woven badge, print" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "Which pique should you choose?" },
      {
        type: "p",
        text: "Pique is the textured knit that makes a polo look like a polo. The texture lifts the fabric off the skin, so it feels cooler than plain jersey of the same weight.",
      },
      {
        type: "table",
        caption: "Pique fabrics compared",
        headers: ["Fabric", "What it is like", "Best use"],
        rows: [
          ["Cotton or cotton-poly pique", "Classic fine texture, soft, takes embroidery well", "Office, retail and brand polos"],
          ["Honeycomb pique", "Larger, more visible texture and a fuller feel", "Premium polos and gifts"],
          ["Dri-fit pique", "Polyester, light, dries quickly, does not fade easily", "Outdoor teams, delivery staff, sports clubs"],
        ],
      },
      { type: "h2", text: "Collar, cuffs and placket" },
      {
        type: "p",
        text: "The collar decides how a polo looks after thirty washes. A flat-knit collar is knitted in one piece to the size of the garment, not cut from cloth, so its edges don't fray or curl.",
      },
      {
        type: "ul",
        items: [
          "**Tipping:** one or two contrast stripes on collar and cuffs, knitted in and not printed. Decide the colours early, because collars are knitted for your order.",
          "**Placket:** two or three buttons, in the body colour or in contrast.",
          "**Sleeve:** flat-knit cuff for a classic look, plain hem for a sporty one.",
          "**Side slits and a longer back** help when the polo is worn untucked.",
        ],
      },
      { type: "h2", text: "Embroidered or printed logo?" },
      {
        type: "p",
        text: "Choose embroidery for a chest logo up to about 9 cm wide. It looks formal and lasts as long as the polo. Two limits to know: thread cannot show gradients, and letters should be at least 5 mm high to stay readable. For a large back print or a logo with fine detail, use screen print or DTF.",
      },
      {
        type: "note",
        title: "Ordering for a team?",
        text: "Corporate and school orders have a lower minimum of 200 pieces per style. See [corporate uniforms](/garments/corporate-uniforms) and [school uniforms](/garments/school-uniforms).",
      },
    ],
    faq: [
      {
        q: "What is the minimum order for polo T-shirts?",
        a: "300 pieces per style and 100 pieces per colour. For corporate and school uniforms it is 200 pieces per style and 100 per colour.",
      },
      {
        q: "Can the collar be a different colour from the body?",
        a: "Yes. Collar and cuffs can be in a contrast colour, or in the body colour with contrast tipping lines. They are knitted for your order, so please fix the colours before sampling.",
      },
      {
        q: "What file do you need for logo embroidery?",
        a: "A vector file (AI, EPS, PDF or SVG) is best, with the size in centimetres and the thread colours or Pantone numbers. A clear PNG also works for a first sample.",
      },
      {
        q: "Which polo fabric is best for people who work outdoors?",
        a: "Dri-fit pique. It is polyester, so sweat spreads and dries quickly and the colour holds up well in the sun. If your team prefers the feel of cotton, a cotton-poly pique is the middle way.",
      },
    ],
    related: ["/garments/corporate-uniforms", "/garments/school-uniforms", "/garments/t-shirts", "/printing"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/hoodies-sweatshirts",
    label: "Hoodies & sweatshirts",
    blurb: "French terry and brushed fleece from 260 to 400 GSM, for brands, colleges and teams.",
    trail: GARMENTS,
    seo: {
      title: "Hoodie & Sweatshirt Manufacturer, Tiruppur | Remind Me",
      description:
        "Custom hoodies and sweatshirts made in Tiruppur: French terry or brushed fleece, 260–400 GSM, puff print or embroidery. From 100 pieces per colour.",
    },
    overline: "HOODIES & SWEATSHIRTS",
    heading: "Hoodies and Sweatshirts, From Light Terry to Heavy Fleece.",
    intro:
      "We manufacture custom hoodies and sweatshirts in Palladam, Tiruppur, for streetwear labels, colleges, companies and teams. Choose French terry or brushed fleece from 260 to 400 GSM, with embroidery, puff print or DTF. Orders start at 300 pieces per style and 100 per colour.",
    service: "Hoodie and sweatshirt manufacturing",
    areaServed: SERVED,
    quote: "Hoodie",
    visual: { shape: "hoodie" },
    glance: [
      { label: "Minimum per style", value: "300 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Sizes per colour", value: "Up to 5" },
      { label: "Fabric weight", value: "260–400 GSM" },
      { label: "Fabric", value: "French terry, fleece, loopknit" },
      { label: "Decoration", value: "Embroidery, puff, DTF, applique" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "French terry or fleece?" },
      {
        type: "p",
        text: "Choose French terry if the hoodie should be worn most of the year, and brushed fleece if it has to keep someone warm. Both look the same from outside.",
      },
      { type: "figure", name: "terry-fleece" },
      { type: "h2", text: "Weights that work" },
      {
        type: "table",
        caption: "Hoodie and sweatshirt weights",
        headers: ["Weight", "Fabric", "Suits"],
        rows: [
          ["260–280 GSM", "French terry or loopknit", "Light sweatshirts, air-conditioned offices, mild Indian winters"],
          ["300–320 GSM", "French terry or light fleece", "All-round hoodies for college, merch and first drops"],
          ["340–400 GSM", "Brushed fleece", "North Indian winters, hill stations, Europe and the UK in autumn"],
        ],
      },
      { type: "h2", text: "Details that decide the quality" },
      {
        type: "ul",
        items: [
          "**Hood:** lined with jersey or with the same fabric. A lined hood stands up properly instead of collapsing.",
          "**Pocket:** a kangaroo pocket with reinforced corners, because that is where hoodies tear first.",
          "**Rib:** cuffs and hem with enough stretch to spring back.",
          "**Drawcord:** flat or round, with metal, plastic or knotted ends. Children's hoodies should not have one at the neck: see [kidswear](/garments/kidswear).",
          "**Neck on sweatshirts:** plain crew, or with the classic V-shaped insert.",
        ],
      },
      { type: "h2", text: "When to order for winter" },
      {
        type: "p",
        text: "Count back from the day you want to sell. Sampling takes 7–10 days, approval a few days and bulk production 30–45 days, so allow about two months before dispatch, plus freight.",
      },
      {
        type: "table",
        caption: "When to start a winter order",
        headers: ["You want to sell from", "Start sampling by"],
        rows: [
          ["October in north India", "Early August"],
          ["November for college and corporate orders", "Early September"],
          ["September in Europe or the UK, by sea", "Early May"],
          ["September in Europe or the UK, by air", "Early July"],
        ],
      },
      {
        type: "p",
        text: "For matching sets, add [joggers](/garments/joggers) in the same fabric and order them together, so both pieces come from one dye lot.",
      },
    ],
    faq: [
      {
        q: "What is the MOQ for custom hoodies?",
        a: "300 pieces per style and 100 pieces per colour, with up to 5 sizes per colour. The same minimum applies to sweatshirts.",
      },
      {
        q: "Can you make zip hoodies as well as pullovers?",
        a: "Send us the style you have in mind. Zip and pullover hoodies are both cut-and-sew knits. The zip, its colour and the puller are confirmed on the sample, and the MOQ and price in your quotation.",
      },
      {
        q: "Which print is best on a fleece hoodie?",
        a: "Embroidery and puff print suit the thick surface best. DTF is the choice for full-colour artwork. For large flat graphics on French terry, screen printing lasts longest.",
      },
      {
        q: "Will the inside of a fleece hoodie shed fluff?",
        a: "New brushed fleece can lose some loose fibre in the first wash or two. Good brushing and washing keep it low. Wash your sample inside out before you approve it, and check a dark T-shirt worn under it.",
      },
    ],
    related: ["/garments/joggers", "/garments/oversized-t-shirts", "/blog/french-terry-vs-fleece", "/export/uk"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/joggers",
    label: "Joggers & track pants",
    blurb: "French terry, fleece and stretch joggers from 240 to 340 GSM, alone or as a set.",
    trail: GARMENTS,
    seo: {
      title: "Jogger & Track Pant Manufacturer, Tiruppur | Remind Me",
      description:
        "Joggers and track pants made to order in Tiruppur: French terry, fleece or poly-spandex, 240–340 GSM, your waistband and branding. From 100 per colour.",
    },
    overline: "JOGGERS & TRACK PANTS",
    heading: "Joggers That Keep Their Shape at the Knee.",
    intro:
      "We manufacture joggers and track pants in Palladam, Tiruppur, for loungewear labels, sports teams, schools and streetwear brands. They come in French terry, fleece or poly-spandex from 240 to 340 GSM, alone or as a set with a hoodie. Orders start at 300 pieces per style and 100 per colour.",
    service: "Jogger and track pant manufacturing",
    areaServed: SERVED,
    quote: "Joggers & Track Pants",
    visual: { shape: "joggers" },
    glance: [
      { label: "Minimum per style", value: "300 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Sizes per colour", value: "Up to 5" },
      { label: "Fabric weight", value: "240–340 GSM" },
      { label: "Fabric", value: "French terry, fleece, poly-spandex" },
      { label: "Decoration", value: "Embroidery, transfer, screen print" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "Pick the fabric by how it will be worn" },
      {
        type: "table",
        caption: "Jogger fabrics by use",
        headers: ["Use", "Fabric", "Why"],
        rows: [
          ["Home and travel", "French terry, 240–280 GSM", "Soft, breathable and comfortable for hours"],
          ["Streetwear", "Heavy French terry, 300–340 GSM", "Holds a wide or tapered leg and matches a heavy hoodie"],
          ["Winter", "Brushed fleece, 280–340 GSM", "Warm inside, best with ribbed cuffs"],
          ["Training and school sports", "Poly-spandex, 240–260 GSM", "Stretches, dries quickly and springs back"],
        ],
      },
      { type: "h2", text: "Why joggers bag at the knee, and how to avoid it" },
      {
        type: "p",
        text: "Knees stretch the fabric every time someone sits down. A light, loosely knitted cotton doesn't spring back, so after an hour the knee looks swollen. Three things help: a denser knit, a small share of spandex in the yarn, and a little more room in the pattern at the knee. If this matters to your customers, sit in the sample for an hour before you approve it.",
      },
      { type: "h2", text: "Details to settle on the sample" },
      {
        type: "ul",
        items: [
          "**Waist:** covered elastic with a drawcord, or a flat elastic waistband with your name woven in.",
          "**Pockets:** two side pockets as standard. A zip or a back pocket is extra work, so mention it when you ask for a price.",
          "**Leg end:** ribbed cuff, open hem, or elastic inside the hem.",
          "**Leg length:** send the inside leg for every size. It is the measurement that causes most returns.",
          "**Stripe or piping** down the side for teams and schools.",
        ],
      },
      { type: "h2", text: "Ordering a matching set" },
      {
        type: "p",
        text: "Hoodie and joggers must be cut from the same dye lot, or one will look slightly greener or redder than the other in daylight. Order both together, and plan more joggers than hoodies in M and L if you will also sell them separately. See [hoodies and sweatshirts](/garments/hoodies-sweatshirts).",
      },
    ],
    faq: [
      {
        q: "What is the MOQ for joggers and track pants?",
        a: "300 pieces per style and 100 pieces per colour, with up to 5 sizes per colour. In a set, the hoodie and the joggers each count as one style.",
      },
      {
        q: "Can you make shorts in the same fabric?",
        a: "Send us the length and a reference photo. Shorts are made from the same French terry or poly-spandex as the joggers, and we confirm the MOQ and price in your quotation.",
      },
      {
        q: "Which joggers are best for school sports?",
        a: "Poly-spandex or a dense poly knit: it dries overnight, doesn't fade quickly and survives falls better than soft cotton. Add a side stripe in the school colour.",
      },
      {
        q: "Can our logo go on the leg?",
        a: "Yes. Small embroidery near the pocket is the usual choice. Heat transfer works on stretch fabric, and screen print on French terry.",
      },
    ],
    related: ["/garments/hoodies-sweatshirts", "/garments/sports-jerseys", "/garments/school-uniforms", "/blog/french-terry-vs-fleece"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/babywear",
    label: "Babywear",
    blurb: "Rompers, bodysuits and sets in soft interlock, rib and organic cotton.",
    trail: GARMENTS,
    seo: {
      title: "Babywear Manufacturer in Tiruppur, India | Remind Me",
      description:
        "Baby rompers, bodysuits and sets made in Tiruppur: soft interlock, rib or organic cotton, nickel-free snaps, water-based prints. From 150 pieces per colour.",
    },
    overline: "BABYWEAR MANUFACTURER",
    heading: "Babywear Made for Skin That Has Never Worn Clothes.",
    intro:
      "We manufacture baby rompers, bodysuits and sets in Palladam, Tiruppur, for baby brands and retailers in India and abroad. We use soft interlock, rib or organic cotton from 160 to 220 GSM, with flat seams, nickel-free snaps and water-based prints. Orders start at 500 pieces per style and 150 per colour.",
    service: "Babywear manufacturing",
    areaServed: SERVED,
    quote: "Baby Romper / Bodysuit",
    visual: { shape: "romper" },
    glance: [
      { label: "Minimum per style", value: "500 pieces" },
      { label: "Minimum per colour", value: "150 pieces" },
      { label: "Sizes per colour", value: "Up to 6" },
      { label: "Fabric weight", value: "160–220 GSM" },
      { label: "Fabric", value: "Interlock, rib, organic cotton" },
      { label: "Decoration", value: "Water-based print, soft embroidery" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "The best fabric for baby clothes" },
      {
        type: "p",
        text: "Interlock cotton is the best all-round fabric for baby clothes. It is smooth on both sides, has no rough back to rub the skin and stretches enough for dressing a baby who won't sit still.",
      },
      {
        type: "table",
        caption: "Fabrics for babywear",
        headers: ["Fabric", "Why it suits babies", "Typical use"],
        rows: [
          ["Interlock, 160–200 GSM", "Smooth inside and outside, holds its shape", "Rompers, sleepsuits, sets"],
          ["Rib, 180–220 GSM", "Very stretchy, easy over the head", "Bodysuits, leggings, caps"],
          ["Organic cotton", "Grown without synthetic pesticides, often asked for by parents", "Newborn ranges and gift sets"],
        ],
      },
      { type: "h2", text: "Small details that parents notice" },
      {
        type: "ul",
        items: [
          "**Neck:** envelope shoulders or a front opening, so nothing has to be forced over the head.",
          "**Snaps:** nickel-free, pressed through a reinforced strip so they don't pull out of the fabric.",
          "**Seams:** flat, with no hard thread ends inside.",
          "**Label:** printed, or placed outside, because a woven label at the neck scratches.",
          "**Decoration:** water-based print with almost no surface, or small embroidery with a soft backing.",
        ],
      },
      { type: "h2", text: "Safety: no cords, no loose parts" },
      {
        type: "p",
        text: "We advise against drawcords, long ribbons and glued-on trims on anything for babies. Many countries restrict them by law. If you sell in the United States, children's products also need third-party testing and a certificate: see [garments for the USA](/export/usa). Tell us your market before sampling, so the right trims and test pieces are planned from the start.",
      },
      { type: "h2", text: "Sizes and sets" },
      {
        type: "p",
        text: "Baby sizes go by age: newborn, 0–3, 3–6, 6–12, 12–18 and 18–24 months. Up to six sizes fit into one colour at the standard minimum. For gift sets of romper, cap and bib, each part can use the same fabric, which keeps the quantities within reach.",
      },
      {
        type: "p",
        text: "More on fabrics, weights by season and washing: [the baby clothes fabric guide](/blog/baby-clothes-fabric-guide). For older children, see [kidswear](/garments/kidswear).",
      },
    ],
    faq: [
      {
        q: "What is the minimum order for baby clothes?",
        a: "500 pieces per style and 150 pieces per colour, with up to 6 sizes per colour. It is higher than for adult T-shirts because each piece uses little fabric, and fabric is knitted and dyed in minimum lots.",
      },
      {
        q: "Do you make organic cotton babywear?",
        a: "Organic cotton can be sourced for your order. If your customers or your market need a certificate for the fabric or the finished garment, tell us before sampling: we will say what can be supplied and what it means for price and time.",
      },
      {
        q: "Which prints are safe for baby clothes?",
        a: "Water-based prints are the usual choice, because the ink goes into the fabric and leaves no thick layer on it. Heavy rubber prints, glitter and anything that can peel off don't belong on babywear.",
      },
      {
        q: "Can one print be used on rompers, caps and bibs?",
        a: "Yes, and it is a good way to start a range. One print and one fabric across several products gives a full collection without many small fabric lots.",
      },
    ],
    related: ["/garments/kidswear", "/blog/baby-clothes-fabric-guide", "/export/usa", "/private-label"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/kidswear",
    label: "Kidswear",
    blurb: "T-shirts, sets and hoodies for ages 2 to 14, sized by height and made to be washed often.",
    trail: GARMENTS,
    seo: {
      title: "Kidswear Manufacturer in Tiruppur, India | Remind Me",
      description:
        "Kids T-shirts, sets and hoodies made in Tiruppur: soft 150–200 GSM cotton, water-based prints, sizes by height. From 150 pieces per colour, 500 per style.",
    },
    overline: "KIDSWEAR MANUFACTURER",
    heading: "Kidswear That Survives the Playground and the Wash.",
    intro:
      "We manufacture kids' T-shirts, sets, joggers and hoodies in Palladam, Tiruppur, for children's brands, retailers and schools. T-shirts are soft cotton from 150 to 200 GSM with water-based or DTF prints, sized by height as well as age. Orders start at 500 pieces per style and 150 per colour.",
    service: "Kidswear manufacturing",
    areaServed: SERVED,
    quote: "Kids T-Shirt & Set",
    visual: { shape: "kidsTee" },
    glance: [
      { label: "Minimum per style", value: "500 pieces" },
      { label: "Minimum per colour", value: "150 pieces" },
      { label: "Sizes per colour", value: "Up to 6" },
      { label: "Fabric weight", value: "150–200 GSM" },
      { label: "Fabric", value: "Jersey, interlock, organic cotton" },
      { label: "Decoration", value: "Water-based print, DTF, applique" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "Size by height, not only by age" },
      {
        type: "p",
        text: "Two six-year-olds can differ by 15 cm. Parents buy by age, but clothes fit by height, so print both on the label. This is the height scale commonly used for children's clothing in Europe, and a good base for an Indian range as well:",
      },
      {
        type: "table",
        caption: "Children's sizes by age and height",
        headers: ["Age", "Height"],
        rows: [
          ["2–3 years", "98 cm"],
          ["3–4 years", "104 cm"],
          ["5–6 years", "116 cm"],
          ["7–8 years", "128 cm"],
          ["9–10 years", "140 cm"],
          ["11–12 years", "152 cm"],
          ["13–14 years", "164 cm"],
        ],
      },
      {
        type: "p",
        text: "Six sizes fit into one colour at the standard minimum. If you want the whole range from 2 to 14 years, split it into two groups with two patterns. A 14-year-old's T-shirt is not simply a larger toddler's T-shirt.",
      },
      { type: "h2", text: "What makes kidswear last" },
      {
        type: "ul",
        items: [
          "**Fabric:** 160–180 GSM cotton jersey or interlock. Lighter fabric tears, heavier fabric is too hot for play.",
          "**Colour:** darker or mid shades for play clothes, and printed instead of plain fronts, because stains show less.",
          "**Neck:** a rib with real stretch, so it goes over the head and still lies flat.",
          "**Seams:** double-stitched shoulders and armholes.",
          "**Room to grow:** a slightly longer body and hem.",
        ],
      },
      { type: "h2", text: "Drawcords: the rule every children's brand should know" },
      {
        type: "p",
        text: "Cords at the neck or hood of children's clothing can catch on play equipment, lifts and vehicle doors. In the United States, hood and neck drawstrings on children's outerwear in sizes 2T to 12 are treated as a substantial product hazard, and in Europe the standard EN 14682 limits cords on clothes for children up to 14. Our advice for every market: use an elastic hood or snaps, and leave the cord out.",
      },
      { type: "h2", text: "Good first products" },
      {
        type: "p",
        text: "Start with one T-shirt body in two or three colours and change only the print. You reach the minimum with one fabric and still show a full rail. A T-shirt and shorts set in the same colours is the natural second step.",
      },
    ],
    sources: [
      { label: "US Consumer Product Safety Commission: drawstrings in children's upper outerwear", href: "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Drawstrings-in-Childrens-Upper-Outerwear" },
      { label: "BSI: EN 14682:2014, safety of children's clothing, cords and drawstrings (preview)", href: "https://webstore.ansi.org/preview-pages/BSI/preview_30258353.pdf" },
    ],
    faq: [
      {
        q: "What is the MOQ for kids' clothing?",
        a: "500 pieces per style and 150 pieces per colour, with up to 6 sizes per colour. If you want several prints on the same T-shirt body and colour, tell us: we'll say how many designs are sensible for your quantity.",
      },
      {
        q: "Which print is best for kids' T-shirts?",
        a: "Water-based print for a soft feel on light colours, and DTF for bright full-colour characters on any colour. Avoid very large plastic-like prints: they are hot to wear and crack when stretched.",
      },
      {
        q: "Can you make matching sets for siblings or parent and child?",
        a: "Yes. The same fabric, colour and artwork can be used for adult and children's sizes. Each size group needs its own pattern and counts as its own style for the minimum quantity.",
      },
      {
        q: "Can we use cartoon characters on kidswear?",
        a: "Only if you hold a licence for them. We print artwork that you own or are licensed to use, and you confirm that with the order.",
      },
    ],
    related: ["/garments/babywear", "/garments/school-uniforms", "/garments/t-shirts", "/blog/clothing-moq-size-ratio"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/sports-jerseys",
    label: "Sports jerseys & activewear",
    blurb: "Sublimated jerseys with names and numbers from 100 pieces, plus tank tops and training wear.",
    trail: GARMENTS,
    seo: {
      title: "Sports Jersey Manufacturer in Tiruppur | Remind Me",
      description:
        "Custom sublimated sports jerseys made in Tiruppur: cricket, football, kabaddi and running, names and numbers included. From 100 pieces in any design mix.",
    },
    overline: "SPORTS JERSEYS & ACTIVEWEAR",
    heading: "Sports Jerseys Printed Into the Fabric, Not Onto It.",
    intro:
      "We manufacture custom sports jerseys and activewear in Palladam, Tiruppur, for clubs, schools, tournaments and sports brands. Sublimated jerseys start at 100 pieces in any mix of designs and sizes, with a different name and number on each one. Fabric is polyester dri-fit, micro-mesh or interlock from 140 to 180 GSM.",
    service: "Sports jersey and activewear manufacturing",
    areaServed: SERVED,
    quote: "Sports Jersey",
    visual: { shape: "jersey" },
    glance: [
      { label: "Minimum order", value: "100 pieces" },
      { label: "Designs", value: "Any mix" },
      { label: "Sizes", value: "All sizes" },
      { label: "Fabric weight", value: "140–180 GSM" },
      { label: "Fabric", value: "Dri-fit, micro-mesh, interlock poly" },
      { label: "Decoration", value: "Sublimation, transfer, numbering" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "Why teams choose sublimation" },
      {
        type: "p",
        text: "In sublimation, heat turns the dye into gas and it bonds inside the polyester fibre. Nothing sits on the surface, so the jersey stays light and breathable, and the design cannot crack or peel. Colours, sponsors, names and numbers are all part of one print, so ten colours are no more work than two.",
      },
      {
        type: "note",
        title: "Two limits",
        text: "Sublimation works only on polyester, and only on a white or light base. For cotton T-shirts, choose [screen print or DTF](/printing) instead.",
      },
      { type: "h2", text: "Which fabric for which sport?" },
      {
        type: "table",
        caption: "Jersey fabrics by sport",
        headers: ["Sport", "Fabric", "Why"],
        rows: [
          ["Cricket, volleyball, e-sports", "Dri-fit, 150–160 GSM", "Light, smooth surface, prints look sharp"],
          ["Football, running", "Micro-mesh, 140–150 GSM", "Tiny holes let heat out during constant movement"],
          ["Kabaddi, basketball", "Interlock poly, 160–180 GSM", "Stronger when players pull on it"],
        ],
      },
      { type: "h2", text: "How to send names, numbers and sizes" },
      {
        type: "p",
        text: "Most mistakes in team orders are typing mistakes. Send one spreadsheet with four columns: size, name exactly as it should be printed, number, and half or full sleeve. Then ask two people to check it. We print what the list says.",
      },
      {
        type: "ul",
        items: [
          "Send logos as vector files (AI, EPS, SVG or PDF). A logo copied from a website looks blurred at chest size.",
          "Name the exact team colours with Pantone or CMYK values.",
          "Add two or three spare jerseys in common sizes, without a name. Someone always joins late.",
        ],
      },
      { type: "h2", text: "Tank tops, vests and training wear" },
      {
        type: "p",
        text: "Beyond jerseys we make tank tops and vests from 140 to 200 GSM in cotton jersey, rib or lycra jersey, training T-shirts, shorts and [track pants](/garments/joggers). For these the standard minimum applies: 300 pieces per style and 100 per colour.",
      },
    ],
    faq: [
      {
        q: "What is the minimum order for custom team jerseys?",
        a: "100 pieces for sublimated jerseys, in any mix of designs and sizes. Several teams can share one order, so a tournament with seven teams of fifteen players already meets it.",
      },
      {
        q: "Can every jersey have a different name and number?",
        a: "Yes, at no extra print step: names and numbers are part of the sublimation design. Send a checked list with size, name and number for each player.",
      },
      {
        q: "Do sublimated jerseys fade?",
        a: "The dye sits inside the fibre, so it doesn't crack or peel and holds its colour very well in washing. Wash inside out in cold water, and dry in the shade to keep strong colours bright.",
      },
      {
        q: "Can we reorder two or three jerseys later?",
        a: "The minimum applies to every production run, so a few extra pieces later are difficult. Order spare jerseys without a name in common sizes together with the main order.",
      },
    ],
    related: ["/garments/school-uniforms", "/garments/joggers", "/printing", "/garments/corporate-uniforms"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/corporate-uniforms",
    label: "Corporate uniforms",
    blurb: "Polos, T-shirts and sweatshirts for staff, retail, hotels and restaurants, from 200 pieces.",
    trail: GARMENTS,
    seo: {
      title: "Corporate Uniform Manufacturer, Tiruppur | Remind Me",
      description:
        "Staff polos, T-shirts and sweatshirts made in Tiruppur for offices, shops, hotels and factories, with your embroidered logo. From 200 pieces per style.",
    },
    overline: "CORPORATE UNIFORMS",
    heading: "Staff Uniforms People Don't Mind Wearing.",
    intro:
      "We manufacture knitted corporate uniforms in Palladam, Tiruppur: polos, T-shirts and sweatshirts for offices, shops, restaurants, hotels, factories and delivery teams anywhere in India. Orders start at 200 pieces per style and 100 per colour in the full range of sizes, with your logo embroidered or printed.",
    service: "Corporate uniform manufacturing",
    areaServed: SERVED,
    quote: "Corporate Uniforms",
    visual: { image: images.qualityInspection },
    glance: [
      { label: "Minimum per style", value: "200 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Sizes", value: "Full size run" },
      { label: "Fabric weight", value: "180–280 GSM" },
      { label: "Garments", value: "Polos, T-shirts, sweatshirts" },
      { label: "Logo", value: "Embroidery, badge, print" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "Choose the garment by the job" },
      {
        type: "p",
        text: "Uniforms are washed three times a week and worn for nine hours. What looks good in the meeting room is often wrong on the shop floor, so start with what the person does all day.",
      },
      {
        type: "table",
        caption: "Uniforms by type of work",
        headers: ["Team", "What works", "Why"],
        rows: [
          ["Office and front desk", "Cotton-rich pique polo, 220 GSM", "Looks smart, takes a clean embroidered logo"],
          ["Shops and restaurants", "Cotton-poly polo or T-shirt, dark colour", "Dries overnight, stains show less"],
          ["Factory and warehouse", "Cotton-poly T-shirt, 180–200 GSM", "Hard-wearing, quick to wash, large back print for the department"],
          ["Delivery and field staff", "Dri-fit pique polo", "Light, dries on the body, keeps its colour in the sun"],
          ["Hotels and events", "Polo with contrast collar, sweatshirt for evenings", "Easy to recognise from a distance"],
        ],
      },
      { type: "h2", text: "Getting the sizes right for a whole team" },
      {
        type: "p",
        text: "Asking people for \"M or L\" gives wrong answers, because every brand's M is different. Use a size set instead: one sample in every size. People try it on, and you write down what fits. It takes one afternoon and avoids most exchanges.",
      },
      {
        type: "ul",
        items: [
          "Order women's and men's fits separately if both are on the team.",
          "Include XXL and larger from the start. Adding them later is a new production run.",
          "Order about 10% extra for people who join during the year.",
        ],
      },
      { type: "h2", text: "Repeat orders that match" },
      {
        type: "p",
        text: "A company buys the same uniform again and again. Keep one approved, unwashed piece of every garment as your reference. The next order is dyed and sewn to match it, within normal dye-lot variation. It also helps to keep the logo file, thread numbers and position in one document.",
      },
      {
        type: "note",
        title: "GST and invoices",
        text: "Our prices are quoted without GST, and GST is added on the invoice. Give us your company's GSTIN when you ask for the quotation, so it appears correctly from the start.",
      },
    ],
    faq: [
      {
        q: "What is the minimum order for company uniforms?",
        a: "200 pieces per style and 100 pieces per colour, across the full range of sizes. A company with 100 employees usually reaches it with two pieces per person.",
      },
      {
        q: "Can we try the sizes before ordering?",
        a: "Yes. Ask for a size set together with the sample, and we'll quote both. The sample charge is adjusted against your bulk order.",
      },
      {
        q: "Can the uniforms be packed for each branch?",
        a: "Orders are packed to your requirement. Send a list of branches with sizes and quantities before production ends, and arrange the transport from Tiruppur with your courier or transporter.",
      },
      {
        q: "Do you also make woven shirts and trousers?",
        a: "No. We make knitted garments: polos, T-shirts, sweatshirts, hoodies and track pants. For formal woven shirts you need a different kind of factory.",
      },
    ],
    related: ["/garments/polo-t-shirts", "/garments/school-uniforms", "/garment-manufacturer-india", "/blog/custom-t-shirt-cost-factors"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garments/school-uniforms",
    label: "School uniforms",
    blurb: "School polos, house T-shirts, sports uniforms and track pants, from 200 pieces per style.",
    trail: GARMENTS,
    seo: {
      title: "School Uniform Manufacturer, Tiruppur | Remind Me",
      description:
        "Knitted school uniforms made in Tiruppur: polos, house T-shirts, PT uniforms, track pants and sweatshirts. From 200 pieces per style. Plan for June.",
    },
    overline: "SCHOOL UNIFORMS",
    heading: "School Uniforms Ready Before the First Bell.",
    intro:
      "We manufacture knitted school uniforms in Palladam, Tiruppur: polos, house-colour T-shirts, sports uniforms, track pants and sweatshirts for schools and uniform suppliers across India. Orders start at 200 pieces per style and 100 per colour, in the full range of sizes from kindergarten to class 12.",
    service: "School uniform manufacturing",
    areaServed: SERVED,
    quote: "School Uniforms",
    visual: { image: images.bulkProduction },
    glance: [
      { label: "Minimum per style", value: "200 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Sizes", value: "Full size run" },
      { label: "Fabric weight", value: "160–280 GSM" },
      { label: "Garments", value: "Polos, house tees, PT wear, track pants" },
      { label: "Logo", value: "Embroidery, print, sublimation" },
      ...TIMES,
    ],
    body: [
      { type: "h2", text: "What we make for schools" },
      {
        type: "ul",
        items: [
          "**Daily polo** in pique, with the school crest embroidered and tipping in the school colour.",
          "**House T-shirts** in four or more colours, with the house name on the back.",
          "**Sports uniform:** sublimated or printed T-shirt with [track pants](/garments/joggers) or shorts.",
          "**Sweatshirts** for the cooler months, in cotton-poly French terry or fleece.",
          "**Event T-shirts** for sports day, annual day and school trips.",
        ],
      },
      {
        type: "p",
        text: "We make knitted garments only. Woven shirts, trousers, skirts and ties come from other makers.",
      },
      { type: "h2", text: "Work backwards from the first day of school" },
      {
        type: "p",
        text: "For uniforms in June, approve the sample in February and confirm the order in March. Most delays come from late size lists, not from the sewing. Our [planning article](/blog/school-uniform-order-planning) explains each month, including how to collect sizes from hundreds of students.",
      },
      { type: "figure", name: "school-plan" },
      { type: "h2", text: "Fabrics for clothes that are washed every day" },
      {
        type: "table",
        caption: "Fabrics for school uniforms",
        headers: ["Garment", "Fabric", "Reason"],
        rows: [
          ["Daily polo", "Cotton-poly pique, 200–220 GSM", "Soft enough for a full day, keeps colour and collar through daily washing"],
          ["House T-shirt", "Cotton or cotton-poly jersey, 160–180 GSM", "Cool and easy to print"],
          ["Sports T-shirt", "Polyester dri-fit, 150–160 GSM", "Dries quickly, crest and colours can be sublimated"],
          ["Track pants", "Poly-spandex or poly knit, 240–260 GSM", "Stands up to falls and daily washing"],
        ],
      },
      { type: "h2", text: "How to order four house colours" },
      {
        type: "p",
        text: "Each colour needs 100 pieces, so four houses need 400 T-shirts of one style. A school with fewer students can print the house colour on a white T-shirt with coloured sleeves or collar, order for two years at once, or choose sublimated T-shirts, where 100 pieces in any mix of designs is enough.",
      },
    ],
    faq: [
      {
        q: "What is the minimum order for school uniforms?",
        a: "200 pieces per style and 100 pieces per colour, in the full range of sizes. For sublimated sports T-shirts it is 100 pieces in any mix of designs, which suits house colours well.",
      },
      {
        q: "When should a school order uniforms for June?",
        a: "Start with styles and size lists in January, approve the sample in February and confirm the order by the end of March. Production takes 30–45 days after approval and advance payment.",
      },
      {
        q: "Can parents order single pieces from you?",
        a: "No, we manufacture in bulk for schools and uniform suppliers. The school or its supplier orders for everyone and hands the uniforms out.",
      },
      {
        q: "Can you match the colour of our present uniform?",
        a: "Yes. Send us a garment or a piece of the cloth. The fabric is dyed to match it, and you approve the shade on a sample before the bulk starts. A small difference between dye lots is normal, so order spare pieces together with the main order.",
      },
    ],
    related: ["/garments/sports-jerseys", "/garments/polo-t-shirts", "/blog/school-uniform-order-planning", "/garments/kidswear"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/private-label",
    label: "Private label clothing",
    blurb: "Your designs, your neck label, your tags and packaging. We make the garment behind your brand.",
    seo: {
      title: "Private Label Clothing Manufacturer, India | Remind Me",
      description:
        "Private label knitwear made in Tiruppur: T-shirts, hoodies and babywear with your neck label, swing tag and packaging. From 100 pieces per colour.",
    },
    overline: "PRIVATE LABEL CLOTHING",
    heading: "Your Name on the Label. Our Hands Behind It.",
    intro:
      "Remind Me Clothing is a private label clothing manufacturer in Palladam, Tiruppur (Tirupur), India. We make knitted garments to your design and finish them with your neck label, care label, swing tag and packaging, ready to sell. Most styles start at 300 pieces per style and 100 per colour.",
    service: "Private label clothing manufacturing",
    areaServed: SERVED,
    quote: "Private Label Apparel",
    visual: { image: images.privateLabel },
    glance: [
      { label: "Minimum per style", value: "300 pieces" },
      { label: "Minimum per colour", value: "100 pieces" },
      { label: "Your branding", value: "Neck label, tag, bag, box" },
      { label: "Garments", value: "All our knitwear" },
    ],
    body: [
      { type: "h2", text: "What is private label clothing?" },
      {
        type: "p",
        text: "Private label clothing is made by a manufacturer and sold under the buyer's own brand. You decide the design, fabric and fit, and only your name appears on the garment. It differs from two things it is often confused with:",
      },
      {
        type: "table",
        caption: "Private label, white label and print on demand",
        headers: ["", "Who designs it", "What is yours", "Typical quantity"],
        rows: [
          ["Private label", "You, with our help", "Fit, fabric, colour, label, packaging", "From 300 per style"],
          ["White label", "The manufacturer", "Only the label on a ready-made garment", "Small lots from stock"],
          ["Print on demand", "The printing service", "Only the print", "One piece"],
        ],
      },
      { type: "h2", text: "Everything that can carry your brand" },
      {
        type: "ul",
        items: [
          "**Neck label:** woven for a classic look, printed for a label nobody feels.",
          "**Care label:** fibre content, washing symbols, size and origin, sewn into the side seam.",
          "**Swing tag:** card, thickness, shape and string of your choice.",
          "**Small extras:** woven hem label, embroidered detail, printed neck tape.",
          "**Packaging:** polybag, paper sleeve, tissue, or a printed box.",
        ],
      },
      {
        type: "p",
        text: "If you don't have a logo or labels yet, our design studio [Designing Portal](https://www.designingportal.com/) can create the name, logo, tags and packaging, so the design files arrive ready for production.",
      },
      { type: "h2", text: "What an Indian clothing label must show" },
      {
        type: "p",
        text: "If you sell in India, plan these four details from the start. For garments sold loose or open, where the buyer can inspect them, the government asks for:",
      },
      {
        type: "ol",
        items: [
          "Name and address of the manufacturer, marketer or brand owner (or importer, with the country of origin).",
          "An email address and phone number for customer care.",
          "The size, as S, M, L or XL and in centimetres or metres.",
          "The maximum retail price (MRP).",
        ],
      },
      {
        type: "p",
        text: "Closed packs and online listings have further rules, so check the current ones for the way you sell. Other countries ask for other details: see [the UK](/export/uk), [the USA](/export/usa), [Europe](/export/europe), [the UAE](/export/uae) and [Australia](/export/australia).",
      },
      { type: "h2", text: "From idea to packed box" },
      {
        type: "ol",
        items: [
          "You send a sketch, reference photo or sample, with the quantity and your target price.",
          "We reply with a written quotation in 1–2 days. It is valid for 15 days.",
          "We make the sample in 7–10 days. You wash it, wear it and tell us what to change.",
          "You approve the sample and pay 50% in advance. Fabric and labels are ordered.",
          "Bulk production takes 30–45 days. Pieces are checked, tagged and packed.",
          "You pay the balance and the goods leave the factory.",
        ],
      },
    ],
    sources: [
      { label: "Press Information Bureau: garments sold loose or open, required declarations (August 2022)", href: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1854289" },
      { label: "Press Information Bureau: Department of Consumer Affairs, year-end review 2022", href: "https://www.pib.gov.in/PressReleseDetailm.aspx?PRID=1885059&reg=48&lang=2" },
    ],
    faq: [
      {
        q: "What is the difference between private label and white label clothing?",
        a: "With private label, the garment is made to your design and nobody else sells it. With white label, the manufacturer has a ready-made garment and only the label changes, so other brands can sell the same one.",
      },
      {
        q: "Does your company name appear on the garments?",
        a: "The garments carry your label, tags and packaging. Some countries require the manufacturer or importer to be named on the label or pack: tell us where you sell, and we'll agree the wording with you.",
      },
      {
        q: "Can you make the labels and tags as well?",
        a: "Yes. Woven or printed neck labels, care labels, swing tags and custom packaging are sourced with your order, so everything arrives on the garment. You can also send your own.",
      },
      {
        q: "Do you accept small orders from new brands?",
        a: "New brands are welcome. The starting point is 100 pieces per colour and 300 per style. If your first order is smaller, tell us the number and the design, and we'll say honestly whether it can be made at a sensible price.",
      },
    ],
    related: ["/blog/how-to-start-a-clothing-brand-in-india", "/blog/tech-pack-checklist", "/garments/oversized-t-shirts", "/moq-terms"],
    updated: UPDATED,
  },
];
