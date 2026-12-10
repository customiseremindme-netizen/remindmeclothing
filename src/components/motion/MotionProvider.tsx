"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText, MQ } from "@/lib/gsap";
import { scrollToTarget, startLenis } from "@/lib/lenis";

/**
 * Global motion system.
 * Sections stay server-rendered and opt into motion with data attributes:
 *
 *   data-reveal="lines"    masked line-by-line heading reveal
 *   data-reveal="fade"     soft rise + fade
 *   data-reveal="stagger"  children rise one after another
 *   data-reveal="clip"     image wipes open from the bottom
 *   data-parallax="8"      inner image drifts ±8% while scrolling (desktop)
 */
export default function MotionProvider() {
  // Smooth scrolling (skipped when the visitor prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia(MQ.reduced).matches) return;
    return startLenis();
  }, []);

  // A new page starts at the top. Smooth scrolling keeps its own position, so without this a page
  // opened from far down the home page would open at its footer. Links to a #section still land there.
  const pathname = usePathname();
  useEffect(() => {
    if (location.hash.length > 1) return;
    scrollToTarget(0, true);
    window.scrollTo(0, 0);
  }, [pathname]);

  // Same-page anchor links glide with Lenis instead of jumping.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>('a[href^="#"], a[href^="/#"]');
      if (!link) return;
      let href = link.getAttribute("href")!;
      if (href.startsWith("/#")) {
        if (location.pathname !== "/") return; // another page: let the browser/Next.js navigate
        href = href.slice(1);
      }
      const target = href === "#top" || href === "#" ? 0 : document.querySelector<HTMLElement>(href);
      if (target === null) return;
      e.preventDefault();
      scrollToTarget(target);
      history.replaceState(null, "", href === "#top" || href === "#" ? location.pathname : href);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(MQ.motion, () => {
      const reveal = { start: "top 86%", once: true } as const;

      gsap.utils.toArray<HTMLElement>('[data-reveal="lines"]').forEach((el) => {
        SplitText.create(el, {
          type: "lines",
          mask: "lines",
          linesClass: "split-line",
          autoSplit: true,
          onSplit: (self) =>
            gsap.from(self.lines, {
              yPercent: 105,
              duration: 1.15,
              ease: "power4.out",
              stagger: 0.09,
              scrollTrigger: { trigger: el, ...reveal },
            }),
        });
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="fade"]').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 44, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1.1, scrollTrigger: { trigger: el, ...reveal } },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="stagger"]').forEach((el) => {
        gsap.fromTo(
          el.children,
          { y: 36, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 1, stagger: 0.08, scrollTrigger: { trigger: el, ...reveal } },
        );
      });

      gsap.utils.toArray<HTMLElement>('[data-reveal="clip"]').forEach((el) => {
        const img = el.querySelector("img");
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 88%", once: true } });
        tl.fromTo(
          el,
          { clipPath: "inset(100% 0% 0% 0%)" },
          { clipPath: "inset(0% 0% 0% 0%)", duration: 1.4, ease: "power4.out" },
        );
        if (img)
          tl.fromTo(img, { scale: 1.18 }, { scale: 1, duration: 1.8, ease: "power3.out", clearProps: "transform" }, 0);
      });
    });

    // Diagrams, charts and counters
    mm.add(MQ.motion, () => {
      // Line drawings sketch themselves in: garment flats wipe in top to
      // bottom, SVG strokes draw along their length, details fade in after
      gsap.utils.toArray<HTMLElement>('[data-reveal="draw"]').forEach((el) => {
        const sketches = el.querySelectorAll<HTMLElement>("[data-sketch]");
        const strokes = el.querySelectorAll<SVGGeometryElement>("[data-stroke]");
        const fills = el.querySelectorAll<SVGElement>("[data-fill]");
        strokes.forEach((path) => {
          const len = Math.ceil(path.getTotalLength?.() ?? 0) || 1;
          gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
        });
        if (fills.length) gsap.set(fills, { autoAlpha: 0 });
        const tl = gsap.timeline({ scrollTrigger: { trigger: el, start: "top 85%", once: true } });
        if (sketches.length)
          tl.fromTo(
            sketches,
            { clipPath: "inset(0% 0% 100% 0%)" },
            { clipPath: "inset(0% 0% 0% 0%)", duration: 1.5, ease: "power2.inOut", stagger: 0.08 },
            0,
          );
        if (strokes.length) tl.to(strokes, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.06 }, 0);
        if (fills.length)
          tl.to(fills, { autoAlpha: 1, duration: 0.6, stagger: 0.05 }, strokes.length || sketches.length ? "-=0.6" : 0);
      });

      // Chart bars grow from their start
      gsap.utils.toArray<HTMLElement>('[data-reveal="bars"]').forEach((el) => {
        const bars = el.querySelectorAll("[data-bar]");
        if (!bars.length) return;
        gsap.fromTo(
          bars,
          { scaleX: 0 },
          {
            scaleX: 1,
            duration: 1.2,
            ease: "power3.out",
            stagger: 0.07,
            scrollTrigger: { trigger: el, start: "top 80%", once: true },
          },
        );
      });

      // Rating dots fill in one after another
      gsap.utils.toArray<HTMLElement>('[data-reveal="dots"]').forEach((el) => {
        const dots = el.querySelectorAll("[data-dot-on]");
        if (!dots.length) return;
        gsap.from(dots, {
          scale: 0,
          duration: 0.5,
          ease: "back.out(2)",
          stagger: 0.015,
          scrollTrigger: { trigger: el, start: "top 85%", once: true },
        });
      });

      // Numbers count up
      gsap.utils.toArray<HTMLElement>("[data-counter]").forEach((el) => {
        const target = Number(el.dataset.counter) || 0;
        const state = { n: 0 };
        el.textContent = "0";
        gsap.to(state, {
          n: target,
          duration: 1.6,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
          onUpdate: () => {
            el.textContent = Math.round(state.n).toLocaleString("en-IN");
          },
        });
      });

      // Oversized outline words drift sideways with scroll
      gsap.utils.toArray<HTMLElement>("[data-drift]").forEach((el) => {
        const amount = Number(el.dataset.drift) || -15;
        gsap.fromTo(
          el,
          { xPercent: 0 },
          {
            xPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top bottom", end: "bottom top", scrub: 0.8 },
          },
        );
      });

      // Vertical progress lines fill as their list scrolls past
      gsap.utils.toArray<HTMLElement>("[data-progress-line]").forEach((el) => {
        gsap.fromTo(
          el,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: el.parentElement ?? el, start: "top 60%", end: "bottom 60%", scrub: true },
          },
        );
      });
    });

    // Parallax only on larger screens — phones keep scrolling cheap.
    mm.add(MQ.desktop, () => {
      gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach((el) => {
        const amount = Number(el.dataset.parallax) || 8;
        const target = el.querySelector<HTMLElement>("[data-parallax-target]") ?? el.firstElementChild;
        if (!target) return;
        gsap.set(target, { scale: 1 + (amount * 2.2) / 100 });
        gsap.fromTo(
          target,
          { yPercent: -amount },
          {
            yPercent: amount,
            ease: "none",
            scrollTrigger: { trigger: el, start: "top bottom", end: "bottom top", scrub: true },
          },
        );
      });
    });

    // Re-measure once fonts and images settle.
    ScrollTrigger.sort();

    // Arriving with a #section in the URL (e.g. "/#process" from another page):
    // pinned sections change the page height, so jump again once everything is measured.
    if (location.hash.length > 1) {
      const id = decodeURIComponent(location.hash.slice(1));
      window.setTimeout(() => {
        ScrollTrigger.refresh();
        const target = document.getElementById(id);
        if (target) scrollToTarget(target, true);
      }, 150);
    }
    const refresh = () => ScrollTrigger.refresh();
    document.fonts?.ready.then(refresh);
    window.addEventListener("load", refresh);
    return () => window.removeEventListener("load", refresh);
  });

  return null;
}
