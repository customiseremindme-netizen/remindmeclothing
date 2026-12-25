import Link from "next/link";
import { ArrowRight } from "lucide-react";
import SiteShell from "@/components/layout/SiteShell";
import { guidePages } from "@/data/guides";
import { site } from "@/config/site";

export const metadata = {
  title: `Page not found | ${site.legalName}`,
  robots: { index: false, follow: true },
};

const LINKS = [
  { href: "/", label: "Home", blurb: "Who we are and what we make." },
  ...guidePages.map((g) => ({ href: g.href, label: g.label, blurb: g.blurb })),
  { href: "/process", label: "Production & Quality", blurb: "From sampling to bulk, inspection and dispatch." },
  { href: "/faq", label: "Questions & Answers", blurb: "Short answers on ordering, samples, payment and export." },
  { href: "/blog", label: "Blog", blurb: "Practical guides for people who order garments." },
  { href: "/contact", label: "Contact", blurb: "Send an enquiry or reach us on WhatsApp." },
];

/** Branded 404: Next.js still answers with status 404, so search engines drop the URL. */
export default function NotFound() {
  return (
    <SiteShell>
      <section data-nav-theme="light" aria-labelledby="nf-title" className="bg-canvas pb-24 pt-36 text-fg sm:pb-32 sm:pt-44">
        <div className="container-x">
          <p className="eyebrow text-fg-muted">Error 404</p>
          <h1 id="nf-title" className="heading-lg mt-6 max-w-3xl">
            This page couldn&apos;t be found.
          </h1>
          <p className="mt-6 max-w-lg text-base leading-relaxed text-fg-muted">
            The link may be old or mistyped. These pages are a good place to start:
          </p>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {LINKS.map((l) => (
              <li key={l.href}>
                <Link
                  href={l.href}
                  className="group flex h-full flex-col rounded-sm border border-line bg-card p-6 transition-colors hover:border-accent"
                >
                  <span className="flex items-center justify-between gap-4 text-lg font-medium tracking-tight">
                    {l.label}
                    <ArrowRight size={16} aria-hidden="true" className="text-accent transition-transform group-hover:translate-x-1" />
                  </span>
                  <span className="mt-2 text-[15px] leading-relaxed text-fg-muted">{l.blurb}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </SiteShell>
  );
}
