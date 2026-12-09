import { Plus } from "lucide-react";
import Overline from "@/components/ui/Overline";
import JsonLd from "@/components/JsonLd";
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
        <div data-reveal="stagger" className="mt-10 border-t border-line">
          {faq.items.map((item) => (
            <details key={item.q} className="group border-b border-line">
              <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium tracking-tight [&::-webkit-details-marker]:hidden">
                <h3 className="text-lg font-medium">{item.q}</h3>
                <Plus size={18} aria-hidden="true" className="shrink-0 transition-transform duration-500 group-open:rotate-45" />
              </summary>
              <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-fg-muted">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faq.items.map((item) => ({
            "@type": "Question",
            name: item.q,
            acceptedAnswer: { "@type": "Answer", text: item.a },
          })),
        }}
      />
    </section>
  );
}
