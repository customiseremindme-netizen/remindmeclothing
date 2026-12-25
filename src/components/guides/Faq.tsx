import Overline from "@/components/ui/Overline";
import HoverLink from "@/components/ui/HoverLink";
import { FaqList, FaqSchema } from "@/components/content/FaqList";
import { faq } from "@/data/guides";

/** Visible FAQ + matching FAQPage data, so search engines and AI assistants can quote the answers. */
export default function Faq() {
  return (
    <section data-nav-theme="light" aria-labelledby="faq-title" className="bg-canvas-2 py-20 text-fg sm:py-28">
      <div className="container-x max-w-5xl">
        <Overline>{faq.overline}</Overline>
        <h2 id="faq-title" data-reveal="lines" className="heading-lg mt-6">
          {faq.heading}
        </h2>
        <div className="mt-10">
          <FaqList items={faq.items} />
        </div>
        <p className="mt-8 text-[15px] text-fg-muted">
          More on samples, fabrics, printing, payment and export:{" "}
          <HoverLink href="/faq" className="text-link">
            see all questions
          </HoverLink>
          .
        </p>
      </div>
      <FaqSchema items={faq.items} />
    </section>
  );
}
