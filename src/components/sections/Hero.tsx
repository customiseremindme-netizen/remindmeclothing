"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import { ArrowRight } from "lucide-react";
import { gsap, SplitText, MQ } from "@/lib/gsap";
import { isFirstPage, onLoaded } from "@/components/motion/loaded";
import { hero } from "@/data/content";
import { keepTogether } from "@/lib/inline";

/**
 * Cinematic opening. The intro plays when the preloader lifts; on desktop
 * the full-bleed image then resolves into a rounded frame as you scroll on.
 * That movement follows the scroll exactly ("scrub: true"). With a delay, the photo
 * kept gliding after the page had stopped, and seemed to bounce back.
 * (Structured so a future R3F scene could replace the <Image> layer.)
 */
export default function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(MQ.motion, (context) => {
        // No intro when the text is already on screen: a reload without the loader, or scripts that arrived very late.
        const html = document.documentElement;
        if (!html.classList.contains("motion-ok") || (isFirstPage() && html.dataset.skipPreloader)) return;

        // Starts as the loader lifts, when the fonts are in and the heading's line breaks are final.
        return onLoaded(() =>
          context.add(() => {
            const title = SplitText.create("[data-hero-title] > span", {
              type: "lines",
              mask: "lines",
              linesClass: "split-line",
              aria: "none", // the h1 keeps its own text for screen readers (a label isn't allowed on a plain span)
            });
            gsap
              .timeline()
              .fromTo("[data-hero-image] img", { scale: 1.08 }, { scale: 1, duration: 2.4, ease: "power3.out" }, 0)
              .fromTo(
                title.lines,
                { yPercent: 110 },
                // Back to plain text afterwards, so the heading wraps freely when a phone is turned
                { yPercent: 0, duration: 1.3, ease: "power4.out", stagger: 0.12, onComplete: () => title.revert() },
                0.15,
              )
              .fromTo("[data-hero-fade]", { autoAlpha: 0, y: 30 }, { autoAlpha: 1, y: 0, duration: 1.1, stagger: 0.08 }, 0.55);
          }),
        );
      });

      // Scroll-out: frame the image and fade the copy (desktop only)
      mm.add(MQ.desktop, () => {
        const tl = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: { trigger: root.current, start: "top top", end: "bottom top", scrub: true },
        });
        tl.fromTo(
          "[data-hero-frame]",
          { clipPath: "inset(0% 0% 0% 0% round 0px)" },
          { clipPath: "inset(7% 3.5% 0% 3.5% round 28px)" },
          0,
        ).to("[data-hero-copy]", { autoAlpha: 0 }, 0);
      });

      // Phones/tablets: a light fade only
      mm.add(MQ.mobile, () => {
        gsap.to("[data-hero-copy]", {
          autoAlpha: 0.2,
          ease: "none",
          scrollTrigger: { trigger: root.current, start: "40% top", end: "bottom top", scrub: true },
        });
      });
    },
    { scope: root },
  );

  return (
    <section ref={root} id="top" data-nav-theme="dark" aria-labelledby="hero-title" className="relative bg-canvas">
      {/* At least one full screen, and taller when the text needs it (small phones, landscape), so the header never covers it */}
      <div data-hero-frame className="scheme-dark relative flex min-h-[100svh] flex-col overflow-hidden bg-coal">
        {/* A layer of its own on desktop: otherwise the browser repaints the whole photo at every step of the framing */}
        <div data-hero-image className="absolute inset-0 lg:will-change-transform">
          <Image
            src={hero.image.src}
            alt={hero.image.alt}
            fill
            preload
            fetchPriority="high"
            quality={90}
            sizes="100vw"
            className="object-cover"
            style={{ objectPosition: hero.image.position }}
          />
        </div>
        {/* Tonal overlays for legibility */}
        <div className="absolute inset-0 bg-gradient-to-b from-coal/50 via-coal/15 to-coal/85" aria-hidden="true" />
        <div className="absolute inset-0 bg-gradient-to-r from-coal/70 via-coal/25 to-transparent" aria-hidden="true" />

        <div className="container-x relative flex flex-1 flex-col justify-end pb-7 pt-24 text-snow sm:pb-12 lg:pb-16 lg:pt-28">
          <div className="max-w-5xl">
            {/* The eyebrow is part of the h1, so the main heading says what the business is */}
            <h1 id="hero-title">
              <span data-hero-fade className="eyebrow mb-4 block text-snow/80 max-sm:tracking-[0.14em] sm:mb-6">
                {hero.overline}
              </span>{" "}
              <span data-hero-title className="heading-xl block text-[clamp(2.6rem,min(7.4vw,13.5svh),7.5rem)]">
                {hero.headingLines.map((line, i) => (
                  <span key={line} className="block">
                    {i > 0 && " "}
                    {i === 1 ? <span className="serif-accent text-[1.06em]">{line}</span> : line}
                  </span>
                ))}
              </span>
            </h1>
            <div data-hero-copy className="mt-6 max-w-xl sm:mt-8 lg:will-change-[opacity]">
              <p data-hero-fade className="text-[15px] leading-relaxed text-snow/85 sm:text-lg">
                {keepTogether(hero.copy)}
              </p>
              <div data-hero-fade className="mt-7 flex flex-wrap gap-3 sm:mt-9">
                <Link href={hero.primaryCta.href} className="btn btn-primary flex-1 px-5 sm:flex-none sm:px-[1.6rem]">
                  {hero.primaryCta.label}
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <a href={hero.secondaryCta.href} className="btn btn-outline flex-1 px-5 sm:flex-none sm:px-[1.6rem]">
                  {hero.secondaryCta.label}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div data-hero-fade className="relative border-t border-snow/15">
          <div className="container-x flex items-center justify-between py-4 text-[11px] font-medium tracking-[0.2em] text-snow/75 sm:py-5">
            <span>{hero.microcopy}</span>
            <a href="#about" className="hidden items-center gap-3 uppercase hover:text-snow sm:flex">
              {hero.scrollCue} <span aria-hidden="true">↓</span>
              <span className="relative block h-6 w-px overflow-hidden bg-snow/20" aria-hidden="true">
                <span className="scroll-cue-line absolute inset-0 bg-snow" />
              </span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
