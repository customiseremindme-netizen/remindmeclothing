"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText, MQ } from "@/lib/gsap";
import { scrollToTarget, startLenis } from "@/lib/lenis";
import { isFirstPage, markPageRunning } from "./loaded";

/** A paused animation: play() runs it, progress(1) jumps to its end. */
type Reveal = { play(): unknown; progress(value: number): unknown };

/**
 * One-time reveals. Each entry builds the paused animation for one element; watchReveals() below
 * calls it when the element is about a screen away and plays it once the element is in view.
 * Start states that would otherwise flash are set in globals.css (html.motion-ok …).
 */
const REVEALS: Record<string, (el: HTMLElement) => Reveal | null> = {
  lines(el) {
    let started = false;
    let tween: gsap.core.Tween;
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true, // splits again if fonts load or the width changes before it has played
      onSplit: (self) =>
        (tween = gsap.from(self.lines, {
          yPercent: 105,
          duration: 1.15,
          ease: "power4.out",
          stagger: 0.09,
          paused: !started,
          onComplete: () => split.revert(), // back to plain text, so it wraps freely from then on
        })),
    });
    gsap.set(el, { opacity: 1 });
    return {
      play() {
        started = true;
        tween.play();
      },
      progress(value) {
        started = true;
        tween.progress(value);
      },
    };
  },

  // opacity, not autoAlpha: links inside stay reachable with the keyboard before they are revealed
  fade: (el) =>
    gsap.fromTo(el, { y: 44, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, clearProps: "transform", paused: true }),

  stagger: (el) =>
    gsap.fromTo(
      el.children,
      { y: 36, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, stagger: 0.08, clearProps: "transform", paused: true },
    ),

  // Line drawings sketch themselves in: garment flats wipe in top to bottom,
  // SVG strokes draw along their length, details fade in after
  draw(el) {
    const sketches = el.querySelectorAll<HTMLElement>("[data-sketch]");
    const strokes = el.querySelectorAll<SVGGeometryElement>("[data-stroke]");
    const fills = el.querySelectorAll<SVGElement>("[data-fill]");
    strokes.forEach((path) => {
      const len = Math.ceil(path.getTotalLength?.() ?? 0) || 1;
      gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
    });
    if (fills.length) gsap.set(fills, { autoAlpha: 0 });
    const tl = gsap.timeline({ paused: true });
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
    return tl;
  },

  // Chart bars grow from their start
  bars(el) {
    const bars = el.querySelectorAll("[data-bar]");
    if (!bars.length) return null;
    return gsap.fromTo(bars, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.out", stagger: 0.07, paused: true });
  },

  // Rating dots fill in one after another
  dots(el) {
    const dots = el.querySelectorAll("[data-dot-on]");
    if (!dots.length) return null;
    return gsap.from(dots, { scale: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.015, paused: true });
  },
};

/** Numbers count up: <span data-counter="100"> */
function countUp(el: HTMLElement) {
  const target = Number(el.dataset.counter) || 0;
  const state = { n: 0 };
  el.textContent = "0";
  return gsap.to(state, {
    n: target,
    duration: 1.6,
    ease: "power2.out",
    paused: true,
    onUpdate: () => {
      el.textContent = Math.round(state.n).toLocaleString("en-IN");
    },
  });
}

/**
 * Prepares and plays the reveals above. Doing the preparation only as an element comes close keeps the
 * page responsive while it opens, which matters most on phones. Anything already scrolled past counts as
 * reached, and reaching the end of the page (or printing it) shows whatever is left.
 */
function watchReveals(context: gsap.Context) {
  const waiting = new Set(document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal='clip']), [data-counter]"));
  const ready = new Map<Element, Reveal>();

  const prepare = (el: HTMLElement) => {
    if (!waiting.delete(el)) return;
    near.unobserve(el);
    context.add(() => {
      const animation = el.dataset.counter ? countUp(el) : REVEALS[el.dataset.reveal!]?.(el);
      if (animation) ready.set(el, animation);
    });
    if (ready.has(el)) inView.observe(el);
  };
  const show = (el: Element, instantly = false) => {
    inView.unobserve(el);
    const animation = ready.get(el);
    ready.delete(el);
    if (instantly) animation?.progress(1);
    else animation?.play();
  };
  const showRest = (instantly = false) => {
    waiting.forEach(prepare);
    ready.forEach((_, el) => show(el, instantly));
  };

  const each = (react: (el: HTMLElement) => void) => (entries: IntersectionObserverEntry[]) =>
    entries.forEach((entry) => entry.isIntersecting && react(entry.target as HTMLElement));
  const ABOVE = "100000px 0px"; // everything above the screen counts as reached
  const near = new IntersectionObserver(each(prepare), { rootMargin: `${ABOVE} 70% 0px` });
  const inView = new IntersectionObserver(each((el) => show(el)), { rootMargin: `${ABOVE} -14% 0px` });
  const pageEnd = new IntersectionObserver(each(() => showRest()));

  waiting.forEach((el) => near.observe(el));
  const end = document.querySelector("footer")?.lastElementChild;
  if (end) pageEnd.observe(end);
  const onPrint = () => showRest(true);
  window.addEventListener("beforeprint", onPrint);

  return () => {
    [near, inView, pageEnd].forEach((observer) => observer.disconnect());
    window.removeEventListener("beforeprint", onPrint);
  };
}

