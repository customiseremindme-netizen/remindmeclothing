import { Plus } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import type { QA } from "@/data/types";
import { Inline, keepTogether, plainText } from "@/lib/inline";

/** Questions that open and close. */
export function FaqList({ items, level = "h3" }: { items: QA[]; level?: "h3" | "h4" }) {
  const Question = level;
  return (
    <div data-reveal="stagger" className="border-t border-line">
      {items.map((item) => (
        <details key={item.q} className="group border-b border-line">
          <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium tracking-tight [&::-webkit-details-marker]:hidden">
            <Question className="text-lg font-medium">{keepTogether(item.q)}</Question>
            <Plus size={18} aria-hidden="true" className="shrink-0 transition-transform duration-500 group-open:rotate-45" />
          </summary>
          <p className="max-w-3xl pb-6 text-[15px] leading-relaxed text-fg-muted">
            <Inline text={item.a} />
          </p>
        </details>
      ))}
    </div>
  );
}

/** The same questions as search data. Each question is marked up on one page only. */
export function FaqSchema({ items }: { items: QA[] }) {
  if (!items.length) return null;
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: items.map((item) => ({
          "@type": "Question",
          name: item.q,
          acceptedAnswer: { "@type": "Answer", text: plainText(item.a) },
        })),
      }}
    />
  );
}
