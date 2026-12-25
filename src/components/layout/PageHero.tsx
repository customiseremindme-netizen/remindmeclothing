import { Fragment } from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import JsonLd from "@/components/JsonLd";
import { site } from "@/config/site";
import { keepTogether } from "@/lib/inline";

type Props = {
  overline: string;
  heading: string;
  intro: string;
  crumb: string;
  path: string;
  /** Pages between Home and this one, for the breadcrumb. */
  trail?: { label: string; href: string }[];
  /** "text": a smaller heading, for pages with long titles (products, markets, articles). */
  size?: "display" | "text";
  /** Picture or drawing beside the text (below it on phones). */
  aside?: React.ReactNode;
  children?: React.ReactNode;
};

/**
 * Navy page header for every page except Home, with an oversized outline word drifting on scroll.
 * Its entrance is plain CSS (.rise, .rise-mask in globals.css), so the heading and intro
 * appear with the first paint instead of waiting for the scripts.
 */
export default function PageHero({ overline, heading, intro, crumb, path, trail = [], size = "display", aside, children }: Props) {
  const crumbs = [{ label: "Home", href: "/" }, ...trail];
  const display = size === "display";
  return (
    <section
      id="top"
      data-drift-frame
      data-nav-theme="dark"
      aria-labelledby="page-title"
      className={`scheme-dark relative isolate overflow-hidden bg-canvas supports-[overflow:clip]:overflow-clip pb-16 pt-32 text-fg sm:pb-24 sm:pt-40 lg:pb-28 ${display ? "lg:pt-48" : "lg:pt-44"}`}
    >
      <span
        aria-hidden="true"
        data-drift
        className="pointer-events-none absolute -bottom-[0.18em] left-0 -z-10 select-none whitespace-nowrap text-[22vw] font-semibold leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgb(255_255_255/0.09)]"
      >
        {crumb} · {crumb}
      </span>
      <div className={`container-x relative ${aside ? "grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-10" : ""}`}>
        <div className={aside ? "lg:col-span-7" : ""}>
          <nav aria-label="Breadcrumb" className="rise mb-8 flex flex-wrap items-center gap-x-2 gap-y-1 text-[13px] text-fg-muted">
            {crumbs.map((c) => (
              <Fragment key={c.href}>
                <Link href={c.href} className="link-underline hover:text-fg">
                  {c.label}
                </Link>
                <ChevronRight size={14} aria-hidden="true" />
              </Fragment>
            ))}
            <span aria-current="page" className="text-fg">
              {crumb}
            </span>
          </nav>
          <p className="rise eyebrow flex items-center gap-3 text-fg-muted">
            <span className="h-px w-8 bg-accent" aria-hidden="true" />
            {overline}
          </p>
          <h1
            id="page-title"
            className={
              display
                ? "heading-xl mt-6 max-w-[16ch] lg:text-[clamp(2.6rem,6.2vw,6.5rem)]"
                : "heading-lg mt-6 max-w-[22ch] lg:text-[clamp(2.4rem,4.2vw,4.25rem)]"
            }
          >
            <span className="rise-mask">
              <span>{keepTogether(heading)}</span>
            </span>
          </h1>
          <p className="rise mt-7 max-w-2xl text-lg leading-relaxed text-fg/80 sm:mt-8">{keepTogether(intro)}</p>
          {children}
        </div>
        {aside && <div className="rise lg:col-span-5">{aside}</div>}
      </div>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BreadcrumbList",
          itemListElement: [...crumbs, { label: crumb, href: path }].map((c, i) => ({
            "@type": "ListItem",
            position: i + 1,
            name: c.label,
            item: c.href === "/" ? site.url : `${site.url}${c.href}`,
          })),
        }}
      />
    </section>
  );
}
