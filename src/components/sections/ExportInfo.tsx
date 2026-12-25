import Link from "next/link";
import { ArrowRight, Globe2 } from "lucide-react";
import Overline from "@/components/ui/Overline";
import { exportInfo } from "@/data/content";

/** Shipping to buyers outside India. Documents and countries appear only once filled in content.ts. */
export default function ExportInfo() {
  return (
    <section id="export" data-nav-theme="light" aria-labelledby="export-title" className="bg-canvas py-24 text-fg sm:py-32">
      <div className="container-x grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <Overline>{exportInfo.overline}</Overline>
          <h2 id="export-title" data-reveal="lines" className="heading-lg mt-6">
            {exportInfo.heading}
          </h2>
        </div>
        <div className="lg:col-span-7">
          <div data-reveal="stagger" className="max-w-2xl space-y-5 text-base leading-relaxed text-fg-muted sm:text-[17px]">
            {exportInfo.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>
          {exportInfo.documents.length > 0 && (
            <div className="mt-10">
              <h3 className="eyebrow text-fg-muted">Documents we provide</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {exportInfo.documents.map((d) => (
                  <li key={d} className="rounded-full border border-line px-3.5 py-1.5 text-sm">{d}</li>
                ))}
              </ul>
            </div>
          )}
          {exportInfo.countries.length > 0 && (
            <div className="mt-8">
              <h3 className="eyebrow text-fg-muted">Shipped to</h3>
              <ul className="mt-4 flex flex-wrap gap-2">
                {exportInfo.countries.map((c) => (
                  <li key={c} className="flex items-center gap-2 rounded-full bg-card px-3.5 py-1.5 text-sm">
                    <Globe2 size={14} className="text-accent" aria-hidden="true" />
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          )}
          <div data-reveal="fade" className="mt-8 flex flex-wrap gap-x-10 gap-y-1">
            {[exportInfo.cta, exportInfo.more].map((link) => (
              <Link key={link.href} href={link.href} className="group inline-flex min-h-12 items-center gap-3 text-sm font-semibold tracking-wide">
                <span className="link-underline pb-0.5">{link.label}</span>
                <ArrowRight size={16} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
