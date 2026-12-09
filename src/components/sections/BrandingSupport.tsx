import { ArrowUpRight, Check } from "lucide-react";
import Overline from "@/components/ui/Overline";
import GarmentFlat from "@/components/diagrams/GarmentFlat";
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
          <a
            data-reveal="fade"
            href={url}
            target="_blank"
            rel="noopener"
            className="btn btn-primary mt-10"
          >
            {branding.cta}
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">(opens {name} in a new tab)</span>
          </a>
        </div>

        {/* Illustration: a tee with label, tag and print placement */}
        <div className="lg:col-span-5 lg:col-start-8">
          <div className="relative grid aspect-square place-items-center rounded-sm border border-line bg-card p-10">
            <div data-reveal="draw" className="relative h-full w-full text-fg">
              <GarmentFlat shape="oversized" title="oversized T-shirt with brand placements" className="h-full w-full" />
              <svg viewBox="0 0 200 200" className="pointer-events-none absolute inset-0 h-full w-full text-accent" fill="none" stroke="currentColor" strokeLinecap="round" aria-hidden="true">
                <rect data-stroke x="70" y="62" width="60" height="44" rx="2" strokeWidth={1.2} />
                <path data-stroke d="M80 84 H120 M86 92 H114" strokeWidth={1.2} />
                <rect data-stroke x="94" y="27" width="12" height="7" rx="1" strokeWidth={1.2} />
                <path data-stroke d="M150 140 L176 128 L184 146 L158 158 Z" strokeWidth={1.2} />
                <path data-stroke d="M150 140 Q140 150 152 160" strokeWidth={1} />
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
