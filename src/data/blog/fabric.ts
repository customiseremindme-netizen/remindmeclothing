import type { Post } from "@/data/types";
import { images } from "@/data/content";

const DATE = "2026-12-25";

/** Articles about fabric, fit and printing. */
export const fabricPosts: Post[] = [
  /* ------------------------------------------------------------------ */
  {
    slug: "t-shirt-gsm-guide",
    label: "T-shirt GSM guide",
    title: "T-Shirt GSM Guide: Which Weight Should You Choose?",
    seoTitle: "T-Shirt GSM Guide: 160, 180, 200, 240 | Remind Me",
    description:
      "What GSM means, how 160, 180, 200 and 240 GSM T-shirts feel, which weight suits Indian weather, and how to check the fabric yourself.",
    category: "Fabric & fit",
    published: DATE,
    updated: DATE,
    cover: { shape: "tee" },
    answer:
      "Choose 160 GSM for very hot weather, 180 GSM for an everyday T-shirt, 200 GSM for a fuller, premium feel and 220–260 GSM for an oversized streetwear T-shirt. GSM means grams per square metre. A higher number is heavier, but it says nothing about the quality of the cotton.",
    body: [
      { type: "h2", text: "What does GSM mean?" },
      {
        type: "p",
        text: "GSM is the weight of one square metre of fabric in grams. Factories check it with a round cutter that takes out exactly 100 square centimetres. If that small circle weighs 1.8 grams, the fabric is 180 GSM.",
      },
      {
        type: "p",
        text: "There is an easy way to picture it. A men's T-shirt in size M uses roughly one square metre of fabric, so the finished T-shirt weighs about as many grams as its GSM. A 180 GSM T-shirt lies on the kitchen scale at around 180 grams.",
      },
      { type: "h2", text: "GSM chart for common garments" },
      { type: "figure", name: "garment-weights" },
      { type: "h2", text: "160, 180, 200 or 240 GSM?" },
      {
        type: "table",
        caption: "T-shirt weights compared",
        headers: ["GSM", "Feel", "Best for", "Watch out for"],
        rows: [
          ["140–150", "Thin, very light", "Vests, sports T-shirts in polyester", "White cotton is see-through"],
          ["160", "Light, soft", "Summer T-shirts, giveaways, layering", "Large prints can feel stiff on it"],
          ["180", "Balanced", "Most retail and staff T-shirts", "Little. It is the safe choice"],
          ["200", "Full, firm", "Premium basics", "Warmer in May and June"],
          ["220–240", "Heavy, boxy", "Oversized and streetwear T-shirts", "Needs a pattern made for heavy fabric"],
          ["260–300", "Very heavy", "Statement pieces, cool months", "Higher fabric and freight cost"],
        ],
      },
      { type: "h2", text: "Is a higher GSM better quality?" },
      {
        type: "p",
        text: "No. Two fabrics of 180 GSM can be completely different. One is knitted loosely from thick, hairy yarn. The other is knitted tightly from fine combed yarn. Both weigh the same, but the second is smoother, stronger and keeps its shape. When you compare samples, look at four things besides weight:",
      },
      {
        type: "ul",
        items: [
          "**Yarn:** combed cotton is smoother than carded cotton.",
          "**Density:** hold the fabric against a window. Fewer pinholes of light mean a tighter knit.",
          "**Finish:** bio-washed fabric has a cleaner surface and pills less.",
          "**Shrinkage:** pre-shrunk (compacted) fabric keeps its size at home.",
        ],
      },
      {
        type: "p",
        text: "These words are explained in [combed cotton, bio-wash and pre-shrunk](/blog/combed-cotton-bio-wash-pre-shrunk).",
      },
      { type: "h2", text: "Which GSM suits Indian weather?" },
      {
        type: "p",
        text: "For Chennai, Mumbai or Kolkata, where the air is humid all year, stay between 160 and 180 GSM. For Bengaluru, Pune and Hyderabad, 180 to 240 works in every season. In Delhi and the north, plan two ranges: 160–180 GSM for summer and heavier layers from October. The [India page](/garment-manufacturer-india) has a table by climate.",
      },
      { type: "h2", text: "What GSM does to the price" },
      {
        type: "p",
        text: "Cotton is bought by weight, so fabric cost rises with GSM. A 240 GSM T-shirt with the same pattern needs one third more yarn than a 180 GSM one. Oversized patterns are also larger, so the real difference is bigger: about 57% more fabric in our worked example. You find the calculation in [what decides the price of a custom T-shirt](/blog/custom-t-shirt-cost-factors).",
      },
      { type: "h2", text: "How to check a T-shirt at home" },
      {
        type: "ol",
        items: [
          "Weigh a size M on a kitchen scale. The result should be close to the GSM you were promised.",
          "Put a hand inside the white T-shirt and hold it to the light. You should not see your fingers clearly.",
          "Stretch the neck to double its width and let go. It should spring back.",
          "Measure length and width, wash it three times, and measure again.",
          "Rub the surface ten times with your thumb. Small balls now mean pilling later.",
        ],
      },
    ],
    faq: [
      {
        q: "Is 180 GSM good for a T-shirt?",
        a: "Yes. 180 GSM is the most balanced weight for an everyday cotton T-shirt: opaque enough in white, firm enough for a print and still comfortable in the Indian heat.",
      },
      {
        q: "Is a 240 GSM T-shirt too hot for India?",
        a: "In humid summers it is warm, but the loose, boxy cut of an oversized T-shirt lets air move, which is why 240 GSM still sells all year. For coastal cities, 220 GSM is a good compromise.",
      },
      {
        q: "Which GSM is best for printing?",
        a: "180 GSM or more for screen print and DTF, because the fabric stays flat under the ink. Large puff prints need 220 GSM or more.",
      },
      {
        q: "Does the GSM change after washing?",
        a: "Yes, slightly. When cotton shrinks, the same yarn covers less area, so the GSM goes up a little after the first washes.",
      },
    ],
    related: ["/garments/t-shirts", "/garments/oversized-t-shirts", "/fabrics", "/blog/combed-cotton-bio-wash-pre-shrunk"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "combed-cotton-bio-wash-pre-shrunk",
    label: "Combed, bio-wash, pre-shrunk",
    title: "Combed Cotton, Bio-Wash and Pre-Shrunk: What the Words Mean",
    seoTitle: "Combed Cotton, Bio-Wash, Pre-Shrunk Explained | Remind Me",
    description:
      "Combed, carded, ring-spun, bio-washed, silicone-washed, compacted: what each word on a T-shirt quotation means and whether it is worth paying for.",
    category: "Fabric & fit",
    published: DATE,
    updated: DATE,
    cover: { image: images.textiles },
    answer:
      "Combed cotton has its short fibres removed before spinning, so the yarn is smoother and stronger. Bio-wash is an enzyme bath that removes loose fibres from the fabric's surface. Pre-shrunk (compacted) fabric has been pushed together before cutting, so the garment shrinks less at home. A good everyday T-shirt has all three.",
    body: [
      { type: "h2", text: "Combed and carded: how the yarn is made" },
      {
        type: "p",
        text: "Cotton arrives as a tangle of long and short fibres. Carding straightens them. Combing goes one step further and takes out the short ones, usually more than a tenth of the weight. What is left spins into a smooth, even yarn. That is why a combed T-shirt feels softer, pills less and costs a little more.",
      },
      { type: "h2", text: "Bio-wash: cleaning the surface" },
      {
        type: "p",
        text: "Even good yarn has tiny fibre ends that stand up from the fabric. In a bio-wash, an enzyme called cellulase eats these ends away in a warm bath. The enzyme is natural, but \"bio\" says nothing about organic cotton: the two are separate things.",
      },
      { type: "figure", name: "bio-wash" },
      {
        type: "p",
        text: "The process takes away a little weight and a little strength, so it has to be stopped at the right moment. A fabric that was treated too long feels thin and tears early.",
      },
      { type: "h2", text: "Pre-shrunk: keeping the size" },
      {
        type: "p",
        text: "A knit is pulled long while it is dyed and dried. In the first wash at home it relaxes and becomes shorter. Compacting does this in the factory: steam and pressure push the loops back together before the fabric is cut. \"Pre-shrunk\" therefore means \"will shrink less\", not \"will not shrink\".",
      },
      {
        type: "note",
        title: "Test it yourself",
        text: "Mark two points 50 cm apart on the sample, wash it three times, dry it and measure again. If the distance is now 48.5 cm, it shrank by 1.5 ÷ 50 = 3%. Up to about 5% is common for cotton knits.",
      },
      { type: "h2", text: "All the words in one table" },
      {
        type: "table",
        caption: "Fabric terms explained",
        headers: ["Term", "What it means", "Worth it?"],
        rows: [
          ["Carded", "Fibres straightened, short ones left in", "Fine for giveaways and very low budgets"],
          ["Combed", "Short fibres removed", "Yes, for anything you sell under your name"],
          ["Ring-spun", "Yarn twisted slowly and finely", "Yes. It is the normal way for good T-shirts"],
          ["Compact yarn", "Fibre ends pressed in during spinning", "For premium basics with a very clean surface"],
          ["Yarn count (24s, 30s, 40s)", "Fineness of the yarn. Higher is finer", "Depends on the weight you want"],
          ["Bio-wash", "Loose surface fibres removed with enzymes", "Yes for dark colours and prints"],
          ["Silicone wash", "Softener that gives a silky touch", "Nice in the shop, but it fades with washing"],
          ["Compacted or pre-shrunk", "Shrinkage taken out before cutting", "Always"],
          ["Mercerised", "Treated under tension for shine and strength", "For fine polos and premium T-shirts"],
          ["Organic", "Grown without synthetic pesticides", "If your customers ask. Needs paperwork"],
        ],
      },
      { type: "h2", text: "What to write in your order" },
      {
        type: "p",
        text: "One line is enough, and it makes every quotation comparable: \"Single jersey, 100% combed cotton, 180 GSM, bio-washed, compacted, shrinkage below 5%\". If a quotation doesn't mention one of these points, ask. The answer often explains why one price is lower than another.",
      },
    ],
    faq: [
      {
        q: "Is bio-wash the same as organic?",
        a: "No. Bio-wash is a finishing step with enzymes and can be done on any cotton. Organic describes how the cotton was grown. A T-shirt can be one, both or neither.",
      },
      {
        q: "Does a pre-shrunk T-shirt still shrink?",
        a: "A little. Compacting takes out most of the shrinkage, but a few percent can remain, mostly in length. Hot water and tumble drying make it worse.",
      },
      {
        q: "Is combed cotton good for summer?",
        a: "Yes. Combing makes the yarn smoother, not warmer. For summer, choose combed cotton in a light weight of 160–180 GSM.",
      },
      {
        q: "What does \"30s\" or \"40s\" cotton mean?",
        a: "It is the yarn count: the higher the number, the finer the yarn. Fine 40s yarn gives thin, smooth fabric, while 20s and 24s yarn is used for heavier T-shirts.",
      },
    ],
    related: ["/blog/t-shirt-gsm-guide", "/fabrics", "/garments/t-shirts", "/blog/tech-pack-checklist"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "french-terry-vs-fleece",
    label: "French terry vs fleece",
    title: "French Terry vs Fleece: Which Is Right for Your Hoodie?",
    seoTitle: "French Terry vs Fleece for Hoodies | Remind Me Clothing",
    description:
      "French terry has open loops inside and is cooler. Fleece is brushed and warmer. Compare weight, warmth, printing, care and season for hoodies and joggers.",
    category: "Fabric & fit",
    published: DATE,
    updated: DATE,
    cover: { shape: "hoodie" },
    answer:
      "Choose French terry for a hoodie that is worn most of the year, and fleece for one that has to keep people warm. Both are knitted the same way and look alike from outside. French terry keeps its open loops inside, so air passes through. In fleece the loops are brushed into soft hair that holds warm air.",
    body: [
      { type: "h2", text: "The difference is on the inside" },
      { type: "figure", name: "terry-fleece" },
      { type: "h2", text: "French terry and fleece compared" },
      {
        type: "table",
        caption: "French terry and fleece compared",
        headers: ["Point", "French terry", "Brushed fleece"],
        rows: [
          ["Usual weight", "240–340 GSM", "280–400 GSM"],
          ["Warmth", "Medium", "High"],
          ["Feel inside", "Small loops, cool and dry", "Soft and fluffy"],
          ["Breathes", "Well", "Less"],
          ["After many washes", "Changes little", "The inside becomes flatter and can form small balls"],
          ["Best garments", "Light hoodies, sweatshirts, joggers, shorts", "Winter hoodies, winter joggers"],
          ["Best season in India", "All year in mild cities, October to March elsewhere", "November to February in the north, and the hills"],
        ],
      },
      { type: "h2", text: "Which one suits your customers?" },
      {
        type: "ul",
        items: [
          "**A streetwear label in Mumbai or Bengaluru:** French terry of 280–320 GSM. It looks heavy, but people can wear it indoors.",
          "**A college in Delhi or Chandigarh:** fleece of 320–360 GSM. Students wear it outside in January.",
          "**A brand in the UK or northern Europe:** both. Terry for spring and autumn, fleece of 350–400 GSM for winter.",
          "**Office merchandise:** French terry of 260–280 GSM, because offices are heated or air-conditioned.",
        ],
      },
      { type: "h2", text: "Cotton or a blend?" },
      {
        type: "p",
        text: "French terry in 100% cotton feels natural and takes dye beautifully. Fleece is often a cotton-poly blend, because some polyester makes the brushed side more stable, dries faster and shrinks less. If you want 100% cotton fleece, order the sample early and wash it several times.",
      },
      { type: "h2", text: "Printing on terry and fleece" },
      {
        type: "p",
        text: "The outside of both is smooth, so all common methods work. Embroidery and puff print look best on thick fabric. Large screen prints stay softer on French terry. On fleece, heat-pressed prints can leave a visible frame around the design, because the hair inside is pressed flat: check this on the sample. Compare methods in our [printing guide](/printing).",
      },
      { type: "h2", text: "Care instructions to put on the label" },
      {
        type: "ul",
        items: [
          "Wash inside out at 30 °C with similar colours.",
          "Don't use fabric softener on fleece. It glues the hair together and reduces warmth.",
          "Dry flat or on a line, not in a hot tumble dryer.",
          "Iron only on the outside and never on the print.",
        ],
      },
    ],
    faq: [
      {
        q: "Is French terry warm enough for winter?",
        a: "For mild winters, yes: in Bengaluru, Pune or Hyderabad a 300 GSM French terry hoodie is enough. For north Indian or European winters, choose brushed fleece or wear terry as a layer.",
      },
      {
        q: "Is fleece the same as polyester fleece jackets?",
        a: "No. The fleece used for hoodies is a cotton or cotton-poly knit that is smooth outside and brushed inside. The fluffy jackets sold for trekking are made of pure polyester and are brushed on both sides.",
      },
      {
        q: "What is loopknit?",
        a: "Loopknit is another name for fabric with loops on the inside, so it is the same family as French terry. In Tiruppur both words are used, and the loops can be smaller or larger.",
      },
      {
        q: "Which is better for joggers?",
        a: "French terry of 240–280 GSM for home, travel and mild weather. Fleece of 280–340 GSM for winter. For sport, a stretch polyester knit is better than both.",
      },
    ],
    related: ["/garments/hoodies-sweatshirts", "/garments/joggers", "/blog/t-shirt-gsm-guide", "/fabrics"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "dtf-vs-screen-printing-vs-dtg",
    label: "DTF vs screen printing vs DTG",
    title: "DTF vs Screen Printing vs DTG: Which Should You Pick?",
    seoTitle: "DTF vs Screen Printing vs DTG for T-Shirts | Remind Me",
    description:
      "Three ways to print a T-shirt compared: quantity, colours, fabric, feel and wash life. Plus a simple decision chart and the right artwork file for each.",
    category: "Printing",
    published: DATE,
    updated: DATE,
    cover: { image: images.tshirtDisplay },
    answer:
      "Choose screen printing for 100 or more pieces with one to six flat colours, DTF for full-colour artwork, mixed designs or dark and synthetic fabrics, and DTG for single photo prints on cotton. In bulk, screen printing is the cheapest per piece and lasts longest. DTF is the most flexible of the three.",
    body: [
      { type: "h2", text: "The three methods side by side" },
      {
        type: "table",
        caption: "Screen printing, DTF and DTG compared",
        headers: ["Point", "Screen printing", "DTF", "DTG"],
        rows: [
          ["How it works", "Ink pressed through one mesh screen per colour", "Print on film, then heat-pressed with adhesive", "Ink sprayed straight onto the T-shirt"],
          ["Best quantity", "100 and more of one design", "From a few pieces to a few hundred", "One piece to a few dozen"],
          ["Colours", "1–6 flat colours", "Unlimited, with gradients", "Unlimited, with gradients"],
          ["Fabric", "Cotton and cotton-poly", "Almost all, dark and light", "Cotton"],
          ["Feel", "Thin and soft in light colours", "A thin, flexible film", "Almost nothing on white fabric"],
          ["Wash life", "Longest", "Good when washed inside out", "Fair, fades slowly"],
          ["Weak point", "Set-up for every colour", "Large solid areas don't breathe", "Slow, and weaker on dark fabric"],
        ],
      },
      { type: "h2", text: "Decide in one minute" },
      { type: "figure", name: "print-choice" },
      { type: "h2", text: "When screen printing wins" },
      {
        type: "p",
        text: "Every colour needs its own screen, and that set-up is paid once. Over 20 T-shirts it is expensive, over 300 it hardly matters. The ink is pressed into the cotton and cured with heat, so the print outlives most T-shirts. For a brand logo in two colours on 300 pieces, nothing beats it.",
      },
      { type: "h2", text: "When DTF wins" },
      {
        type: "p",
        text: "DTF (direct to film) has no screens, so ten different designs cost no more to set up than one. It prints fine detail and bright colours on black, on polyester and on blends. The limit is comfort: a large solid square of film feels warm on the chest. Break big areas into shapes or lines, and the T-shirt stays pleasant to wear.",
      },
      { type: "h2", text: "When DTG wins" },
      {
        type: "p",
        text: "DTG (direct to garment) works like an inkjet printer. It gives the softest photo print on white cotton and needs no preparation, so it is ideal for a prototype or a one-off gift. For bulk it is slow, and dark T-shirts need a treatment and a white layer first, which takes away the soft touch.",
      },
      { type: "h2", text: "Files that print well" },
      {
        type: "ul",
        items: [
          "**Screen printing:** vector file (AI, EPS, SVG, PDF) with each colour named by Pantone number.",
          "**DTF and DTG:** PNG with a transparent background, 300 DPI at the final size. A 30 cm print needs about 3,500 pixels.",
          "**All methods:** lines at least 0.5 mm thick, text converted to outlines, and the size and position in centimetres.",
        ],
      },
      { type: "h2", text: "Printing isn't the only option" },
      {
        type: "p",
        text: "For polos, embroidery looks more formal. For all-over sports designs on polyester, sublimation is better than all three. For a raised streetwear effect, ask for puff print. All eight methods we offer are compared in the [printing guide](/printing).",
      },
    ],
    faq: [
      {
        q: "Is DTF better than screen printing?",
        a: "For full-colour artwork, small runs and synthetic fabric, yes. For 100 or more pieces with a few flat colours, screen printing is cheaper per piece, breathes better and lasts longer.",
      },
      {
        q: "Does a DTF print crack or peel?",
        a: "A well-pressed DTF print stays flexible for many washes. It cracks early if it was pressed too briefly or if the T-shirt is washed hot, tumble-dried or ironed on the print.",
      },
      {
        q: "Which print is best on black T-shirts?",
        a: "Screen print with a white base layer for flat designs, and DTF for full-colour artwork. DTG on black is possible but weaker and slower.",
      },
      {
        q: "How should customers wash printed T-shirts?",
        a: "Inside out, in cool water up to 30 °C, without bleach. Dry in the shade and never iron directly on the print. This one line on the care label prevents most complaints.",
      },
    ],
    related: ["/printing", "/garments/t-shirts", "/blog/custom-t-shirt-cost-factors", "/garments/sports-jerseys"],
  },

  /* ------------------------------------------------------------------ */
  {
    slug: "baby-clothes-fabric-guide",
    label: "Baby clothes fabric guide",
    title: "Best Fabrics for Baby Clothes: A Guide for New Labels",
    seoTitle: "Best Fabrics for Baby Clothes: A Guide | Remind Me",
    description:
      "Interlock, rib, jersey or organic cotton? How to choose fabric, weight, snaps and prints for baby clothes, by season and by garment, and what to avoid.",
    category: "Fabric & fit",
    published: DATE,
    updated: DATE,
    cover: { shape: "romper" },
    answer:
      "Cotton interlock is the best all-round fabric for baby clothes: smooth on both sides, stretchy and stable. Use 160–180 GSM for summer and 200–220 GSM for cooler months. Rib is best for bodysuits because it slips over the head easily. Avoid stiff prints, scratchy labels, loose trims and any kind of cord.",
    body: [
      { type: "h2", text: "What baby skin needs" },
      {
        type: "p",
        text: "A baby's skin is thinner than an adult's, and babies can't tell you that something itches. So the inside of the garment matters more than the outside. Turn every sample inside out first, and run a finger along the seams, the snaps and the back of the print.",
      },
      { type: "h2", text: "Four fabrics that work" },
      {
        type: "table",
        caption: "Knitted fabrics for baby clothes",
        headers: ["Fabric", "Strength", "Limit", "Use it for"],
        rows: [
          ["Interlock", "Smooth on both sides, keeps its shape", "A little warmer than jersey", "Rompers, sleepsuits, sets"],
          ["1×1 rib", "Stretches most and returns", "Wide ribs distort prints", "Bodysuits, leggings, caps"],
          ["Single jersey", "Light and airy", "Edges curl, one smooth side", "Summer T-shirts, bibs"],
          ["French terry", "Warm but not heavy", "Loops can catch tiny fingernails", "Joggers and jackets for older babies"],
        ],
      },
      { type: "h2", text: "Weight by season" },
      {
        type: "table",
        caption: "Fabric weight for baby clothes by season",
        headers: ["Season", "Weight", "Typical set"],
        rows: [
          ["Hot summer", "140–160 GSM", "Sleeveless bodysuit and shorts"],
          ["Warm and humid", "160–180 GSM", "Short-sleeve romper"],
          ["Mild", "180–200 GSM", "Long-sleeve romper with cap"],
          ["Cool", "200–220 GSM", "Two thin layers instead of one thick one"],
        ],
      },
      {
        type: "p",
        text: "Two thin layers are better than one thick one, because parents can take one off. This also gives you two products to sell.",
      },
      { type: "h2", text: "Is organic cotton worth it?" },
      {
        type: "p",
        text: "On the skin, good combed cotton and good organic cotton feel the same. The difference is in the field: organic cotton is grown without synthetic pesticides. Many parents look for it in newborn gifts, so it can be worth the higher price there. If you print the word \"organic\" on a label, have the certificate for it.",
      },
      { type: "h2", text: "What to avoid" },
      {
        type: "ul",
        items: [
          "Drawcords, long ribbons and ties, especially near the neck.",
          "Glued stones, sequins, pompoms and anything a baby could pull off and swallow.",
          "Thick rubber prints and glitter on the chest.",
          "Woven neck labels. Print the label instead.",
          "Metal snaps that contain nickel, which is a common cause of skin rashes.",
          "Strong dark colours for newborns, because the first washes can release dye.",
        ],
      },
      { type: "h2", text: "Planning a small first collection" },
      {
        type: "p",
        text: "One fabric, two colours and one print can make a whole collection: romper, bodysuit, cap and bib. The fabric is knitted and dyed together, which helps you reach the minimum, and the pieces match when parents mix them. See quantities and sizes on our [babywear page](/garments/babywear).",
      },
    ],
    faq: [
      {
        q: "Which cotton is softest for newborns?",
        a: "Combed cotton interlock, washed before sewing. It is smooth inside and outside and gets softer with every wash. Organic combed cotton interlock feels the same and is popular for gifts.",
      },
      {
        q: "Is polyester bad for baby clothes?",
        a: "It isn't dangerous, but it doesn't absorb sweat, so babies get clammy. Keep it out of anything that touches the skin all day. A small share of elastane in rib is fine and helps with dressing.",
      },
      {
        q: "Should new baby clothes be washed before the first wear?",
        a: "Yes, once, with a mild detergent and no softener. Put that sentence on the swing tag: parents like to be told.",
      },
      {
        q: "Which sizes should a first baby collection have?",
        a: "0–3, 3–6, 6–12 and 12–18 months are enough to begin. Newborn size is outgrown within weeks, so order it in small numbers and mainly for gift sets.",
      },
    ],
    related: ["/garments/babywear", "/garments/kidswear", "/fabrics", "/export/usa"],
  },
];
