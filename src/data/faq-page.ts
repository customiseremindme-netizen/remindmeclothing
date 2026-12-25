import type { QA } from "@/data/types";

/**
 * Questions on /faq, grouped. The eight questions on /moq-terms (src/data/guides.ts) are shown there
 * and repeated here only in other words, so each answer is marked up for search engines once.
 */
export const faqPage = {
  seo: {
    title: "Garment Manufacturing FAQ: MOQ, Samples, Price | Remind Me",
    description:
      "Answers from a Tiruppur garment manufacturer: how the minimum order is counted, samples, GSM, print files, payment, delivery times, faults and export.",
  },
  overline: "QUESTIONS & ANSWERS",
  heading: "Everything Buyers Ask Before They Order.",
  intro:
    "Short, straight answers about ordering clothes from Remind Me Clothing in Palladam, Tiruppur: quantities, samples, fabric, printing, payment, delivery and export. If your question isn't here, send it on WhatsApp to +91 96009 08127.",
  groups: [
    {
      id: "ordering",
      title: "Ordering and quantities",
      items: [
        {
          q: "How is the minimum of 100 pieces per colour counted?",
          a: "Per style and fabric colour, not per size or per print. 100 black T-shirts in S, M, L, XL and XXL are one colour. 50 black and 50 white are two colours with 50 each, which is below the minimum. See [MOQ & terms](/moq-terms) for every garment.",
        },
        {
          q: "Why is there a minimum quantity at all?",
          a: "Fabric is knitted and dyed in lots, and it is cut in many layers at once. Setting up the dyeing, cutting table and print costs the same for 20 pieces as for 200. Below a certain number, that cost would be larger than the garment itself.",
        },
        {
          q: "Can I mix different garments in one order?",
          a: "Yes. T-shirts, hoodies and joggers can be ordered together and packed in one shipment. Each style has its own minimum.",
        },
        {
          q: "Can I order again in a smaller quantity later?",
          a: "Repeat orders follow the same minimum, because the fabric is knitted and dyed again. Plan spare pieces in your best-selling sizes with the first order.",
        },
        {
          q: "Who can order from you?",
          a: "Clothing brands, shops, schools, companies, hotels, sports clubs, event organisers and export buyers. We manufacture in bulk and don't sell single pieces.",
        },
        {
          q: "I only have an idea and no design. Can you still help?",
          a: "Yes. Send a photo of something similar and a few words about what should be different. For logos, artwork, labels and tech packs, our design studio [Designing Portal](https://www.designingportal.com/) can prepare the files.",
        },
      ],
    },
    {
      id: "samples",
      title: "Samples",
      items: [
        {
          q: "Do I have to pay for the sample?",
          a: "Yes. Samples are charged per style, and the amount is adjusted against your bulk order once you confirm it. Courier charges for samples are paid by the buyer.",
        },
        {
          q: "What should I check on a sample?",
          a: "Measure it against your size chart, wash it two or three times and measure again. Then check the neck, the print and the seams, and wear it for a day. Write down every change before you approve, because the bulk is made to match the approved sample.",
        },
        {
          q: "How many sample rounds are normal?",
          a: "One or two. The first sample shows fit and fabric, the second shows your corrections. Clear measurements and a reference garment save a round. Each round adds about 7–10 days.",
        },
        {
          q: "Can I get a fabric swatch before the sample?",
          a: "Ask for it when you send your enquiry. A small piece of cloth helps you decide on weight and feel before a garment is sewn.",
        },
      ],
    },
    {
      id: "fabric",
      title: "Fabric and fit",
      items: [
        {
          q: "What does GSM mean?",
          a: "GSM is grams per square metre, the weight of a fabric. A normal T-shirt has 160–200 GSM, an oversized T-shirt 220–300 and a warm hoodie 320–400. A higher number means thicker and heavier, not automatically better. See the [GSM guide](/blog/t-shirt-gsm-guide).",
        },
        {
          q: "What is the difference between combed and carded cotton?",
          a: "Combing removes short fibres before spinning. The yarn is smoother and stronger, so the T-shirt feels softer and pills less. Carded cotton skips that step and costs less.",
        },
        {
          q: "Do you make woven clothes such as shirts, trousers or jeans?",
          a: "No. We make knitted garments only: T-shirts, polos, hoodies, sweatshirts, joggers, jerseys, tank tops, babywear and kidswear.",
        },
        {
          q: "Can I send my own fabric?",
          a: "Ask us first. We need to know the fabric, its width, weight and shrinkage before we can say whether it is suitable and what the price would be.",
        },
        {
          q: "How exact are the measurements?",
          a: "Knitted fabric stretches, so garments carry a tolerance of ±1–2 cm on each measurement. Colour follows the approved sample or lab dip within normal dye-lot variation.",
        },
      ],
    },
    {
      id: "printing",
      title: "Printing and branding",
      items: [
        {
          q: "Which file format do you need for printing?",
          a: "A vector file (AI, EPS, SVG or PDF) for logos and flat artwork. For photos and paintings, a PNG with a transparent background at 300 DPI in the final print size.",
        },
        {
          q: "How large can a print be?",
          a: "Most front prints are 28–32 cm wide on adult sizes. Larger or all-over prints are possible with some methods: tell us the size in centimetres, and we'll say which method fits. Use a smaller print on children's sizes.",
        },
        {
          q: "Which print lasts longest?",
          a: "Embroidery and sublimation last as long as the garment. Screen print comes next and survives years of washing when it is cured properly. DTF lasts well too if it is washed inside out in cool water. Compare all methods in our [printing guide](/printing).",
        },
        {
          q: "Can you sew in my own neck labels?",
          a: "Yes. We can source woven or printed labels with your order, or sew in labels that you send. Printed neck labels are a good choice if the back of the neck should stay soft.",
        },
      ],
    },
    {
      id: "payment",
      title: "Price and payment",
      items: [
        {
          q: "What does a custom T-shirt cost?",
          a: "It depends on fabric weight, quantity, number of colours, print and packing, so we quote every order. Send these five details and you get a written price within 1–2 days. Our article on [what decides the price](/blog/custom-t-shirt-cost-factors) shows where you can save.",
        },
        {
          q: "What are your payment terms?",
          a: "50% in advance to confirm the order and start buying fabric, and the balance before dispatch. Prices don't include GST or freight unless the quotation says so.",
        },
        {
          q: "How long is a quotation valid?",
          a: "15 days. Yarn and fabric prices move, so after that we check the price again. A change in quantity, fabric, GSM or print also changes it.",
        },
        {
          q: "Can I cancel after paying the advance?",
          a: "Once fabric is in production, the advance covers the material and work already done and is not refundable. Before that, talk to us straight away.",
        },
      ],
    },
    {
      id: "delivery",
      title: "Production and delivery",
      items: [
        {
          q: "When does the 30–45 day production time start?",
          a: "On the day when both the approved sample and the advance have arrived. Late artwork, late approvals or late payment move the delivery date by the same number of days.",
        },
        {
          q: "Can you deliver faster?",
          a: "Sometimes. Ready-dyed fabric, a simple print and quick approvals save the most time. Tell us your fixed date at the start, and we'll say honestly whether it can be met.",
        },
        {
          q: "Why can I receive a few pieces more or fewer than I ordered?",
          a: "Knitting, dyeing and cutting never come out exactly to the piece. A tolerance of ±3–5% on the ordered quantity is normal, and you pay for the pieces you actually receive.",
        },
        {
          q: "Who pays for transport?",
          a: "The buyer. Goods are handed over at our factory in Tiruppur district unless the quotation says otherwise. You can use your own transporter or courier.",
        },
        {
          q: "What should I do if there is a fault in the goods?",
          a: "Check the goods when they arrive and write to us with photos within 7 days of delivery. Accepted defects are repaired, replaced or credited.",
        },
      ],
    },
    {
      id: "export",
      title: "Export",
      items: [
        {
          q: "Which countries can you make clothes for?",
          a: "We take orders from anywhere. Duties and label rules for the [UK](/export/uk), the [USA](/export/usa), the [UAE](/export/uae), the [European Union](/export/europe) and [Australia](/export/australia) are explained on their own pages.",
        },
        {
          q: "Who handles customs in my country?",
          a: "You, as the importer, or a customs broker or forwarder who works for you. Send us their list of the details and papers they need when you ask for a quote, and we'll confirm in writing what comes with the order.",
        },
        {
          q: "Do I need an import licence for clothes?",
          a: "In most countries no special licence is needed for ordinary clothing, but importers have to register for a customs number, such as an EORI number in the UK and the EU. Your broker can tell you what applies to you.",
        },
      ],
    },
    {
      id: "about",
      title: "About Remind Me Clothing",
      items: [
        {
          q: "Since when has Remind Me Clothing been in business?",
          a: "Since December 2022.",
        },
        {
          q: "Is Remind Me Clothing a manufacturer or a trader?",
          a: "A manufacturer. We cut, sew, finish and pack knitted garments in Palladam, Tiruppur district. Knitting, dyeing and other special steps are sourced close to our floor, as is usual in Tiruppur.",
        },
        {
          q: "How can I reach you?",
          a: "Call or WhatsApp +91 96009 08127, write to info@remindmeclothing.com or use the [enquiry form](/contact#enquiry). We are open Monday to Saturday from 9 AM to 8 PM Indian time.",
        },
      ],
    },
  ] as { id: string; title: string; items: QA[] }[],
};
