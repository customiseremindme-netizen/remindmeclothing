import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { site } from "@/config/site";

type Props = { overline: string; heading: string; intro: string; crumb: string; path: string; children?: React.ReactNode };

/**
 * Navy page header for guide pages, with an oversized outline word drifting on scroll.
 * Its entrance is plain CSS (.rise, .rise-mask in globals.css), so the heading and intro
 * appear with the first paint instead of waiting for the scripts.
 */
export default function PageHero({ overline, heading, intro, crumb, path, children }: Props) {
  return (
    <section
      id="top"
      data-nav-theme="dark"
      aria-labelledby="page-title"
      className="scheme-dark grain relative isolate overflow-hidden bg-canvas pb-16 pt-32 text-fg sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-48"
    >
      <span
        aria-hidden="true"
        data-drift="-18"
        className="pointer-events-none absolute -bottom-[0.18em] left-0 -z-10 select-none whitespace-nowrap text-[22vw] font-semibold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.09)]"
      >
        {crumb} · {crumb}
      </span>
      <div className="container-x relative">
        <nav aria-label="Breadcrumb" className="rise mb-8 flex items-center gap-2 text-[13px] text-fg-muted">
          <Link href="/" className="link-underline hover:text-fg">
            Home
          </Link>
          <ChevronRight size={14} aria-hidden="true" />
          <span aria-current="page" className="text-fg">
            {crumb}
          </span>
        </nav>
        <p className="rise eyebrow flex items-center gap-3 text-fg-muted">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          {overline}
        </p>
        <h1 id="page-title" className="heading-xl mt-6 max-w-[16ch] lg:text-[clamp(2.6rem,6.2vw,6.5rem)]">
          <span className="rise-mask">
            <span>{heading}</span>
          </span>
        </h1>
        <p className="rise mt-8 max-w-2xl text-lg leading-relaxed text-fg/80">{intro}</p>
        {children}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: site.url },
            { "@type": "ListItem", position: 2, name: crumb, item: `${site.url}${path}` },
          ],
        }}
      />
    </section>
  );
}
