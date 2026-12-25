import { site, isPlaceholder, addressLine } from "@/config/site";
import { faq, fabrics, garments, guidePages, moq, printing } from "@/data/guides";
import { careers } from "@/data/careers";
import { posts } from "@/data/blog";
import { faqPage } from "@/data/faq-page";
import { marketTopics, productTopics } from "@/data/topics";
import { plainText } from "@/lib/inline";

/**
 * /llms.txt — a plain-language summary of the business for AI assistants
 * (ChatGPT, Claude, Perplexity …). Built from the same data as the pages,
 * with absolute links, so it never drifts from the site.
 */
export const dynamic = "force-static";

export function GET() {
  const u = (path: string) => `${site.url}${path}`;
  const { phone, email, hours } = site.contact;
  const roles = careers.roles.filter((r) => r.open);

  const text = [
    `# ${site.legalName}`,
    "",
    `> ${site.name} (${site.legalName}) is a knitted garment manufacturer in ${site.location.city}, ${site.location.area}, ${site.location.region}, India. It makes custom and private-label knitwear in bulk for clothing brands, streetwear labels, baby and kidswear labels, schools, sports teams, corporates and hospitality businesses, from first sample to bulk production, quality inspection, packing and dispatch, for buyers in India and overseas.`,
    "",
    `- Website: ${site.url}`,
    `- Address: ${site.legalName}, ${addressLine()}`,
    `- Google Maps: ${site.location.mapsUrl}`,
    `- In business since: ${new Date(`${site.foundingDate}-01T00:00:00Z`).toLocaleDateString("en-IN", { month: "long", year: "numeric", timeZone: "UTC" })}`,
    ...(isPlaceholder(email) ? [] : [`- Email: ${email}`]),
    ...(isPlaceholder(phone) ? [] : [`- Phone / WhatsApp: ${phone}`]),
    ...(site.social.instagram ? [`- Instagram: ${site.social.instagram}`] : []),
    `- Hours: ${hours} (India Standard Time)`,
    "",
    "## Garments we manufacture",
    ...garments.items.map((g) => `- ${g.name}: ${g.note} Fabrics: ${g.fabrics.join(", ")}. Typical weight ${g.gsm} GSM.`),
    "",
    "## Fabrics (typical weight)",
    ...fabrics.items.map((f) => `- ${f.name}: ${f.gsm[0]}–${f.gsm[1]} GSM`),
    "",
    "## Printing & embellishment",
    `${printing.methods.map((m) => m.name).join(", ")}.`,
    "",
    "## Minimum order quantities (indicative)",
    ...moq.table.rows.map(
      ([garment, perStyle, perColour, sizes]) =>
        `- ${garment}: ${perStyle} per style; per colour: ${perColour}; sizes per colour: ${sizes}`,
    ),
    moq.disclaimer,
    "",
    "## From enquiry to dispatch",
    ...moq.timeline.steps.map((s) => `- ${s.title} (${s.time}): ${s.detail}`),
    "",
    "## Frequently asked questions",
    ...faq.items.flatMap((f) => [`### ${f.q}`, f.a, ""]),
    `More answers on ${faqPage.groups.map((g) => g.title.toLowerCase()).join(", ")}: ${u("/faq")}`,
    "",
    "## Branding & design",
    `Logos, labels, tags, packaging, print-ready artwork and tech packs through our design studio, ${site.designPartner.name} (${site.designPartner.url}).`,
    "",
    ...(roles.length
      ? ["## Careers", ...roles.map((r) => `- ${r.title}: ${r.location}. Apply online: ${u("/careers")}`), ""]
      : []),
    "## Products (one page each: fabrics, weights, sizes, printing, questions)",
    ...productTopics.map((t) => `- [${t.label}](${u(t.path)}): ${t.blurb}`),
    "",
    "## Buyers by place (directions, tax, import duty, label rules)",
    ...marketTopics.map((t) => `- [${t.label}](${u(t.path)}): ${plainText(t.intro)}`),
    "",
    "## Articles (short answers)",
    ...posts.map((p) => `- [${p.title}](${u(`/blog/${p.slug}`)}): ${plainText(p.answer)}`),
    "",
    "## Other pages",
    `- [Home](${u("/")}): overview of ${site.legalName}`,
    ...guidePages.map((g) => `- [${g.label}](${u(g.href)}): ${g.blurb}`),
    `- [Production & quality](${u("/process")}): how bulk production and inspection work`,
    `- [Questions & answers](${u("/faq")}): ordering, samples, fabric, printing, payment, delivery, export`,
    `- [Blog](${u("/blog")}): practical guides for people who order garments`,
    `- [Careers](${u("/careers")}): open roles and online applications`,
    `- [Contact](${u("/contact")}): enquiry form, phone, WhatsApp and email`,
    "",
  ].join("\n");

  return new Response(text, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