/**
 * Where each page was left, so the Back button returns to the same spot.
 * (Smooth scrolling and pinned sections defeat the browser's own memory.)
 */
const leftAt = new Map<string, number>();
let openPage = "";
/** Set when Back or Forward is pressed, until the page it leads to has opened. */
let returningTo = "";
const noteBackPress = () => {
  returningTo = location.pathname === openPage ? "" : location.pathname;
};

/**
 * Global motion system.
 * Sections stay server-rendered and opt into motion with data attributes:
 *
 *   data-reveal="lines"    masked line-by-line heading reveal
 *   data-reveal="fade"     soft rise + fade
 *   data-reveal="stagger"  children rise one after another
 *   data-reveal="clip"     image wipes open from the bottom
 *   data-reveal="draw" | "bars" | "dots", data-counter    diagrams, charts, numbers
 *   data-parallax="8"      inner image drifts ±8% while scrolling (desktop)
 */
export default function MotionProvider() {
  // Smooth scrolling (skipped when the visitor prefers reduced motion)
  useEffect(() => {
    if (window.matchMedia(MQ.reduced).matches) return;
    return startLenis();
  }, []);

  // Remember the scroll position while the page is open. A layout effect, because it has to
  // hand over to the next page in the same moment the page changes.
  const pathname = usePathname();
  useLayoutEffect(() => {
    openPage = pathname;
    // Added on the first page and never removed: Next.js swaps the page inside its own listener,
    // so this one has to have been there first. (Adding it again does nothing.)
    window.addEventListener("popstate", noteBackPress);
    const onScroll = () => {
      if (!returningTo) leftAt.set(pathname, window.scrollY);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  // Where a page starts: the spot it was left at (Back button), the #section in its address, or the top.
  // Smooth scrolling keeps its own position, so without this a page opened from far down
  // the home page would open at its footer.
  useEffect(() => {
    const first = isFirstPage();
    markPageRunning();
    const spot = returningTo === pathname ? leftAt.get(pathname) : undefined;
    returningTo = "";

    if (spot !== undefined) {
      ScrollTrigger.refresh(); // pinned sections change the page height, so measure before jumping
      scrollToTarget(spot, true);
    } else if (location.hash.length > 1) {
      const id = decodeURIComponent(location.hash.slice(1));
      const timer = window.setTimeout(() => {
        ScrollTrigger.refresh();
        const target = document.getElementById(id);
        if (target) scrollToTarget(target, true);
      }, 150);
      return () => window.clearTimeout(timer);
    } else if (!first) {
      scrollToTarget(0, true);
      window.scrollTo(0, 0);
    }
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
    const html = document.documentElement;
    html.dataset.motionReady = "1"; // tells the safety timer in layout.tsx that the scripts arrived
    // Someone who starts on another page doesn't need the opening loader when they click through to Home.
    if (!document.querySelector("[data-preloader]")) html.dataset.skipPreloader = "1";

    const mm = gsap.matchMedia();

    // Entrances. Skipped when the safety timer has already shown everything.
    if (html.classList.contains("motion-ok")) {
      mm.add(MQ.motion, (context) => {
        const stop = watchReveals(context);

        // Image wipes stay with ScrollTrigger: a fully clipped element can't be watched for being "in view".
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

        return stop;
      });
    }

    // Movement that follows the scroll
    mm.add(MQ.motion, () => {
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

    ScrollTrigger.sort();

    // Fonts can change the page height (ScrollTrigger measures again by itself on load and resize).
    if (document.fonts && document.fonts.status !== "loaded") document.fonts.ready.then(() => ScrollTrigger.refresh());
  });

  return null;
}
