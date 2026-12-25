import type { Topic } from "@/data/types";
import { images } from "@/data/content";

/**
 * Market pages: the factory (local buyers), India, and export.
 *
 * ⚠ Duties, taxes and label rules change. They were checked on the date in `updated`.
 *   Look them up again every few months, correct the text, then change `updated`.
 * TODO(owner): export documents you provide and countries you have shipped to. Nothing here claims either.
 */

const UPDATED = "2026-12-25";
const EXPORT = [{ label: "Export", href: "/export" }];
const ORDER = [
  { label: "Minimum order", value: "From 100 per colour" },
  { label: "Samples", value: "7–10 days" },
  { label: "Bulk production", value: "30–45 days" },
];

export const marketTopics: Topic[] = [
  /* ------------------------------------------------------------------ */
  {
    path: "/garment-factory-palladam-tiruppur",
    label: "Factory in Palladam",
    blurb: "Where we are, how to get here from Tiruppur or Coimbatore, and what to bring.",
    seo: {
      title: "Garment Factory in Palladam, Tiruppur | Remind Me",
      description:
        "Visit Remind Me Clothing in Semmipalayam, Palladam: T-shirts, uniforms, hoodies and babywear made to order. Directions from Tiruppur and Coimbatore, hours, map.",
    },
    overline: "GARMENT FACTORY · PALLADAM",
    heading: "A Garment Factory You Can Drive To.",
    intro:
      "Remind Me Clothing is a knitted garment manufacturer in Semmipalayam, near Palladam in Tiruppur district, Tamil Nadu. We make T-shirts, polos, hoodies, uniforms, jerseys and babywear for local companies, schools, clubs and brands, from 100 pieces per colour. Call +91 96009 08127 before you come.",
    service: "Garment manufacturing in Palladam, Tiruppur",
    areaServed: ["Palladam", "Tiruppur", "Coimbatore", "Tamil Nadu"],
    quote: "",
    // TODO(owner): a real photo of the building or the sewing floor belongs here. The site's photos are
    // illustrations, so this page shows a drawing: visitors should recognise the place when they arrive.
    visual: { shape: "polo" },
    glance: [
      { label: "Village and town", value: "Semmipalayam, Palladam" },
      { label: "District", value: "Tiruppur (Tirupur), Tamil Nadu" },
      { label: "Open", value: "Mon–Sat, 9\u00a0AM\u00a0–\u00a08\u00a0PM" },
      { label: "Phone and WhatsApp", value: "+91 96009 08127" },
    ],
    body: [
      { type: "h2", text: "How to reach us" },
      {
        type: "p",
        text: "We are at A.S.M Garden, Semmipalayam, Samigoundanpalayam, Palladam, Tamil Nadu 641662, on the Coimbatore side of Palladam and close to the Coimbatore to Trichy road.",
      },
      { type: "figure", name: "route" },
      {
        type: "ul",
        items: [
          "**From Coimbatore:** take the Trichy road towards Sulur and Palladam. Semmipalayam comes about 6 km before Palladam.",
          "**From Tiruppur:** drive to Palladam, then turn towards Coimbatore.",
          "**By train:** Tiruppur is the nearest main railway station. Take a taxi or auto from there.",
          "**By air:** Coimbatore International Airport is about 20 km away in a straight line.",
        ],
      },
      {
        type: "note",
        title: "Please call first",
        text: "Ring or WhatsApp [+91 96009 08127](https://wa.me/919600908127) before you leave, so that someone is free for you. Ask for the live location if you are coming for the first time.",
      },
      { type: "h2", text: "What to bring" },
      {
        type: "ul",
        items: [
          "A garment whose fabric or fit you like. It saves twenty minutes of describing.",
          "Your logo or artwork on your phone or a pen drive.",
          "The quantity, even if it is a rough guess, and the date you need it.",
        ],
      },
      { type: "h2", text: "What we can make for local buyers" },
      {
        type: "p",
        text: "Being close helps most when many people have to try on sizes, or when the date is fixed. For schools, companies, clubs and shops nearby we make:",
      },
      {
        type: "ul",
        items: [
          "[School uniforms](/garments/school-uniforms) and house T-shirts, with a size set that students can try on.",
          "[Company polos and T-shirts](/garments/corporate-uniforms) for offices, workshops, showrooms and hotels.",
          "[Team jerseys](/garments/sports-jerseys) for cricket, kabaddi and volleyball tournaments, from 100 pieces in any design mix.",
          "[T-shirts](/garments/t-shirts) for temple festivals, college events and family functions.",
          "[Private label](/private-label) garments for shops and new brands in Tiruppur district.",
        ],
      },
      { type: "h2", text: "Why Tiruppur district is a good place to have clothes made" },
      {
        type: "p",
        text: "Knitting, dyeing, compacting, printing, embroidery, labels and cartons are all done by specialists within a short drive of each other. A missing zip or a new shade is solved in a day, not in a week. Read [why Tiruppur became India's knitwear capital](/blog/why-tiruppur-knitwear-capital).",
      },
      { type: "h2", text: "தமிழில்", id: "tamil", lang: "ta" },
      {
        type: "p",
        lang: "ta",
        text: "ரிமைண்ட் மீ க்ளோதிங் (Remind Me Clothing) திருப்பூர் மாவட்டம் பல்லடம் அருகே செம்மிபாளையத்தில் உள்ள பின்னலாடை உற்பத்தி நிறுவனம். டி-ஷர்ட், போலோ, ஓவர்சைஸ் டி-ஷர்ட், ஹூடி, குழந்தைகள் ஆடை, விளையாட்டு ஜெர்சி, பள்ளி மற்றும் அலுவலக சீருடைகளை மொத்தமாகத் தயாரிக்கிறோம். ஒரு நிறத்திற்குக் குறைந்தபட்ச ஆர்டர் 100 பீஸ்கள். விவரங்களுக்கு +91 96009 08127 என்ற எண்ணில் அழைக்கவும் அல்லது வாட்ஸ்அப் செய்யவும்.",
      },
    ],
    faq: [
      {
        q: "Can I visit the factory in Palladam?",
        a: "Yes, by appointment. We are open Monday to Saturday from 9 AM to 8 PM. Call or WhatsApp +91 96009 08127 first, so that someone has time to show you fabrics and samples.",
      },
      {
        q: "How far are you from Tiruppur and Coimbatore?",
        a: "Semmipalayam is about 6 km from Palladam on the Coimbatore side. Tiruppur city is about 15 km beyond Palladam, and Coimbatore International Airport is about 20 km from us in a straight line.",
      },
      {
        q: "Do you take small local orders, such as 20 T-shirts for a family function?",
        a: "Our minimum is 100 pieces per colour, because fabric is cut in layers. For 20 T-shirts, a local shop that prints on ready-made T-shirts is quicker and cheaper.",
      },
    ],
    related: ["/garments/school-uniforms", "/garments/corporate-uniforms", "/garment-manufacturer-india", "/blog/why-tiruppur-knitwear-capital"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/garment-manufacturer-india",
    label: "Orders from across India",
    blurb: "Ordering from another state: samples by courier, GST, transport and the right weight for your climate.",
    seo: {
      title: "Garment Manufacturer for Brands in India | Remind Me",
      description:
        "Order T-shirts, hoodies, uniforms and babywear from Tiruppur, wherever you are in India: courier samples, GST rates, transport and fabric weights by climate.",
    },
    overline: "FOR BUYERS ACROSS INDIA",
    heading: "Made in Tiruppur, Worn in Every State.",
    intro:
      "Remind Me Clothing manufactures knitted garments in Tiruppur district for brands, shops, schools and companies anywhere in India. You don't have to travel: designs and approvals go by WhatsApp or email and samples by courier. Orders start at 100 pieces per colour and leave the factory 30–45 days after you approve the sample.",
    service: "Garment manufacturing for buyers in India",
    areaServed: ["India"],
    quote: "",
    visual: { image: images.packing },
    glance: [
      ...ORDER,
      { label: "GST", value: "5% up to ₹2,500 a piece" },
    ],
    body: [
      { type: "h2", text: "How to order without visiting" },
      {
        type: "ol",
        items: [
          "**Send the idea.** A photo, sketch or tech pack on WhatsApp or by email, with quantity, colours, sizes and date.",
          "**Get a written quotation** in 1–2 days. It names the fabric, GSM, print, price per piece, GST and delivery time, and is valid for 15 days.",
          "**Check the sample at home.** It is ready in 7–10 days and comes by courier. Wash it, wear it, measure it.",
          "**Approve and pay 50%.** Production starts when both have arrived and takes 30–45 days.",
          "**Pay the balance before dispatch.** The goods are checked, packed to your list and handed to the courier or transporter you choose.",
        ],
      },
      { type: "h2", text: "Choose the weight for where your customers live" },
      {
        type: "p",
        text: "India has several climates at once. A T-shirt that sells well in Bengaluru can feel too warm in Chennai and too thin in Shimla. This is how we would plan a range:",
      },
      {
        type: "table",
        caption: "Fabric weights by climate in India",
        headers: ["Climate", "Where", "What to order"],
        rows: [
          ["Hot and humid all year", "Chennai, Mumbai, Kochi, Visakhapatnam, Kolkata", "160–180 GSM cotton T-shirts, oversized tees in 220 GSM, pique polos"],
          ["Very hot, dry summers", "Delhi, Jaipur, Ahmedabad, Nagpur, Lucknow", "160–180 GSM in light colours from March to September"],
          ["Mild", "Bengaluru, Pune, Hyderabad, Coimbatore", "180–240 GSM T-shirts, French terry sweatshirts of 260–280 GSM"],
          ["Cold winters", "Delhi, Chandigarh, Lucknow, Dehradun from November to February", "Fleece hoodies and joggers of 320–360 GSM"],
          ["Hills", "Shimla, Srinagar, Gangtok, Shillong, Ooty", "Brushed fleece up to 400 GSM, French terry for summer"],
        ],
      },
      { type: "h2", text: "GST on garments" },
      {
        type: "p",
        text: "Since 22 September 2025, garments with a sale value of up to ₹2,500 per piece carry 5% GST, and garments above that carry 18%. Our prices are quoted without GST. If your business is registered, give us your GSTIN before the invoice is made, so you can claim the tax as input credit.",
      },
      { type: "h2", text: "Transport from Tiruppur" },
      {
        type: "p",
        text: "Goods are handed over at the factory (ex-factory) unless we agree otherwise, and freight is not part of the garment price. Tiruppur is a textile town, so transporters and couriers with regular routes are easy to find. Three tips:",
      },
      {
        type: "ul",
        items: [
          "Ask for the number of cartons and their weight a few days before dispatch and get two transport quotes.",
          "Insure the goods in transit. The risk is yours once the transporter has them.",
          "Count the cartons and photograph any damage before you sign the delivery receipt.",
        ],
      },
      { type: "h2", text: "Before you pay any manufacturer an advance" },
      {
        type: "p",
        text: "This applies to us as much as to anyone else. A careful buyer checks:",
      },
      {
        type: "ul",
        items: [
          "Is there a real address that you can find on the map, and does someone answer the phone?",
          "Is the quotation in writing, with fabric, GSM, sizes, quantity, price, tax and time?",
          "Do you have an approved sample in your hands, and will the bulk be compared with it?",
          "Does the bank account carry the name of the business on the invoice?",
          "What happens if something is wrong? With us, claims are made in writing with photos within 7 days of delivery. See our [terms](/moq-terms).",
        ],
      },
    ],
    sources: [
      { label: "Press Information Bureau: GST rates on textiles and garments from 22 September 2025", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163555&reg=48&lang=2" },
    ],
    faq: [
      {
        q: "Do you supply to Delhi, Mumbai, Bengaluru and other cities?",
        a: "Yes, we make garments for buyers anywhere in India. The process is the same everywhere: written quotation, sample by courier, approval, production, then dispatch from Tiruppur with your courier or transporter.",
      },
      {
        q: "Is GST included in your price?",
        a: "No. Prices are quoted without GST and freight unless the quotation says otherwise. Garments up to ₹2,500 per piece carry 5% GST, and garments above ₹2,500 carry 18%.",
      },
      {
        q: "Can I sell your garments on Amazon, Flipkart or Myntra under my brand?",
        a: "Yes, private label garments are yours to sell wherever you like. Marketplaces have their own rules for barcodes, bags and labels: send us their current packing guide, and we'll quote with it.",
      },
      {
        q: "What if the bulk doesn't match the sample?",
        a: "Tell us in writing with photos within 7 days of delivery. Accepted defects are repaired, replaced or credited. Keep the approved sample, because it is the reference for both sides.",
      },
    ],
    related: ["/private-label", "/garments/corporate-uniforms", "/garment-factory-palladam-tiruppur", "/blog/how-to-start-a-clothing-brand-in-india"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/export",
    label: "Export",
    blurb: "How an order from abroad works: shipping terms, duties, customs codes and documents.",
    seo: {
      title: "Garment Exporter from Tiruppur, India | Remind Me Clothing",
      description:
        "Knitwear for brands abroad, made in Tiruppur: T-shirts, hoodies and babywear. Import duty in the UK, USA, UAE, EU and Australia, shipping terms, customs codes.",
    },
    overline: "FOR BUYERS OUTSIDE INDIA",
    heading: "Knitwear From Tiruppur for Brands Around the World.",
    intro:
      "Remind Me Clothing makes knitted garments in Tiruppur (Tirupur), India's largest knitwear export cluster, for brands abroad: T-shirts, hoodies, babywear, sportswear and private label ranges. Orders start at 100 pieces per colour, with samples in 7–10 days and bulk production in 30–45 days. You arrange the freight, or we agree it in the quotation.",
    service: "Garment manufacturing for export",
    areaServed: ["Worldwide"],
    quote: "",
    visual: { image: images.dispatch },
    glance: [
      ...ORDER,
      { label: "Goods leave from", value: "Tiruppur (ex-factory)" },
    ],
    body: [
      { type: "h2", text: "What duty will you pay on garments from India?" },
      {
        type: "p",
        text: "For a cotton T-shirt made in India, the import duty in December 2026 is zero in the UK, the UAE and Australia with proof of origin, up to 12% in the European Union and 26.5% in the United States. VAT or GST in your country comes on top.",
      },
      {
        type: "table",
        caption: "Import duty on cotton T-shirts from India, December 2026",
        headers: ["Market", "Duty on a cotton T-shirt", "Why"],
        rows: [
          ["[United Kingdom](/export/uk)", "0% with proof of origin, otherwise 12%", "India–UK trade agreement, in force since 15 July 2026"],
          ["[United States](/export/usa)", "26.5%", "16.5% normal rate plus 10% extra on goods from India since 24 July 2026"],
          ["[UAE](/export/uae)", "0% with certificate of origin, otherwise 5%", "India–UAE trade agreement, in force since May 2022"],
          ["[European Union](/export/europe)", "Up to 12%", "India–EU agreement signed on 16 December 2026, not yet in force"],
          ["[Australia](/export/australia)", "0% with certificate of origin, otherwise 5%", "India–Australia trade agreement, in force since December 2022"],
        ],
      },
      {
        type: "p",
        text: "Rates change, sometimes within weeks. Ask your customs broker for the rate that applies on the day your goods arrive.",
      },
      { type: "h2", text: "Who arranges the shipping?" },
      {
        type: "p",
        text: "Our quotations are ex-factory Tiruppur unless we agree something else. That gives you full control of the freight cost, but you need a forwarder. If this is your first import, ask a forwarder in your country for a door-to-door quote before you confirm the order.",
      },
      { type: "figure", name: "shipping-terms" },
      { type: "h2", text: "Customs codes for knitted garments" },
      {
        type: "p",
        text: "The first four digits are the same all over the world. Your broker adds the rest for your country.",
      },
      {
        type: "table",
        caption: "HS headings for knitted garments",
        headers: ["Heading", "Garments"],
        rows: [
          ["6109", "T-shirts, tank tops and vests"],
          ["6105 and 6106", "Knitted shirts with a placket, including most polos (men's, women's)"],
          ["6110", "Sweatshirts, hoodies and pullovers"],
          ["6103 and 6104", "Joggers, trousers and shorts (men's, women's)"],
          ["6111", "Babies' garments, up to 86 cm body height"],
          ["6112", "Tracksuits"],
        ],
      },
      { type: "h2", text: "Documents importers usually need" },
      {
        type: "ul",
        items: [
          "Commercial invoice and packing list.",
          "Bill of lading (sea) or air waybill (air), from your forwarder.",
          "Certificate or declaration of origin, if you want the reduced duty of a trade agreement.",
          "Test reports, where your country asks for them, for example for children's clothing.",
        ],
      },
      {
        type: "p",
        text: "Tell us your country and your forwarder's list when you ask for a quote. We'll confirm in writing which documents come with your order.",
      },
      { type: "h2", text: "A first export order, step by step" },
      {
        type: "ol",
        items: [
          "Send the design, quantity, size chart, destination and the date you need the goods.",
          "Compare our quotation with your landed cost: garment price, freight, insurance, duty, tax and local delivery.",
          "Approve a sample, including the label text for your country.",
          "Confirm with the advance. Production takes 30–45 days.",
          "Book the forwarder about two weeks before the goods are ready.",
          "Pay the balance. The goods are handed over with their papers.",
        ],
      },
      {
        type: "p",
        text: "For more detail, read [how to import garments from India](/blog/import-garments-from-india).",
      },
    ],
    sources: [
      { label: "UK Trade Tariff: commodity 6109 10 00 10, cotton T-shirts", href: "https://www.trade-tariff.service.gov.uk/commodities/6109100010" },
      { label: "Federal Register, 28 July 2026: additional duties on products of India", href: "https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm" },
      { label: "Council of the EU, 9 December 2026: signature of the EU–India free trade agreement", href: "https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/" },
      { label: "Press Information Bureau: India–EU agreement and textiles", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2219250&reg=3&lang=1" },
      { label: "Press Information Bureau: India–UAE CEPA in force", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1799439" },
      { label: "Australian Border Force: India–Australia ECTA, customs notice 2022/52", href: "https://www.abf.gov.au/help-and-support-subsite/CustomsNotices/2022-52.pdf" },
    ],
    faq: [
      {
        q: "What is the minimum order for overseas buyers?",
        a: "The same as for buyers in India: 100 pieces per colour and 300 per style for most garments, 500 per style for babywear and kidswear. Very small shipments are often uneconomic because of freight, so compare the landed cost first.",
      },
      {
        q: "Should I ship by sea or by air?",
        a: "Air suits samples and urgent orders and takes days. Sea takes several weeks and is far cheaper per piece. A common plan is to fly the first few hundred pieces and send repeat orders by sea.",
      },
      {
        q: "In which currency do you quote?",
        a: "Tell us which currency you want when you ask for a quotation. The currency, the payment terms and the bank details are then written in it.",
      },
      {
        q: "Can you put my country's label on the garment?",
        a: "Yes. Care and content labels are made for your order, so they can carry the language, fibre names, origin and importer details your country requires. Send us the text, and check it with your broker or test lab first.",
      },
    ],
    related: ["/blog/import-garments-from-india", "/private-label", "/garments/oversized-t-shirts", "/garments/babywear"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/export/uk",
    label: "Clothing for the UK",
    blurb: "Zero duty on Indian knitwear since July 2026, English fibre labels and autumn weights.",
    trail: EXPORT,
    seo: {
      title: "Clothing Manufacturer in India for UK Brands | Remind Me",
      description:
        "T-shirts, hoodies and babywear made in India for UK brands. Zero import duty since July 2026 with proof of origin, UK label rules and an ordering calendar.",
    },
    overline: "EXPORT · UNITED KINGDOM",
    heading: "Knitwear for UK Brands, Now Free of Import Duty.",
    intro:
      "Since 15 July 2026, knitted garments made in India enter the United Kingdom without import duty when you have proof of origin. The standard rate for a cotton T-shirt is 12%. We make T-shirts, hoodies, sweatshirts and babywear for UK brands in Tiruppur, from 100 pieces per colour.",
    service: "Garment manufacturing for UK brands",
    areaServed: ["United Kingdom"],
    quote: "",
    visual: { shape: "sweatshirt" },
    glance: [
      { label: "Duty on a cotton T-shirt", value: "0% with proof of origin" },
      { label: "Without proof of origin", value: "12%" },
      { label: "Import VAT", value: "20%" },
      { label: "Label language", value: "English" },
    ],
    body: [
      { type: "h2", text: "What changed in July 2026" },
      {
        type: "p",
        text: "The trade agreement between India and the UK (CETA) came into force on 15 July 2026. For cotton T-shirts under commodity code 6109 10 00 10, the UK Trade Tariff now lists 12% as the standard rate and 0% for goods that originate in India.",
      },
      {
        type: "p",
        text: "The zero rate is not automatic. You claim it on the import declaration, and you need one of three things as proof: an origin declaration from the exporter, a certificate of origin, or your own knowledge as importer, backed by documents. Tell us before the order that you want to claim it, so the origin of the fabric can be documented.",
      },
      { type: "h2", text: "What a UK label must say" },
      {
        type: "ul",
        items: [
          "**Fibre content is compulsory,** in English, on the garment itself. Example: \"80% cotton, 20% polyester\".",
          "**Online shops** must show the fibre content before the customer buys.",
          "**The manufacturer or importer is responsible** for a correct label. If you import, that is you.",
          "**Washing symbols** are what customers expect, so add them to the same label.",
          "**Children's nightwear** has its own fire-safety rules. Ask a test lab before you order pyjamas.",
        ],
      },
      { type: "h2", text: "Weights that sell in British weather" },
      {
        type: "table",
        caption: "Fabric weights for the UK",
        headers: ["Garment", "Weight", "Season"],
        rows: [
          ["T-shirt", "180–200 GSM", "All year, worn under a layer for most of it"],
          ["Oversized T-shirt", "240–260 GSM", "All year"],
          ["Sweatshirt", "300–320 GSM French terry", "Spring and autumn"],
          ["Hoodie", "350–400 GSM brushed fleece", "September to March"],
        ],
      },
      { type: "h2", text: "When to order" },
      {
        type: "p",
        text: "Autumn stock should reach your warehouse in August. With sampling, 30–45 days of production and several weeks at sea, start sampling in April or early May. For Christmas, start in July. If you fly the goods, you gain about a month.",
      },
      { type: "h2", text: "What you need as an importer" },
      {
        type: "ul",
        items: [
          "A GB EORI number.",
          "A customs agent or a forwarder who files the declaration.",
          "The commodity code for each garment type.",
          "Proof of origin, if you claim the zero rate.",
          "Money for import VAT at 20%, which a VAT-registered business can normally reclaim.",
        ],
      },
    ],
    sources: [
      { label: "UK Trade Tariff: commodity 6109 10 00 10", href: "https://www.trade-tariff.service.gov.uk/commodities/6109100010" },
      { label: "UK Trade Tariff news: India agreement in force on 15 July 2026", href: "https://www.trade-tariff.service.gov.uk/news/stories/india-free-trade-agreement-enters-into-force-on-15-july-2026--13-july-2026" },
      { label: "GOV.UK: UK–India CETA, origin declaration", href: "https://www.gov.uk/government/publications/uk-india-ceta-origin-declaration" },
      { label: "GOV.UK: textile labelling", href: "https://www.gov.uk/guidance/textile-labelling" },
    ],
    faq: [
      {
        q: "Do I pay import duty on T-shirts from India in the UK?",
        a: "Not if you can prove Indian origin. Since 15 July 2026 cotton T-shirts from India are charged 0% instead of the standard 12%. You claim it on the import declaration. Import VAT of 20% still applies.",
      },
      {
        q: "Does a garment sold in the UK need a \"Made in India\" label?",
        a: "The UK textile labelling guidance asks for the fibre content in English. A country-of-origin label is not on that list, but many buyers add \"Made in India\" because customers ask, and anything you do state must be true.",
      },
      {
        q: "Can you make UK sizes?",
        a: "Yes. We work from your size chart in centimetres, so the label can carry UK sizes such as 8, 10 and 12 or S to XXL. If you don't have a chart, send a garment that fits the way you want.",
      },
    ],
    related: ["/export", "/garments/hoodies-sweatshirts", "/garments/babywear", "/blog/import-garments-from-india"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/export/usa",
    label: "Clothing for the USA",
    blurb: "Today's duty on Indian garments, the FTC label rules and what children's clothes need.",
    trail: EXPORT,
    seo: {
      title: "Clothing Manufacturer in India for US Brands | Remind Me",
      description:
        "Knitwear made in India for US brands: what duty applies in December 2026, FTC label rules, CPSC rules for children's clothes and planning tips.",
    },
    overline: "EXPORT · UNITED STATES",
    heading: "Made in India for US Brands: Know Your Landed Cost First.",
    intro:
      "We make T-shirts, hoodies and private label knitwear in Tiruppur, India, for brands in the United States, from 100 pieces per colour. In December 2026, a cotton T-shirt from India carries 26.5% US import duty, and more changes are being discussed. Work out your landed cost with a customs broker before you order.",
    service: "Garment manufacturing for US brands",
    areaServed: ["United States"],
    quote: "",
    visual: { shape: "hoodie" },
    glance: [
      { label: "Normal duty, cotton T-shirt", value: "16.5%" },
      { label: "Extra duty on goods from India", value: "10%" },
      { label: "Total in December 2026", value: "26.5%" },
      { label: "Small parcels", value: "No duty-free limit" },
    ],
    body: [
      { type: "h2", text: "US duty on garments from India" },
      {
        type: "p",
        text: "Cotton T-shirts fall under HTS 6109.10.00 with a normal rate of 16.5%. Since 24 July 2026 an additional 10% applies to products of India, which makes 26.5%. Garments of synthetic fibre have a higher normal rate, so polyester jerseys cost more to import than cotton T-shirts.",
      },
      {
        type: "p",
        text: "The figure may not last. A further duty has been proposed, with a hearing set for 25 January 2027, and an interim trade deal announced in December 2026 would change the rate again. Neither was in force when we checked this page.",
      },
      {
        type: "note",
        title: "Small parcels pay duty too",
        text: "The rule that let shipments up to $800 in without duty is suspended for all countries. Sending single orders from India directly to US customers therefore no longer avoids duty.",
      },
      { type: "h2", text: "What a US clothing label must show" },
      {
        type: "ol",
        items: [
          "**Fibre content,** in percent, for example \"100% cotton\".",
          "**Country of origin:** \"Made in India\", placed where the customer finds it easily.",
          "**Who is behind it:** the company name, or the RN number that the Federal Trade Commission issues to US businesses.",
          "**Care instructions,** in words or symbols.",
        ],
      },
      {
        type: "p",
        text: "Send us your RN or company name with the artwork for the neck label, and all four can go on one or two small labels.",
      },
      { type: "h2", text: "Children's clothing has extra rules" },
      {
        type: "p",
        text: "For products made for children of 12 and under, US law asks the importer for more than a label. Plan time and money for it before you order:",
      },
      {
        type: "ul",
        items: [
          "Testing by a laboratory accepted by the Consumer Product Safety Commission (CPSC).",
          "A Children's Product Certificate based on those tests.",
          "A permanent tracking label with maker, place and date of production.",
          "Separate flammability rules for children's sleepwear.",
          "No hood or neck drawstrings on outerwear in sizes 2T to 12.",
        ],
      },
      { type: "h2", text: "How brands keep the landed cost under control" },
      {
        type: "ul",
        items: [
          "Put several styles into one shipment, because the customs entry and part of the freight are charged per shipment.",
          "Choose cotton where you can: its normal duty is lower than that of polyester.",
          "Put labels, tags and folding into the factory order. The same work costs more in the US.",
          "Send repeat orders by sea and only the first drop by air.",
          "Ask your broker for a written duty estimate with the exact HTS code.",
        ],
      },
    ],
    sources: [
      { label: "Federal Register, 28 July 2026: additional duties on products of India", href: "https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm" },
      { label: "Federal Register, 3 December 2026: proposed action and hearing", href: "https://www.federalregister.gov/documents/2026/12/03/2026-24550/" },
      { label: "HTS 6109.10.00: cotton T-shirts", href: "https://htshub.com/us-hs/detail/61091000" },
      { label: "Federal Register, 24 June 2026: suspension of the de minimis exemption", href: "https://www.federalregister.gov/documents/2026/06/24/2026-12670/indefinite-suspension-of-the-de-minimis-exemption-for-merchandise-arriving-through-all-modes-other" },
      { label: "Federal Trade Commission: labelling under the Textile and Wool Acts", href: "https://www.ftc.gov/business-guidance/resources/threading-your-way-through-labeling-requirements-under-textile-wool-acts" },
      { label: "CPSC: guide to US apparel and household textile requirements", href: "https://www.cpsc.gov/s3fs-public/Guide-to-US-Apparel-and-Household-Textiles.pdf" },
      { label: "CPSC: drawstrings in children's upper outerwear", href: "https://www.cpsc.gov/Business--Manufacturing/Business-Education/Business-Guidance/Drawstrings-in-Childrens-Upper-Outerwear" },
    ],
    faq: [
      {
        q: "How much is US import duty on T-shirts from India?",
        a: "26.5% for cotton T-shirts in December 2026: the normal rate of 16.5% plus an additional 10% on products of India since 24 July 2026. More changes are under discussion, so ask a customs broker for the rate on the day of entry.",
      },
      {
        q: "What is an RN number and do I need one?",
        a: "An RN (registered identification number) is issued by the Federal Trade Commission to US businesses that sell textiles. It can stand on the label instead of your full company name. It isn't compulsory if your company name is on the label.",
      },
      {
        q: "Can you make babywear for the US market?",
        a: "We make the garments. The importer needs third-party test results and a Children's Product Certificate for products for children of 12 and under. Tell us before sampling, so that fabric, snaps and prints are chosen with the tests in mind and pieces are set aside for the laboratory.",
      },
    ],
    related: ["/export", "/private-label", "/garments/oversized-t-shirts", "/blog/import-garments-from-india"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/export/uae",
    label: "Clothing for the UAE",
    blurb: "Zero duty with a certificate of origin, fabrics for the heat, staff uniforms and Arabic labels.",
    trail: EXPORT,
    seo: {
      title: "Uniform & T-Shirt Manufacturer for the UAE | Remind Me",
      description:
        "T-shirts, polos and staff uniforms made in India for the UAE: zero duty with a certificate of origin, light fabrics for Gulf heat and Arabic label advice.",
    },
    overline: "EXPORT · UNITED ARAB EMIRATES",
    heading: "Light Knitwear and Uniforms for the Gulf Heat.",
    intro:
      "We make T-shirts, polos, sportswear and staff uniforms in Tiruppur, India, for shops, hotels, contractors and brands in Dubai, Abu Dhabi, Sharjah and the other emirates. Garments of Indian origin enter the UAE free of duty with a certificate of origin. Orders start at 100 pieces per colour.",
    service: "Garment and uniform manufacturing for the UAE",
    areaServed: ["United Arab Emirates"],
    quote: "",
    visual: { shape: "polo" },
    glance: [
      { label: "Duty with certificate of origin", value: "0%" },
      { label: "Without it", value: "5%" },
      { label: "Best fabric weights", value: "140–200 GSM" },
      { label: "Uniform minimum", value: "200 per style" },
    ],
    body: [
      { type: "h2", text: "No duty under the India–UAE agreement" },
      {
        type: "p",
        text: "The trade agreement between India and the UAE (CEPA) has been in force since 1 May 2022. Indian textiles and clothing enter at zero duty instead of 5%. The importer has to present a certificate of origin, which is issued in India for each shipment through the government's online portal. Tell us in your enquiry that you need it. VAT is charged separately.",
      },
      { type: "h2", text: "Fabrics for 45 °C outside and 20 °C inside" },
      {
        type: "p",
        text: "People in the Gulf move between extreme heat and strong air conditioning all day. Fabric has to let sweat out and still look tidy indoors.",
      },
      {
        type: "table",
        caption: "Garments for Gulf conditions",
        headers: ["Who wears it", "Garment", "Fabric"],
        rows: [
          ["Outdoor and site teams", "Polo or long-sleeve T-shirt", "Dri-fit polyester, 140–180 GSM, light colour"],
          ["Hotel, restaurant and shop staff", "Polo with contrast collar", "Cotton-poly pique, 200–220 GSM"],
          ["Office teams", "Polo or sweatshirt", "Pique, or French terry of 260 GSM for cold offices"],
          ["Retail customers", "T-shirt, oversized T-shirt", "Cotton jersey, 160–180 GSM; heavy jersey, 220 GSM"],
          ["Gyms and clubs", "Jersey, training T-shirt", "Micro-mesh, 140–150 GSM"],
        ],
      },
      { type: "h2", text: "Labels" },
      {
        type: "p",
        text: "Labels in Arabic, or in Arabic and English, are commonly asked for, with fibre content, size, washing instructions, brand and country of origin. Some products also need a conformity certificate. The rules depend on the garment and the emirate, so ask your clearing agent for the current list and send it to us. We print the label from your text.",
      },
      { type: "h2", text: "Planning around the calendar" },
      {
        type: "ul",
        items: [
          "**Ramadan and Eid:** demand peaks, then many offices work shorter hours. Have goods in your store a month earlier.",
          "**Late August:** the school year starts and many contracts begin, so order uniforms from May to June.",
          "**November to March:** events, sports and tourism. This is the season for jerseys, event T-shirts and light sweatshirts.",
        ],
      },
      {
        type: "p",
        text: "The sea route from south India to the Gulf is short, the shortest of the five markets on this site. Sea freight is therefore a realistic choice even for medium quantities.",
      },
    ],
    sources: [
      { label: "Press Information Bureau: India–UAE CEPA", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1799439" },
      { label: "TEXPROCIL: India's recent trade agreements from a textile perspective (PDF)", href: "https://www.texprocil.org/PDF/Leveraging-Indias-Recent-FTAs-A-Textiles-Perspective.pdf" },
    ],
    faq: [
      {
        q: "Is there customs duty on clothes from India in the UAE?",
        a: "No, if the shipment has a certificate of origin under the India–UAE agreement. Without it, the usual rate of 5% applies. VAT is separate.",
      },
      {
        q: "Can you make staff uniforms for a company in Dubai?",
        a: "Yes. Polos, T-shirts and sweatshirts start at 200 pieces per style and 100 per colour. Send your logo, the number of people and their sizes. Ask for a size set with the sample, so your team can try it on first.",
      },
      {
        q: "Which T-shirt is best for outdoor work in the Gulf?",
        a: "A light-coloured polyester dri-fit T-shirt of 140–160 GSM with long sleeves. It dries quickly, stays cooler than a dark one and protects the arms. Pure cotton stays wet and heavy.",
      },
    ],
    related: ["/export", "/garments/corporate-uniforms", "/garments/polo-t-shirts", "/garments/sports-jerseys"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/export/europe",
    label: "Clothing for Europe",
    blurb: "The new EU–India agreement, today's duty, fibre labels in each language and product safety rules.",
    trail: EXPORT,
    seo: {
      title: "Clothing Manufacturer in India for EU Brands | Remind Me",
      description:
        "Knitwear made in India for brands in the EU: duty today and after the EU–India agreement, fibre labels, product safety contact and sizes.",
    },
    overline: "EXPORT · EUROPEAN UNION",
    heading: "Knitwear for European Brands, Before and After the EU–India Deal.",
    intro:
      "We make T-shirts, sweatshirts, babywear and private label knitwear in Tiruppur, India, for brands in the European Union, from 100 pieces per colour. The EU–India free trade agreement was signed on 16 December 2026 but is not in force yet, so EU import duty of up to 12% still applies to clothing today.",
    service: "Garment manufacturing for EU brands",
    areaServed: ["European Union"],
    quote: "",
    visual: { shape: "oversized" },
    glance: [
      { label: "Duty on clothing today", value: "Up to 12%" },
      { label: "After the agreement starts", value: "0% planned" },
      { label: "Start date", value: "Not fixed yet" },
      { label: "Label language", value: "Language of each country" },
    ],
    body: [
      { type: "h2", text: "When will the duty disappear?" },
      {
        type: "p",
        text: "Nobody can give a date yet. The agreement was signed on 16 December 2026. The European Parliament still has to give its consent, the Council has to conclude it and India has to ratify it. According to the Indian government, duty on textiles and clothing, up to 12% today, goes to zero on the day the agreement enters into force.",
      },
      {
        type: "p",
        text: "What to do now: calculate with the full duty, and ask your customs agent for the rate in the EU's TARIC database on the day of import. If your order is large and not urgent, keep an eye on the start date before you book the freight.",
      },
      { type: "h2", text: "Fibre labels: strict words, local language" },
      {
        type: "ul",
        items: [
          "Every textile product needs its fibre content, with percentages in descending order: \"95% cotton, 5% elastane\".",
          "Only fibre names from the official EU list are allowed. Brand names such as Lycra cannot replace \"elastane\".",
          "The label must be in the official language of the country where you sell. A brand that sells in Germany, France and Spain needs all three.",
          "Washing symbols are not part of this rule, but customers expect them.",
        ],
      },
      {
        type: "table",
        caption: "Fibre names in five EU languages",
        headers: ["English", "German", "French", "Spanish", "Italian"],
        rows: [
          ["Cotton", "Baumwolle", "Coton", "Algodón", "Cotone"],
          ["Polyester", "Polyester", "Polyester", "Poliéster", "Poliestere"],
          ["Elastane", "Elasthan", "Élasthanne", "Elastano", "Elastan"],
        ],
      },
      { type: "h2", text: "Product safety: someone in the EU must be named" },
      {
        type: "p",
        text: "Under the General Product Safety Regulation, a product or its packaging must show the manufacturer's name with a postal and an electronic address. If the manufacturer is outside the EU, a responsible person inside the EU must be named as well. Online shops have to show the same details next to the product, with a picture. If you import under your own brand, this is normally your company.",
      },
      {
        type: "p",
        text: "Two more points to raise with a test lab: the EU limits certain chemicals in clothing, for example some azo dyes and the nickel released by snaps, and it restricts cords on children's clothes up to 14 years.",
      },
      { type: "h2", text: "Sizes for European customers" },
      {
        type: "p",
        text: "Adults buy S to XXL or number sizes, and the numbers differ between countries: a German women's 38 is about a French 40 and an Italian 44. Children's sizes are heights in centimetres: 98, 104, 110, 116 and so on. We work from your chart in centimetres and print the sizes you choose.",
      },
    ],
    sources: [
      { label: "Council of the EU, 9 December 2026: signature of the EU–India free trade agreement", href: "https://www.consilium.europa.eu/en/press/press-releases/2026/12/09/eu-india-council-greenlights-signature-of-historic-free-trade-agreement/" },
      { label: "European Commission: EU–India agreements", href: "https://policy.trade.ec.europa.eu/eu-trade-relationships-country-and-region/countries-and-regions/india/eu-india-agreements_en" },
      { label: "Press Information Bureau: what the agreement means for textiles and clothing", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2219250&reg=3&lang=1" },
      { label: "Regulation (EU) No 1007/2011 on fibre names and labels", href: "https://eur-lex.europa.eu/eli/reg/2011/1007/oj/eng" },
      { label: "Regulation (EU) 2023/988 on general product safety", href: "https://eur-lex.europa.eu/eli/reg/2023/988/oj/eng" },
    ],
    faq: [
      {
        q: "Is clothing from India duty-free in the EU?",
        a: "Not yet. The EU–India free trade agreement was signed on 16 December 2026 but still has to be approved on both sides. Until it enters into force, duty of up to 12% applies to clothing.",
      },
      {
        q: "Which languages must an EU clothing label use?",
        a: "The official language of each country where the garment is sold. Many brands print the fibre content in five to ten languages on one care label, so a single label works everywhere.",
      },
      {
        q: "Who is the \"responsible person\" for clothing in the EU?",
        a: "A company or person inside the EU who answers to the authorities for product safety. If you import the goods, it is usually you. Brands without an EU company can appoint an authorised representative or a service provider.",
      },
    ],
    related: ["/export", "/export/uk", "/garments/kidswear", "/private-label"],
    updated: UPDATED,
  },

  /* ------------------------------------------------------------------ */
  {
    path: "/export/australia",
    label: "Clothing for Australia",
    blurb: "Zero duty with a certificate of origin, compulsory care labels and seasons that run the other way.",
    trail: EXPORT,
    seo: {
      title: "Clothing Manufacturer in India for Australia | Remind Me",
      description:
        "T-shirts, hoodies and activewear made in India for Australian brands: zero duty with a certificate of origin, care label rules and a southern calendar.",
    },
    overline: "EXPORT · AUSTRALIA",
    heading: "Clothing for Australian Brands, Timed for the Southern Seasons.",
    intro:
      "We make T-shirts, hoodies, activewear and private label knitwear in Tiruppur, India, for brands in Australia, from 100 pieces per colour. Garments of Indian origin enter Australia free of duty with a certificate of origin. Care labels are compulsory, and hoodies have to be ordered while India is in winter.",
    service: "Garment manufacturing for Australian brands",
    areaServed: ["Australia"],
    quote: "",
    visual: { shape: "tank" },
    glance: [
      { label: "Duty with certificate of origin", value: "0%" },
      { label: "Without it", value: "5%" },
      { label: "Care label", value: "Compulsory" },
      { label: "Winter stock needed by", value: "April" },
    ],
    body: [
      { type: "h2", text: "Duty-free under the India–Australia agreement" },
      {
        type: "p",
        text: "The Economic Cooperation and Trade Agreement (ECTA) has been in force since 29 December 2022, and the last staged reductions ended on 1 January 2026. Clothing that originates in India now enters without customs duty, compared with 5% before. The importer needs a certificate of origin for the shipment. Tell us with your order that you need one, because it is issued in India for each shipment. Australian GST is separate.",
      },
      { type: "h2", text: "A calendar turned upside down" },
      {
        type: "p",
        text: "When Indian factories are busy with hoodies for the northern winter, Australian brands are selling T-shirts. Order winter goods when other buyers don't, and your order meets less competition for fabric.",
      },
      {
        type: "table",
        caption: "Ordering calendar for Australian brands",
        headers: ["Season in the shop", "Garments", "Start sampling"],
        rows: [
          ["Winter, from May", "Fleece hoodies, joggers, 320–380 GSM", "December or early January"],
          ["Spring, from September", "French terry, long-sleeve T-shirts", "April"],
          ["Summer, from November", "T-shirts 160–180 GSM, tank tops, light activewear", "June"],
          ["Christmas gifts", "Boxed T-shirts, matching family sets", "Early July"],
        ],
      },
      { type: "h2", text: "Labels: care instructions are law" },
      {
        type: "ul",
        items: [
          "**Care labelling is mandatory** for clothing. Instructions can be in English words, in the standard washing symbols, or both.",
          "**Country of origin:** imported clothing needs a trade description with the origin, so \"Made in India\" belongs on the label.",
          "**Children's nightwear** in sizes 00 to 14 falls under a mandatory safety standard with fire hazard labels. Some fabrics may not be sold at all. Have the fabric tested before you order.",
        ],
      },
      { type: "h2", text: "Activewear and sun" },
      {
        type: "p",
        text: "Australian customers ask about sun protection. A dense polyester knit in a dark or strong colour blocks more UV than a thin pale one, but a UPF number may only be printed on the label after a laboratory test. If you plan to advertise UPF, tell us, and set aside fabric for the test. For styles and fabrics, see [sports jerseys and activewear](/garments/sports-jerseys).",
      },
    ],
    sources: [
      { label: "Australian Border Force: ECTA, customs notice 2022/52 (PDF)", href: "https://www.abf.gov.au/help-and-support-subsite/CustomsNotices/2022-52.pdf" },
      { label: "DFAT: using ECTA to do business with India", href: "https://www.dfat.gov.au/trade/agreements/in-force/australia-india-ecta/using-ecta-do-business-india" },
      { label: "Product Safety Australia: care labelling for clothing and textiles", href: "https://www.productsafety.gov.au/business/search-mandatory-standards/care-labelling-for-clothing-and-textiles-mandatory-standard" },
      { label: "Product Safety Australia: nightwear for children", href: "https://www.productsafety.gov.au/business/search-mandatory-standards/nightwear-for-children-mandatory-standard" },
      { label: "Ragtrader: are you labelling your garments correctly?", href: "https://www.ragtrader.com.au/advisors/are-you-labelling-your-garments-correctly" },
    ],
    faq: [
      {
        q: "Do Australian importers pay duty on clothing from India?",
        a: "No, when the goods originate in India and a certificate of origin is available. Without it, the general rate of 5% applies. GST on imports is charged separately.",
      },
      {
        q: "Are care labels compulsory in Australia?",
        a: "Yes. Clothing needs permanent care instructions under a mandatory information standard. English words, the standard symbols or both are accepted. Send us the text with your label artwork.",
      },
      {
        q: "When should I order hoodies for the Australian winter?",
        a: "Start sampling in December or early January. With approval, 30–45 days of production and several weeks at sea, the goods arrive in April, before the first cold weeks.",
      },
    ],
    related: ["/export", "/garments/hoodies-sweatshirts", "/garments/sports-jerseys", "/blog/import-garments-from-india"],
    updated: UPDATED,
  },
];
