import { ArrowUpRight, Check } from "lucide-react";
import Overline from "@/components/ui/Overline";
import GarmentFlat from "@/components/diagrams/GarmentFlat";
import HoverLink from "@/components/ui/HoverLink";
import { branding } from "@/data/content";
import { site } from "@/config/site";

/** Branding & design help, delivered by our studio Designing Portal. */
export default function BrandingSupport() {
  const { name, url } = site.designPartner;
  return (
    <section data-nav-theme="light" aria-labelledby="branding-title" className="bg-canvas py-24 text-fg sm:py-32">
      <div className="container-x grid items-center gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <Overline>{branding.overline}</Overline>
          <h2 id="branding-title" data-reveal="lines" className="heading-lg mt-6">
            {branding.heading}
          </h2>
          <p data-reveal="fade" className="mt-8 max-w-lg text-base leading-relaxed text-fg-muted sm:text-[17px]">
            {branding.copy}
          </p>
          <ul data-reveal="stagger" className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
            {branding.services.map((s) => (
              <li key={s} className="flex items-center gap-3 text-[15px]">
                <Check size={16} className="shrink-0 text-accent" aria-hidden="true" />
                {s}
              </li>
            ))}
          </ul>
          <div data-reveal="fade" className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4">
            <a href={url} target="_blank" rel="noopener" className="btn btn-primary">
              {branding.cta}
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">(opens {name} in a new tab)</span>
            </a>
            <HoverLink href="/private-label" className="text-link text-[15px]">
              {branding.privateLabel}
            </HoverLink>
          </div>
        </div>

        {/* Illustration: a tee with label, tag and print placement */}
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="relative grid aspect-square place-items-center rounded-sm border border-line bg-card p-10">
            <div data-reveal="draw" className="relative h-full w-full text-fg">
              <GarmentFlat shape="oversized" title="oversized T-shirt with brand placements" className="h-full w-full" />
              {/* Brand placements, in the same 1000 × 1000 space as /flats/oversized.svg */}
              <svg viewBox="0 0 1000 1000" className="pointer-events-none absolute inset-0 h-full w-full text-accent" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {/* Neck label */}
                <rect data-stroke x="464" y="196" width="72" height="46" rx="8" strokeWidth={7} />
                {/* Chest print */}
                <rect data-stroke x="378" y="338" width="244" height="192" rx="10" strokeWidth={7} />
                <path data-stroke d="M420 418 H580 M446 456 H554" strokeWidth={7} />
                {/* Swing tag on the side seam */}
                <path data-stroke d="M772 636 Q786 690 834 698" strokeWidth={5} />
                <path data-stroke d="M812 676 L918 632 L950 710 L844 754 Z" strokeWidth={7} />
                <circle data-stroke cx="842" cy="700" r="10" strokeWidth={5} />
              </svg>
            </div>
            <span className="absolute bottom-4 left-4 right-4 flex justify-between text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
              <span>Label · Tag · Print</span>
              <span>by {name}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
