import type { Post } from "@/data/types";
import { images } from "@/data/content";

const DATE = "2026-12-25";

/** Articles about planning and ordering. */
export const orderingPosts: Post[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "how-to-start-a-clothing-brand-in-india",
    label: "Start a clothing brand",
    title: "How to Start a Clothing Brand in India: From Idea to First 300 Pieces",
    seoTitle: "How to Start a Clothing Brand in India | Remind Me",
    description:
      "Ten practical steps to start a clothing brand in India: product, name, registration, samples, first order, legal label, price and launch, from a factory's view.",
    category: "Ordering",
    published: DATE,
    updated: DATE,
    cover: { image: images.privateLabel },
    answer:
      "Start with one product for one clear group of customers. Check that your name is free, design two or three pieces, get samples and wash them, then make a first batch of about 300 pieces: one style in three colours. Register your business and GST, put the legally required details on the label, and keep a good part of your money for photos, marketing and delivery.",
    body: [
      { type: "h2", text: "1. Choose one customer and one product" },
      {
        type: "p",
        text: "\"T-shirts for everyone\" competes with the largest companies in the country. \"Oversized T-shirts for gym-goers in Hyderabad\" or \"soft rompers for babies with sensitive skin\" is a brand. Write one sentence: who buys it, why, and what they buy today instead. If you can't write it, wait with the order.",
      },
      { type: "h2", text: "2. Find a name that is free" },
      {
        type: "p",
        text: "Before you print a single label, search the name in three places: the trademark register of the Government of India (clothing is class 25), the domain you want and Instagram. A name that someone else has registered can cost you the whole stock.",
      },
      { type: "h2", text: "3. Register the business" },
      {
        type: "ul",
        items: [
          "Choose a form: sole proprietorship is the simplest, an LLP or private limited company suits partners and investors.",
          "Open a current account in the name of the business.",
          "Apply for a GST number. Marketplaces normally ask for it, and with it you can claim back the GST you pay to suppliers.",
          "Ask an accountant once, for an hour. The rules depend on your turnover and on where you sell.",
        ],
      },
      { type: "h2", text: "4. Turn the idea into instructions" },
      {
        type: "p",
        text: "A manufacturer needs a drawing, measurements, fabric, colours and artwork. Together they are called a tech pack. It doesn't have to look professional, but it has to be complete: here is a [tech pack checklist](/blog/tech-pack-checklist). A T-shirt that fits exactly the way you want is just as useful.",
      },
      { type: "h2", text: "5. Order samples and be strict with them" },
      {
        type: "p",
        text: "Wash the sample three times. Wear it for a day. Let five people from your target group try it on without telling them what to look for. Write down everything they pull, stretch or adjust. It is the cheapest market research you will ever do.",
      },
      { type: "h2", text: "6. Plan the first 300 pieces" },
      {
        type: "p",
        text: "With a minimum of 300 pieces per style and 100 per colour, you have a few good options:",
      },
      {
        type: "table",
        caption: "Three ways to plan a first order of 300 pieces",
        headers: ["Plan", "What you get", "Good when"],
        rows: [
          ["One design, three colours", "100 pieces in each colour", "You believe in one strong design"],
          ["One T-shirt, three prints", "One colour of fabric per print, 100 each", "You want to test which artwork sells"],
          ["Two colours, 150 each", "More pieces per size", "You sell mostly in M and L and hate being sold out"],
        ],
      },
      {
        type: "p",
        text: "How many of each size? See [splitting an order into colours and sizes](/blog/clothing-moq-size-ratio).",
      },
      { type: "h2", text: "7. Put the right details on the label" },
      {
        type: "p",
        text: "For garments sold loose or open in India, four details are required: the name and address of the manufacturer, marketer or brand owner, a customer care email and phone number, the size (S, M, L with centimetres or metres) and the MRP. Add fibre content and washing symbols, because customers look for them. More on labels: [private label clothing](/private-label).",
      },
      { type: "h2", text: "8. Set a price that leaves something over" },
      {
        type: "p",
        text: "New brands often add up the garment price and the courier and stop there. Your selling price has to pay for all of this:",
      },
      {
        type: "ul",
        items: [
          "Garment, print, label and packing.",
          "GST, freight from the factory and storage.",
          "Payment fees or marketplace commission.",
          "Delivery, returns and exchanges.",
          "Photos, samples sent to creators, and advertising.",
          "Pieces you will sell at a discount or not at all.",
          "Your own salary, and the next order.",
        ],
      },
      { type: "h2", text: "9. Photograph it well, then open the shop" },
      {
        type: "p",
        text: "People can't touch your T-shirt online. Show the fabric up close, the neck, the print and the same T-shirt on two body types with their height and size. Give the GSM and a size chart in centimetres. This answers most questions and reduces returns.",
      },
      { type: "h2", text: "10. Reorder from numbers, not from feelings" },
      {
        type: "p",
        text: "After four weeks, write down what sold by colour and size. Production takes 30–45 days after approval, so reorder when you have about two months of stock left, not when M is sold out.",
      },
      {
        type: "note",
        title: "Three mistakes that cost the most",
        text: "Too many designs in the first order. Skipping the wash test. Spending everything on stock and having nothing left to tell people about it.",
      },
    ],
    faq: [
      {
        q: "How much money do I need to start a clothing brand in India?",
        a: "Work it out from five figures: the quotation for your first 300 pieces, samples, branding and labels, photos, and three months of marketing and delivery. Get the first figure in writing, then plan at least as much again for everything else.",
      },
      {
        q: "Do I need a GST number to sell clothes online?",
        a: "Marketplaces normally ask for one, and you need it to claim the GST on your purchases. There are exceptions for very small sellers within one state. Ask an accountant, because the rules and limits change.",
      },
      {
        q: "How many designs should a new brand start with?",
        a: "One to three. Each extra design splits your quantity, your photos and your customers' attention. It is better to sell out of one good T-shirt than to store ten.",
      },
      {
        q: "Can I start with fewer than 300 pieces?",
        a: "You can print on ready-made T-shirts for a first test of your artwork. Once you know that people buy, move to your own fabric, fit and label, where the usual minimum is 100 pieces per colour and 300 per style.",
      },
    ],
    related: ["/private-label", "/blog/clothing-moq-size-ratio", "/blog/tech-pack-checklist", "/garments/oversized-t-shirts"],
    sources: [
      { label: "Press Information Bureau: garments sold loose or open, required declarations", href: "https://www.pib.gov.in/PressReleaseIframePage.aspx?PRID=1854289" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "clothing-moq-size-ratio",
    label: "MOQ and size ratio",
    title: "MOQ Explained: How to Split 300 Pieces Into Colours and Sizes",
    seoTitle: "Clothing MOQ and Size Ratio Explained | Remind Me",
    description:
      "What MOQ means for clothes, why factories have one, and how to divide 300 pieces into colours and sizes without running out of M and L first.",
    category: "Ordering",
    published: DATE,
    updated: DATE,
    cover: { shape: "oversized" },
    answer:
      "MOQ is the minimum order quantity: the smallest number of pieces a factory makes in one run. With 300 pieces per style and 100 per colour, order one design in three colours. For adult unisex T-shirts, split every 100 pieces into about 15 S, 30 M, 30 L, 18 XL and 7 XXL, then correct the split with your own sales.",
    body: [
      { type: "h2", text: "What does MOQ mean?" },
      {
        type: "p",
        text: "MOQ stands for minimum order quantity. For clothes there are usually two numbers, and both have to be met:",
      },
      {
        type: "ul",
        items: [
          "**Per style:** all pieces with the same pattern and fabric type together, in every colour and size. For most of our garments, 300.",
          "**Per colour:** all sizes of one fabric colour together. For most of our garments, 100.",
        ],
      },
      { type: "h2", text: "Why factories have a minimum" },
      {
        type: "p",
        text: "Fabric is dyed in lots, and a dyeing machine needs a certain weight of cloth to give an even shade. 100 T-shirts of 180 GSM use about 24 kg of fabric. Below that, dyeing, cutting and print set-up are shared by too few pieces, and the price per T-shirt climbs steeply.",
      },
      { type: "h2", text: "The size ratio for 100 pieces" },
      { type: "figure", name: "size-split" },
      {
        type: "p",
        text: "M and L sell first almost everywhere. That is why the usual mistake, 20 pieces of each size, leaves you with unsold S and XXL while your best sizes are gone in two weeks.",
      },
      {
        type: "table",
        caption: "Starting size splits per 100 pieces",
        headers: ["Customers", "XS", "S", "M", "L", "XL", "XXL"],
        rows: [
          ["Adult unisex, regular fit", "–", "15", "30", "30", "18", "7"],
          ["Women's fitted", "10", "28", "32", "20", "10", "–"],
          ["Oversized streetwear", "–", "22", "35", "28", "15", "–"],
          ["Company staff, men", "–", "8", "25", "32", "23", "12"],
        ],
      },
      {
        type: "p",
        text: "These are starting points from us, not statistics. After your first sale you have something better: your own numbers.",
      },
      { type: "h2", text: "Three ways to use a 300-piece minimum" },
      {
        type: "ol",
        items: [
          "**Three colours of one design.** Simple to photograph and sell. Take two safe colours, such as black and off-white, and one that people remember.",
          "**Three prints on one T-shirt.** Same pattern and fabric, one colour per print. It tests your artwork at the lowest risk.",
          "**One colour, two prints.** 300 black T-shirts, 150 with each print. More depth in M and L, fewer sizes sold out.",
        ],
      },
      { type: "h2", text: "When the minimum is still too high" },
      {
        type: "ul",
        items: [
          "Take pre-orders for two weeks, then order exactly what was sold plus 20%.",
          "Share a fabric colour with another small brand. The dye lot is one, the patterns are two. Ask us before you plan it.",
          "Start with [sublimated jerseys](/garments/sports-jerseys), where the minimum is 100 pieces in any mix of designs.",
          "Test the artwork on ready-made T-shirts first and move to your own later.",
        ],
      },
      { type: "h2", text: "When to reorder" },
      {
        type: "p",
        text: "Count your weekly sales of M and L. A repeat order needs about six to eight weeks from confirmation to your store. If you sell 15 pieces a week, reorder when 100 to 120 are left. All minimums are listed on our [MOQ and terms page](/moq-terms).",
      },
    ],
    faq: [
      {
        q: "What does \"MOQ 100 per colour\" mean?",
        a: "You need at least 100 pieces in each fabric colour, all sizes added together. 100 black T-shirts split over S to XXL meet it. 60 black and 40 white don't.",
      },
      {
        q: "Does a different print count as a new style?",
        a: "The T-shirt stays the same style if pattern and fabric are the same. The print still has its own set-up, so tell us how many designs you plan and we'll quote them together.",
      },
      {
        q: "Which size sells most in India?",
        a: "For unisex T-shirts, M and L together usually make up more than half of all sales. The exact share depends on your customers, so check your own orders after the first month.",
      },
      {
        q: "Is a lower MOQ always better?",
        a: "Not always. A very low minimum usually means ready-made garments with your print. That is fine for a test, but you can't choose the fabric, the fit or the colour.",
      },
    ],
    related: ["/moq-terms", "/blog/how-to-start-a-clothing-brand-in-india", "/garments/oversized-t-shirts", "/blog/custom-t-shirt-cost-factors"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "tech-pack-checklist",
    label: "Tech pack checklist",
    title: "What Goes in a Tech Pack? A Checklist for T-Shirts and Hoodies",
    seoTitle: "Tech Pack Checklist for T-Shirts & Hoodies | Remind Me",
    description:
      "The eight things a clothing factory needs to make your garment right the first time, with a sample size chart and measuring points for a T-shirt.",
    category: "Ordering",
    published: DATE,
    updated: DATE,
    cover: { image: images.designStudio },
    answer:
      "A tech pack is the instruction sheet for one garment. It needs eight things: a front and back drawing, a size chart in centimetres, the fabric with its GSM, the colours, the artwork with size and position, sewing details, labels, and packing. Two clear pages are enough for a T-shirt.",
    body: [
      { type: "h2", text: "The eight parts of a tech pack" },
      {
        type: "ol",
        items: [
          "**Drawing.** Front and back, flat, without shading. A clear photo of a similar garment works for simple styles.",
          "**Size chart.** Every measurement for every size, in centimetres, with the tolerance you accept.",
          "**Fabric.** Knit, fibre content, GSM and finish: \"single jersey, 100% combed cotton, 180 GSM, bio-washed, compacted\".",
          "**Colours.** Pantone textile numbers (they end in TCX), or a piece of cloth. A colour on a phone screen is not a colour.",
          "**Artwork.** The file, the width in centimetres, the distance from the collar and the print method.",
          "**Sewing details.** Neck rib width, hem width, type of stitch, pocket, cuffs, drawcord.",
          "**Labels.** Neck label, care label, size, tag, and where each one goes.",
          "**Packing.** Folding, polybag, stickers, pieces per carton, carton marks.",
        ],
      },
      { type: "h2", text: "How to measure a T-shirt" },
      { type: "figure", name: "measure-points" },
      { type: "h2", text: "Example: size chart for a regular T-shirt" },
      {
        type: "table",
        caption: "Example size chart for a regular unisex T-shirt, in centimetres",
        headers: ["Point", "S", "M", "L", "XL"],
        rows: [
          ["A. Chest (half)", "50", "53", "56", "59"],
          ["B. Body length", "69", "71", "73", "75"],
          ["C. Shoulder", "43", "45", "47", "49"],
          ["D. Sleeve length", "20", "21", "22", "23"],
          ["E. Sleeve opening", "17", "18", "19", "20"],
          ["F. Neck width", "17", "17.5", "18", "18.5"],
        ],
      },
      {
        type: "p",
        text: "It is an example to copy the layout from, not a standard. Sizes differ from brand to brand, and yours should follow your customers.",
      },
      { type: "h2", text: "Extra lines for a hoodie" },
      {
        type: "ul",
        items: [
          "Hood height and depth, and whether the hood is lined.",
          "Pocket width, height and distance from the hem.",
          "Rib height at cuff and hem.",
          "Drawcord: type, length and end pieces. None for children.",
          "Zip: length, colour, metal or plastic, and the shape of the puller.",
        ],
      },
      { type: "h2", text: "No tech pack? Send a garment" },
      {
        type: "p",
        text: "If you have a T-shirt that fits exactly as you want, post it to us with a note of what should change: \"same body, sleeve 2 cm longer, 240 GSM\". We measure it and write the chart. Our design studio, [Designing Portal](https://www.designingportal.com/), can also draw the full tech pack for you.",
      },
      { type: "h2", text: "Mistakes to avoid" },
      {
        type: "ul",
        items: [
          "Chest given all the way round in one place and half in another.",
          "Artwork without a size, so the factory has to guess.",
          "\"Same as the photo\" with a photo of a model, where nobody can see the fit.",
          "Sizes copied from a brand in another country.",
          "Changes sent in five WhatsApp messages. Put them into one final file, with a date.",
        ],
      },
    ],
    faq: [
      {
        q: "Do I need a tech pack for a simple T-shirt?",
        a: "For a plain T-shirt with one print, a reference garment, a size chart and the artwork with its position are enough. For hoodies, sets and babywear, a full tech pack saves at least one sample round.",
      },
      {
        q: "Which program should I use to make a tech pack?",
        a: "Anything that makes a clear PDF. Professionals use Adobe Illustrator with a spreadsheet, but a slide with a drawing, arrows and a table works well too.",
      },
      {
        q: "What tolerance should I write in the size chart?",
        a: "±1 cm for small measurements such as neck and sleeve opening, and ±1.5 to 2 cm for chest and length. Knitted fabric moves, so tighter limits are hard to keep in bulk.",
      },
      {
        q: "Who owns the tech pack and the pattern?",
        a: "Settle it in writing before the first sample. Keep your own copy of every file, including the final size chart after the changes made during sampling.",
      },
    ],
    related: ["/private-label", "/blog/how-to-start-a-clothing-brand-in-india", "/garments/hoodies-sweatshirts", "/blog/combed-cotton-bio-wash-pre-shrunk"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "custom-t-shirt-cost-factors",
    label: "What a T-shirt costs",
    title: "What Decides the Price of a Custom T-Shirt?",
    seoTitle: "What Decides the Price of a Custom T-Shirt? | Remind Me",
    description:
      "Fabric, quantity, print, extras and tax: how a T-shirt price is built, how to calculate the fabric in one T-shirt, and six ways to save without looking cheap.",
    category: "Ordering",
    published: DATE,
    updated: DATE,
    cover: { image: images.bulkProduction },
    answer:
      "Five things decide the price of a custom T-shirt: how much fabric is in it, how many pieces you order, the print, extras such as labels and packing, and tax and freight on top. Fabric is usually the largest part. A 240 GSM oversized T-shirt needs about 57% more fabric than a regular one of 180 GSM.",
    body: [
      { type: "h2", text: "How much fabric is in one T-shirt?" },
      {
        type: "p",
        text: "You can work it out with a formula that every merchandiser in Tiruppur knows. All lengths are in centimetres, and the chest is measured flat:",
      },
      {
        type: "note",
        title: "Fabric per T-shirt",
        text: "(body length + sleeve length + 10) × (half chest + 4) × 2 = area in cm². Divide by 10,000 for square metres, multiply by the GSM for grams, and add about 10% for cutting waste.",
      },
      {
        type: "table",
        caption: "Fabric needed for a regular and an oversized T-shirt in size M",
        headers: ["Step", "Regular, 180 GSM", "Oversized, 240 GSM"],
        rows: [
          ["Body length, sleeve, half chest", "72, 22 and 54 cm", "74, 24 and 62 cm"],
          ["Area", "104 × 58 × 2 = 1.21 m²", "108 × 66 × 2 = 1.43 m²"],
          ["Weight", "217 g", "342 g"],
          ["With 10% waste", "About 239 g", "About 376 g"],
        ],
      },
      {
        type: "p",
        text: "The oversized T-shirt needs 57% more fabric: one part of the difference comes from the heavier cloth, the other from the wider pattern. That is why it can never cost the same, even with the same print.",
      },
      { type: "h2", text: "Why quantity changes the price" },
      {
        type: "p",
        text: "Some costs are paid once per order: the pattern, the shade approval, the print screens, setting up the cutting table. Divided by 100 pieces they are noticeable, divided by 1,000 they almost disappear. Fabric and sewing cost nearly the same for every piece, so the price falls quickly at first and then flattens.",
      },
      { type: "h2", text: "What the print adds" },
      {
        type: "ul",
        items: [
          "**Screen print:** each colour needs a screen. One colour less saves money on every order.",
          "**DTF:** priced by area. A small chest print costs far less than a full back.",
          "**Embroidery:** priced by the number of stitches. An outlined logo is cheaper than a filled one.",
          "**A second position,** such as the sleeve, is a second operation.",
        ],
      },
      { type: "h2", text: "Extras that people forget" },
      {
        type: "p",
        text: "Woven label, care label, swing tag, string, polybag, size sticker and carton are small amounts that add up. Decide on them before you compare prices, or two quotations will describe two different products.",
      },
      { type: "h2", text: "Tax and freight" },
      {
        type: "p",
        text: "In India, garments with a sale value of up to ₹2,500 per piece carry 5% GST, and above that 18%. Our prices are quoted without GST and freight. For orders from abroad, add the import duty and tax of your country: see the [export page](/export).",
      },
      { type: "h2", text: "Six ways to save without looking cheap" },
      {
        type: "ol",
        items: [
          "Order fewer colours and more pieces of each.",
          "Reduce the print from four colours to two. It often looks better too.",
          "Use 180 GSM instead of 200 where nobody will notice.",
          "Print the neck label instead of sewing in a woven one.",
          "Approve samples quickly, so nothing has to be done in a hurry.",
          "Send goods by road or sea, not by air.",
        ],
      },
      { type: "h2", text: "How to compare two quotations fairly" },
      {
        type: "p",
        text: "Put them side by side and check that both name the same fabric, GSM, finish, print size and number of colours, label, packing, tax and place of delivery. If one is much cheaper, one of these points is missing. The GSM and the word \"combed\" are the usual suspects.",
      },
    ],
    faq: [
      {
        q: "Why don't you publish a price list?",
        a: "Because a price without the details would be wrong. Weight, quantity, print and packing change it too much. Send us these details and you get a written quotation within 1–2 days, valid for 15 days.",
      },
      {
        q: "How many T-shirts can be made from 1 kg of fabric?",
        a: "About four regular T-shirts of 180 GSM in size M, or between two and three oversized ones of 240 GSM. The exact number depends on size, pattern and cutting waste.",
      },
      {
        q: "Is a heavier T-shirt always more expensive?",
        a: "With the same yarn and pattern, yes, because cotton is bought by weight. But a light T-shirt made from fine combed yarn can cost more than a heavy one made from simple carded yarn.",
      },
      {
        q: "At what quantity does the price drop most?",
        a: "The largest step is usually between 100 and 500 pieces per colour, because set-up costs are spread quickly. After about 1,000 pieces the price changes much less.",
      },
    ],
    related: ["/blog/t-shirt-gsm-guide", "/blog/dtf-vs-screen-printing-vs-dtg", "/moq-terms", "/garments/t-shirts"],
    sources: [
      { label: "Press Information Bureau: GST rates on garments from 22 September 2025", href: "https://www.pib.gov.in/PressReleasePage.aspx?PRID=2163555&reg=48&lang=2" },
      { label: "Online Clothing Study: how fabric consumption is calculated", href: "https://onlineclothingstudy.com/2020/04/how-do-we-calculate-fabric-consumption.html" },
    ],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "school-uniform-order-planning",
    label: "School uniform planning",
    title: "School Uniform Orders: A Calendar That Works Back From June",
    seoTitle: "School Uniform Order Planning for June | Remind Me",
    description:
      "When a school should choose, sample, order and receive uniforms, how to collect sizes from hundreds of students, and what to check on delivery day.",
    category: "Ordering",
    published: DATE,
    updated: DATE,
    cover: { shape: "polo" },
    answer:
      "For a June reopening, choose styles and collect sizes in January, approve the sample in February, confirm the order in March and receive the uniforms in late May. Production takes 30–45 days after approval, and the rest of the time goes into size lists, corrections and exchanges. If your term starts in April, begin in November.",
    body: [
      { type: "h2", text: "The calendar" },
      { type: "figure", name: "school-plan" },
      { type: "h2", text: "January: decide what is worn on which day" },
      {
        type: "p",
        text: "List the garments per student before you talk about prices: how many daily polos, how many sports T-shirts, one pair of track pants or two? Two daily sets and two sports sets per student is a common plan. Then decide who pays and who hands out, because it decides how the goods have to be packed.",
      },
      { type: "h2", text: "How to collect sizes from 800 students" },
      {
        type: "ol",
        items: [
          "Order a size set: one garment in every size.",
          "Give each class one period. Students try on two sizes and choose.",
          "Write class, roll number, name and size into one spreadsheet. Don't use paper lists.",
          "For new admissions, estimate from last year's class in the same grade.",
          "Add about 5% spare pieces, mostly in the middle sizes.",
        ],
      },
      {
        type: "p",
        text: "Children grow about 5–6 cm in a year. If a child stands between two sizes, take the larger one.",
      },
      { type: "h2", text: "February: test the sample like a student" },
      {
        type: "ul",
        items: [
          "Wash it ten times in the machine that parents use, with ordinary detergent.",
          "Hang it in full sun for a day and compare the colour with an unwashed piece.",
          "Pull the collar, open and close the placket, and check the crest for loose threads.",
          "Let one active student wear it for a week, including sports.",
        ],
      },
      { type: "h2", text: "House colours without a large order" },
      {
        type: "p",
        text: "Four houses in four fabric colours need 100 T-shirts each. For smaller schools, sublimated T-shirts are easier: the minimum is 100 pieces in any mix of designs, so all four houses fit into one order. Read more about [sports jerseys](/garments/sports-jerseys).",
      },
      { type: "h2", text: "March: what belongs in the order" },
      {
        type: "ul",
        items: [
          "The quantity per garment, colour and size, taken from the spreadsheet.",
          "Fabric, GSM and shade, with a signed sample kept by both sides.",
          "The delivery date, and the address and contact person at school.",
          "How it is packed: by size, or by class with names.",
          "What happens with wrong sizes and faulty pieces.",
        ],
      },
      { type: "h2", text: "Delivery day" },
      {
        type: "p",
        text: "Count the cartons before you sign. Open one carton of each size and compare a piece with the signed sample. Report any problem in writing with photos within 7 days. Then hand out class by class, and set one fixed afternoon for exchanges.",
      },
    ],
    faq: [
      {
        q: "How many uniforms does one student need?",
        a: "Two daily sets and two sports sets are enough when parents wash twice a week. With one set, the uniform is washed every evening and wears out before the year ends.",
      },
      {
        q: "Which fabric is best for school T-shirts?",
        a: "For daily wear, a cotton-poly knit: it is comfortable, dries quickly and keeps its colour. Pure cotton is softer but fades and shrinks sooner. For sports, choose polyester dri-fit.",
      },
      {
        q: "Can a school order uniforms in the middle of the year?",
        a: "Yes. Allow about two months from the first conversation to delivery, and order enough to meet the minimum of 100 pieces per colour. Outside January to May, the planning is usually calmer.",
      },
      {
        q: "Should the school change its uniform design every year?",
        a: "No. Keep the design for at least three years. Families can hand clothes down, leftover stock stays usable, and repeat orders are simpler for everyone.",
      },
    ],
    related: ["/garments/school-uniforms", "/garments/sports-jerseys", "/garments/polo-t-shirts", "/garment-factory-palladam-tiruppur"],
  },
];
