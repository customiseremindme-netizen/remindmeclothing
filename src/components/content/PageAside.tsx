import { ArrowRight } from "lucide-react";
import Link from "next/link";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { headingId } from "@/components/content/Prose";
import type { Block } from "@/data/types";
import { whatsappHref } from "@/config/site";
import { quoteHref } from "@/lib/quote-link";

/** The enquiry form, with a garment already chosen where the page is about one. */
export const enquiryHref = (garment: string) => (garment ? quoteHref(garment) : "/contact#enquiry");

/** "Get a quote" and WhatsApp, side by side. */
export function QuoteButtons({ quote, label = "Get a quote", full = false }: { quote: string; label?: string; full?: boolean }) {
  const wa = whatsappHref();
  const external = wa.startsWith("http");
  return (
    <div className={`flex flex-wrap gap-3 ${full ? "[&>a]:flex-1" : ""}`}>
      <Link href={enquiryHref(quote)} prefetch={false} className="btn btn-primary">
        {label}
        <ArrowRight size={16} aria-hidden="true" />
      </Link>
      <a href={wa} target={external ? "_blank" : undefined} rel={external ? "noopener noreferrer" : undefined} className="btn btn-outline">
        <WhatsAppIcon size={16} />
        WhatsApp
      </a>
    </div>
  );
}

/**
 * Beside the text on wide screens, and staying in view while it scrolls: the page's sections and a way to
 * get a quote. Below the text on phones, where only the quote part shows.
 */
export default function PageAside({ body, quote, quoteTitle }: { body: Block[]; quote: string; quoteTitle: string }) {
  const headings = body.filter((b) => b.type === "h2");
  return (
    <aside aria-label="On this page" className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start xl:col-start-9">
      <nav aria-label="On this page" className="hidden lg:block">
        <p className="eyebrow text-fg-muted">On this page</p>
        <ul className="mt-4 border-l border-line">
          {headings.map((h) => (
            <li key={h.text}>
              <a
                href={`#${headingId(h)}`}
                lang={h.lang}
                className="-ml-px block border-l border-transparent py-1.5 pl-4 text-[15px] leading-snug text-fg-muted transition-colors hover:border-accent hover:text-fg"
              >
                {h.text}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="scheme-dark rounded-sm bg-canvas p-6 text-fg sm:p-7 lg:mt-9">
        <p className="text-xl font-medium leading-snug tracking-tight">{quoteTitle}</p>
        <p className="mt-2.5 text-[15px] leading-relaxed text-fg-muted">
          Send the design, the quantity and the date you need. You get a written quote within <span className="whitespace-nowrap">1–2 days</span>.
        </p>
        <div className="mt-5">
          <QuoteButtons quote={quote} full />
        </div>
      </div>
    </aside>
  );
}
