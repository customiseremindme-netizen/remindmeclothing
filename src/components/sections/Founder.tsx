import { ArrowUpRight } from "lucide-react";
import Overline from "@/components/ui/Overline";
import MediaFrame from "@/components/ui/MediaFrame";
import { founder } from "@/data/content";
import { site } from "@/config/site";

/** Founder story with portrait, plus the garment range and knit fabrics. Name and quote live in src/config/site.ts. */
export default function Founder() {
  if (!site.founder.name) return null;
  return (
    <section id="founder" data-nav-theme="light" aria-labelledby="founder-title" className="bg-card py-24 text-fg sm:py-32">
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-5">
          <MediaFrame
            image={founder.image}
            parallax={3}
            sizes="(min-width: 1440px) 520px, (min-width: 1024px) 38vw, 92vw"
            className="aspect-[4/5] rounded-sm"
          />
          <p data-reveal="fade" className="mt-4 flex items-center gap-3 text-xs tracking-wide text-fg-muted">
            <span className="h-px w-6 bg-line" aria-hidden="true" />
            {site.founder.name}, {site.founder.role}
          </p>
        </div>

        <div className="flex flex-col lg:col-span-7 lg:pt-10">
          <Overline>{founder.overline}</Overline>
          <h2 id="founder-title" data-reveal="lines" className="heading-lg mt-6">
            {founder.heading}
          </h2>
          <div data-reveal="stagger" className="mt-10 max-w-2xl space-y-5 text-base leading-relaxed text-fg-muted sm:text-[17px]">
            {founder.paragraphs.map((p) => (
              <p key={p.slice(0, 24)}>{p}</p>
            ))}
          </div>

          {site.founder.note && (
            <figure data-reveal="fade" className="mt-10 max-w-2xl border-l-2 border-accent pl-6">
              <blockquote className="font-serif text-2xl italic leading-snug">“{site.founder.note}”</blockquote>
              <figcaption className="mt-4 text-sm">
                <span className="font-semibold">{site.founder.name}</span>
                <span className="text-fg-muted">
                  {" "}· {site.founder.role}, {site.legalName} ·{" "}
                  <a href={site.designPartner.url} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex items-center gap-1">
                    {site.designPartner.name} <ArrowUpRight size={13} aria-hidden="true" />
                  </a>
                </span>
              </figcaption>
            </figure>
          )}

          <ul data-reveal="stagger" className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
            {founder.promises.map((item, i) => (
              <li key={item.title} className="bg-card p-5">
                <span className="font-serif text-lg italic text-accent" aria-hidden="true">{String(i + 1).padStart(2, "0")}</span>
                <h3 className="mt-2 text-[15px] font-semibold">{item.title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-fg-muted">{item.copy}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="container-x">
        <div className="mt-14 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 lg:mt-16 lg:gap-16">
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-fg-muted uppercase">{founder.makesTitle}</h3>
            <ul data-reveal="stagger" className="mt-4 flex flex-wrap gap-2">
              {founder.makes.map((g) => (
                <li key={g} className="rounded-full border border-line px-3.5 py-1.5 text-sm">{g}</li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xs font-semibold tracking-[0.18em] text-fg-muted uppercase">{founder.fabricsTitle}</h3>
            <ul data-reveal="stagger" className="mt-4 flex flex-wrap gap-2">
              {founder.fabrics.map((f) => (
                <li key={f} className="rounded-full bg-canvas px-3.5 py-1.5 text-sm">{f}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
