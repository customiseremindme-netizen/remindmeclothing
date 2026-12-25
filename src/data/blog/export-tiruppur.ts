import type { Post } from "@/data/types";
import { images } from "@/data/content";

const DATE = "2026-12-25";

/** Articles about importing from India and about Tiruppur. */
export const exportPosts: Post[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "import-garments-from-india",
    label: "Import garments from India",
    title: "How to Import Garments From India: A First-Order Guide",
    seoTitle: "How to Import Garments From India | Remind Me Clothing",
    description:
      "From first email to delivery: samples, landed cost with duty and VAT for five markets, shipping terms, documents and the mistakes first-time importers make.",
    category: "Export",
    published: DATE,
    updated: DATE,
    cover: { image: images.dispatch },
    answer:
      "To import garments from India, get a written quotation, calculate the landed cost with freight, duty and tax, approve a sample that carries the right label for your country, and book a forwarder before production ends. A first order usually takes three to four months: about one for samples and approval, one to one and a half for production, and one for sea freight and customs.",
    body: [
      { type: "h2", text: "Step 1: Find out what you may sell and how it must be labelled" },
      {
        type: "p",
        text: "Start with the rules of your own country, not with the price. Fibre content in the local language, washing instructions, country of origin and special tests for children's clothes decide what goes on the label and which fabric can be used. We have collected the basics for the [UK](/export/uk), the [USA](/export/usa), the [EU](/export/europe), the [UAE](/export/uae) and [Australia](/export/australia).",
      },
      { type: "h2", text: "Step 2: Calculate the landed cost" },
      {
        type: "p",
        text: "The landed cost is what the goods cost when they stand in your store. A low garment price can still be a bad deal. This table shows cotton T-shirts worth 1,000 with freight and insurance of 150, in any currency, at the duty rates of December 2026:",
      },
      {
        type: "table",
        caption: "Duty and tax on cotton T-shirts worth 1,000 plus 150 freight, December 2026",
        headers: ["Market", "Import duty", "VAT or GST", "Total"],
        rows: [
          ["United Kingdom, with proof of origin", "0", "230 (20%)", "1,380"],
          ["United States", "265 (26.5%)", "None at import", "1,415"],
          ["UAE, with certificate of origin", "0", "57.50 (5%)", "1,207.50"],
          ["Germany, as an example for the EU", "138 (12%)", "244.72 (19%)", "1,532.72"],
          ["Australia, with certificate of origin", "0", "115 (10%)", "1,265"],
        ],
      },
      {
        type: "p",
        text: "Registered businesses can usually reclaim the VAT or GST, but you have to pay it first. The United States calculates duty on the value of the goods without international freight, while the UK and the EU include freight. Add the broker's fee, port charges and local delivery.",
      },
      { type: "h2", text: "Step 3: Decide who ships" },
      { type: "figure", name: "shipping-terms" },
      {
        type: "p",
        text: "With EXW and FOB you choose the forwarder and see the real freight price. With CIF the seller books the ship, but the charges at your port are yours, and they can surprise you. For a first order, FOB with your own forwarder is the easiest to control. For parcels and air freight, the terms FCA and DAP are used instead.",
      },
      { type: "h2", text: "Step 4: Approve one complete sample" },
      {
        type: "p",
        text: "Ask for the sample exactly as it will be sold: final fabric, print, neck label, care label with your country's text, tag and bag. Changing a label after 3,000 pieces are packed costs more than the label ever saved.",
      },
      { type: "h2", text: "Step 5: Agree the terms in writing" },
      {
        type: "ul",
        items: [
          "Price, currency, quantity per size and colour, and the tolerance in quantity.",
          "Payment steps. With us, 50% in advance and the balance before dispatch.",
          "Shipping term with the place, for example \"FOB Tuticorin\".",
          "Date when the goods are ready, and what happens if it slips.",
          "Who inspects the goods, when, and against which sample.",
          "Which documents you receive, and on which day.",
        ],
      },
      { type: "h2", text: "Step 6: Collect the papers for customs" },
      {
        type: "ul",
        items: [
          "Commercial invoice and packing list, with fibre content, weight and customs code for each garment.",
          "Bill of lading or air waybill.",
          "Proof of origin for reduced duty.",
          "Test reports and certificates, where required.",
        ],
      },
      {
        type: "p",
        text: "Your broker should see drafts before the goods leave India. A wrong word on an invoice is corrected in five minutes at the factory and in five days at the port.",
      },
      { type: "h2", text: "Step 7: Check the goods when they arrive" },
      {
        type: "p",
        text: "Open cartons from different places in the shipment, count, measure five pieces per size and compare with the approved sample. Report problems with photos straight away: our own limit is 7 days after delivery.",
      },
      { type: "h2", text: "Five mistakes first-time importers make" },
      {
        type: "ol",
        items: [
          "Comparing garment prices instead of landed costs.",
          "Forgetting proof of origin and paying a duty they could have avoided.",
          "Ordering winter goods in September.",
          "Sending the label text after production has started.",
          "Shipping everything by air because the sample was approved late.",
        ],
      },
    ],
    faq: [
      {
        q: "How long does it take to import clothes from India?",
        a: "Plan three to four months for a first order: 7–10 days for each sample round plus courier, 30–45 days for production, and several weeks for sea freight and customs. By air you save about a month.",
      },
      {
        q: "Is it cheaper to import from India or from China?",
        a: "It depends on the garment and on your country's duties. For cotton knitwear, India grows and spins its own cotton, and since July 2026 Indian garments enter the UK free of duty. Compare the landed cost of the same specification.",
      },
      {
        q: "What is the smallest order that makes sense to import?",
        a: "Technically 100 pieces per colour. Economically, a few hundred pieces, because customs entry, documents and minimum freight cost almost the same for one carton as for twenty.",
      },
      {
        q: "Which port is used for goods from Tiruppur?",
        a: "Sea freight usually leaves through Tuticorin (Thoothukudi), Kochi or Chennai. Air freight goes through Coimbatore, Chennai, Bengaluru or Kochi. Your forwarder chooses the best connection.",
      },
    ],
    related: ["/export", "/export/uk", "/export/usa", "/moq-terms"],
    sources: [
      { label: "UK Trade Tariff: commodity 6109 10 00 10", href: "https://www.trade-tariff.service.gov.uk/commodities/6109100010" },
      { label: "Federal Register, 28 July 2026: additional duties on products of India", href: "https://www.govinfo.gov/content/pkg/FR-2026-07-28/html/2026-15181.htm" },
      { label: "Press Information Bureau: India–UAE CEPA", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=1799439" },
      { label: "Press Information Bureau: India–EU agreement and textiles", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2219250&reg=3&lang=1" },
      { label: "Australian Border Force: ECTA, customs notice 2022/52", href: "https://www.abf.gov.au/help-and-support-subsite/CustomsNotices/2022-52.pdf" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "why-tiruppur-knitwear-capital",
    label: "Why Tiruppur",
    title: "Why Tiruppur Is India's Knitwear Capital",
    seoTitle: "Why Tiruppur Is India's Knitwear Capital | Remind Me",
    description:
      "How a town of cotton vests became the source of more than half of India's knitwear exports, what makes the cluster fast, and what it means for buyers.",
    category: "Tiruppur",
    published: DATE,
    updated: DATE,
    cover: { image: images.hero },
    answer:
      "Tiruppur in Tamil Nadu makes more than half of India's knitwear exports. The reason is not one big company but thousands of small specialists within a few kilometres: spinners, knitters, dyers, compactors, printers, embroiderers, label makers and sewing units. An order can pass through all of them in days.",
    body: [
      { type: "h2", text: "What does Tiruppur make?" },
      {
        type: "p",
        text: "Tiruppur makes knitted clothing: T-shirts, polos, vests, underwear, hoodies, sportswear, nightwear and babywear, mostly from cotton. Woven clothes such as formal shirts and denim come from other Indian centres. If your garment stretches, Tiruppur can probably make it.",
      },
      { type: "h2", text: "From white vests to world brands" },
      {
        type: "table",
        caption: "Tiruppur's knitwear history",
        headers: ["When", "What happened"],
        rows: [
          ["1920s and 1930s", "The first knitting units open. One account dates the very first to 1925."],
          ["1961", "About 230 units, nearly all making white cotton vests for the Indian market"],
          ["1978", "Verona, an Italian garment importer, starts buying white T-shirts directly from the town"],
          ["1981", "The European retail chain C&A follows, and exports grow quickly"],
          ["2011–2012", "Dyeing units are closed by court order for polluting the Noyyal river, and reopen with systems that recycle the water"],
          ["2025–26", "Exports of about ₹46,000 crore reported by the exporters' association"],
        ],
      },
      {
        type: "p",
        text: "Figures for recent years differ between reports. The association spoke of a record of about ₹46,000 crore for 2025–26, while a later newspaper report gave a lower number. Estimates of Tiruppur's share of India's knitwear exports range from about 55% to 68%.",
      },
      { type: "h2", text: "Why the cluster is fast" },
      {
        type: "ul",
        items: [
          "**Everything is near.** Yarn, knitting, dyeing, compacting, printing, embroidery, labels, buttons and cartons are a short drive apart.",
          "**Specialists do one thing all day.** A unit that only makes flat-knit collars makes them better than a factory that needs them twice a year.",
          "**Problems are solved in person.** If a shade is wrong, someone drives to the dyer with the swatch in the morning and returns with a corrected piece.",
          "**Cotton and spinning mills are close,** in and around Coimbatore.",
          "**People know knitwear.** It is the town's main trade, so experienced tailors, checkers and packers are easier to find than elsewhere.",
        ],
      },
      { type: "h2", text: "What about the environment?" },
      {
        type: "p",
        text: "Dyeing used to pollute the Noyyal river badly. In 2011 the Madras High Court had the town's dyeing units closed. They were allowed to work again with zero liquid discharge: the water is treated and reused, and no waste water may be released. It made dyeing in Tiruppur more expensive, and it is one reason why a very cheap price for dyed fabric deserves a question.",
      },
      { type: "h2", text: "What it means for you as a buyer" },
      {
        type: "ul",
        items: [
          "You can order small and large quantities in the same town, because units of every size exist.",
          "Ask who does which step. Good manufacturers say openly what they do themselves and what they give to specialists.",
          "Avoid the weeks around Pongal in January and Deepavali in October or November for urgent orders. Many workers travel home.",
          "Visit if you can. Fabric shops, trim shops and factories can be seen in one or two days.",
        ],
      },
      { type: "h2", text: "Where we fit in" },
      {
        type: "p",
        text: "Remind Me Clothing works in Semmipalayam near Palladam, on the Coimbatore side of Tiruppur district. We cut, sew, finish and pack here, and use the cluster for knitting, dyeing and special processes. See [how to reach us](/garment-factory-palladam-tiruppur).",
      },
    ],
    faq: [
      {
        q: "Is it Tiruppur or Tirupur?",
        a: "Both. Tiruppur is the official spelling today, and Tirupur is the older one that many people still use. In Tamil it is திருப்பூர்.",
      },
      {
        q: "Why is Tiruppur called Dollar City?",
        a: "Because so much of what it makes is exported and paid for in foreign currency. \"Knitwear capital\", \"T-shirt town\" and \"Banian City\" are other nicknames. Banian is the Indian word for a cotton vest.",
      },
      {
        q: "How far is Tiruppur from Coimbatore?",
        a: "About 50 km by road. The nearest airport is Coimbatore International Airport, and Tiruppur has its own railway station on the main line between Chennai and Coimbatore.",
      },
      {
        q: "Can small brands order from Tiruppur?",
        a: "Yes. Large exporters often want thousands of pieces, but many manufacturers, including us, start at 100 pieces per colour.",
      },
    ],
    related: ["/garment-factory-palladam-tiruppur", "/export", "/fabrics", "/process"],
    sources: [
      { label: "Upstox: how one textile cluster became India's export powerhouse", href: "https://upstox.com/news/upstox-originals/investing/tiruppur-s-rise-how-one-textile-cluster-became-india-s-export-powerhouse/article-201077/" },
      { label: "Business Standard: how a small cluster turned into a textile export powerhouse", href: "https://www.business-standard.com/economy/news/tiruppur-how-a-small-cluster-turned-into-a-textile-export-powerhouse-126091400658_1.html" },
      { label: "Construction World: Tiruppur posts record exports of ₹460 billion in FY26", href: "https://www.constructionworld.in/policy-updates-and-economic-news/tiruppur-posts-record-rs-460-bn-exports-in-fy26/93856" },
      { label: "Down To Earth: Tirupur dyeing units told to close", href: "https://www.downtoearth.org.in/environment/tirupur-dyeing-units-told-to-close-33025" },
      { label: "Business Standard: Tirupur textile units achieve zero liquid discharge", href: "https://business-standard.com/article/economy-policy/tirupur-textile-units-achieve-zero-liquid-discharge-112120702031_1.html" },
      { label: "Madras Institute of Development Studies: the knitwear cluster in Tiruppur (PDF)", href: "https://www.mids.ac.in/assets/doc/WP_126.pdf" },
    ],
  },
];
