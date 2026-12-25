"use client";

import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { gsap, MQ } from "@/lib/gsap";
import { scrollToTarget } from "@/lib/lenis";
import { quoteHref } from "@/lib/quote-link";
import HoverLink from "@/components/ui/HoverLink";
import Overline from "@/components/ui/Overline";
import MediaFrame from "@/components/ui/MediaFrame";
import { products } from "@/data/content";

/**
 * Desktop: the section stays put and the cards travel sideways with the scroll. The holding is plain CSS
 * (position: sticky, see .travel in globals.css); this script only moves the row of cards.
 * Mobile / reduced motion: a native swipe carousel with snap points, so vertical scrolling is never hijacked.
 */
export default function Products() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MQ.desktop, () => {
        const section = root.current!;
        const track = section.querySelector<HTMLElement>("[data-track]")!;
        // Very old browsers, or scripts that arrived after the safety timer: the cards stay a swipe list.
        if (!CSS.supports("overflow", "clip") || !document.documentElement.classList.contains("motion-ok")) return;

        const distance = () => Math.max(0, track.scrollWidth - document.documentElement.clientWidth);
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: () => `+=${distance()}`,
            scrub: true,
            invalidateOnRefresh: true,
          },
        });
        // Whole pixels only, so the text on the cards stays sharp while it moves
        tl.to(track, { x: () => -distance(), snap: { x: 1 / window.devicePixelRatio } }, 0).fromTo("[data-progress]", { scaleX: 0 }, { scaleX: 1 }, 0);

        // Tabbing to a card that is off to the side: scroll the page to the point where it is on screen.
        const onFocus = (e: FocusEvent) => {
          const link = e.target as HTMLElement;
          const card = link.closest("li");
          if (!card || !link.matches(":focus-visible")) return;
          const left = card.getBoundingClientRect().left - track.getBoundingClientRect().left;
          const progress = gsap.utils.clamp(0, 1, (left - 56) / (distance() || 1));
          const { start, end } = tl.scrollTrigger!;
          scrollToTarget(start + progress * (end - start));
        };
        track.addEventListener("focusin", onFocus);

        return () => track.removeEventListener("focusin", onFocus);
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="products"
      data-nav-theme="light"
      aria-labelledby="products-title"
      className="travel relative overflow-hidden bg-canvas text-fg supports-[overflow:clip]:overflow-clip"
      style={{ "--cards": products.items.length } as React.CSSProperties}
    >
      <div data-pin className="flex flex-col justify-center py-24 sm:py-32 lg:h-screen lg:min-h-[680px] lg:py-0 lg:pt-20">
        <div className="container-x grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Overline>{products.overline}</Overline>
            <h2 id="products-title" data-reveal="lines" className="heading-lg mt-5 lg:text-[clamp(2.2rem,4vw,4rem)]">
              {products.heading}
            </h2>
          </div>
          <div data-reveal="fade" className="lg:col-span-4 lg:col-start-9">
            <p className="max-w-sm text-base leading-relaxed text-fg-muted">{products.intro}</p>
            <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.22em] text-fg-muted lg:hidden" aria-hidden="true">
              Swipe to explore →
            </p>
          </div>
        </div>

        <div
          role="region"
          aria-label="Product categories"
          tabIndex={0}
          data-travel-window
          className="no-scrollbar mt-10 snap-x snap-mandatory overflow-x-auto overscroll-x-contain lg:mt-12"
        >
          <ul data-track className="flex w-max gap-4 px-4 sm:gap-6 sm:px-8 lg:gap-8 lg:px-14">
            {products.items.map((item, i) => (
              <li
                key={item.title}
                className="w-[82vw] shrink-0 snap-start scroll-ml-4 sm:w-[46vw] sm:scroll-ml-8 lg:w-[min(30vw,440px)]"
              >
                <article className="group/card relative">
                  <MediaFrame
                    image={item.image}
                    reveal={false}
                    hover
                    sizes="(min-width: 1024px) 30vw, (min-width: 640px) 46vw, 82vw"
                    className="aspect-[4/5] rounded-sm lg:aspect-auto lg:h-[max(11rem,min(48vh,520px,100vh-30rem))]"
                  >
                    <span className="absolute left-4 top-4 rounded-full bg-snow/95 px-3 py-1 text-[11px] font-semibold tracking-[0.18em] text-coal">
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <Link
                      href={quoteHref(item.enquiry)}
                      prefetch={false}
                      className="absolute bottom-4 left-4 z-10 inline-flex items-center gap-2 rounded-full bg-snow/95 px-4 py-2.5 text-[13px] font-semibold text-coal transition-colors duration-500 hover:bg-brand-accent group-hover/card:bg-brand-accent"
                    >
                      {products.quoteLabel}
                      <span className="sr-only">: {item.title}</span>
                      <ArrowRight size={14} aria-hidden="true" className="transition-transform duration-500 group-hover/card:translate-x-1" />
                    </Link>
                  </MediaFrame>
                  <h3 className="mt-5 text-xl font-medium tracking-tight sm:text-2xl">
                    {/* The link covers the whole card, except the quote button on the photo */}
                    <HoverLink href={item.page || quoteHref(item.enquiry)} className="after:absolute after:inset-0">
                      {item.title}
                    </HoverLink>
                  </h3>
                  <p className="mt-2 max-w-[38ch] text-[15px] leading-relaxed text-fg-muted">{item.copy}</p>
                </article>
              </li>
            ))}
            <li className="flex w-[70vw] shrink-0 snap-start items-center sm:w-[36vw] lg:w-[min(24vw,360px)]">
              <div className="border-l border-line pl-6 sm:pl-8">
                <p className="heading-md">{products.ctaHeading}</p>
                <Link href={products.cta.href} className="btn btn-primary mt-6">
                  {products.cta.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </li>
          </ul>
        </div>

        {/* Scroll progress (desktop, while the section is held) */}
        <div data-travel-progress className="container-x mt-10 hidden" aria-hidden="true">
          <div className="h-px w-full bg-line">
            <div data-progress className="h-full origin-left scale-x-0 bg-fg" />
          </div>
        </div>
      </div>
    </section>
  );
}
