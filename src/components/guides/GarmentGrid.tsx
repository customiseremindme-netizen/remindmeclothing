import Link from "next/link";
import { ArrowRight } from "lucide-react";
import GarmentFlat from "@/components/diagrams/GarmentFlat";
import HoverLink from "@/components/ui/HoverLink";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { garments } from "@/data/guides";
import { whatsappHref } from "@/config/site";
import { keepTogether } from "@/lib/inline";
import { quoteHref } from "@/lib/quote-link";

/**
 * One card per garment. Phones get a compact card (drawing beside the name) so ten styles stay
 * quick to scroll; larger screens show the drawing on top. A card opens the garment's own page, its
 * button the enquiry form with that garment chosen. A last tile covers everything that isn't listed.
 */
export default function GarmentGrid() {
  const { items, quoteLabel, detailsLabel, other } = garments;
  const wa = whatsappHref();
  const waExternal = wa.startsWith("http");

  return (
    <ul className="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
      {items.map((g) => (
        <li
          key={g.name}
          className="group relative flex flex-col rounded-sm border border-line bg-card p-4 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent sm:p-7"
        >
          <div className="flex gap-4 sm:block">
            <div
              data-reveal="draw"
              className="grid aspect-square w-28 shrink-0 place-items-center self-start rounded-sm bg-canvas-2 sm:aspect-[5/4] sm:w-auto"
            >
              <GarmentFlat
                shape={g.shape}
                title={g.name}
                className="h-[86%] w-auto text-fg transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
              />
            </div>
            <div className="min-w-0 self-center sm:mt-6">
              <p className="text-[11px] font-semibold uppercase leading-snug tracking-[0.12em] text-accent sm:tracking-[0.16em]">{g.category}</p>
              <h3 className="mt-1 text-lg font-medium leading-snug tracking-tight sm:mt-2 sm:text-xl">
                {/* The link covers the whole card, except the quote button */}
                <HoverLink href={g.page} className="after:absolute after:inset-0">
                  {g.name}
                </HoverLink>
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-fg-muted sm:mt-2 sm:text-[15px]">{keepTogether(g.note)}</p>
            </div>
          </div>
          <dl className="mb-5 mt-4 space-y-2.5 border-t border-line pt-4 text-sm sm:mt-5 sm:space-y-3 sm:pt-5">
            <div className="flex gap-3">
              <dt className="w-16 shrink-0 text-fg-muted sm:w-20">Fabrics</dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.fabrics.map((f) => (
                  <span key={f} className="rounded-full border border-line px-2.5 py-0.5">
                    {f}
                  </span>
                ))}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-16 shrink-0 text-fg-muted sm:w-20">Weight</dt>
              <dd className="font-medium tabular-nums">{g.gsm} GSM</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-16 shrink-0 text-fg-muted sm:w-20">Finishes</dt>
              <dd>{g.finishes.join(" · ")}</dd>
            </div>
          </dl>
          <div className="mt-auto flex items-center justify-between gap-4">
            <span aria-hidden="true" className="inline-flex items-center gap-2 text-sm font-semibold text-accent">
              {detailsLabel}
              <ArrowRight size={15} className="transition-transform duration-500 group-hover:translate-x-1" />
            </span>
            <Link href={quoteHref(g.name)} prefetch={false} className="btn btn-outline btn-sm relative z-10">
              {quoteLabel}
              <span className="sr-only">: {g.name}</span>
            </Link>
          </div>
        </li>
      ))}

      <li className="scheme-dark flex flex-col justify-between gap-8 rounded-sm bg-canvas p-6 text-fg sm:col-span-2 sm:p-9">
        <div>
          <p className="eyebrow text-accent">{other.overline}</p>
          <h3 className="heading-md mt-4 max-w-[16ch] lg:text-[clamp(1.8rem,3vw,2.8rem)]">{other.heading}</h3>
          <p className="mt-4 max-w-md text-[15px] leading-relaxed text-fg-muted sm:text-base">{other.copy}</p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/contact#enquiry" prefetch={false} className="btn btn-primary">
            {other.cta}
            <ArrowRight size={16} aria-hidden="true" />
          </Link>
          <a
            href={wa}
            target={waExternal ? "_blank" : undefined}
            rel={waExternal ? "noopener noreferrer" : undefined}
            className="btn btn-outline"
          >
            <WhatsAppIcon size={16} />
            {other.whatsapp}
          </a>
        </div>
      </li>
    </ul>
  );
}
