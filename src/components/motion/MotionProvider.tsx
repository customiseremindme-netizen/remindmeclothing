"use client";

import { useEffect, useLayoutEffect } from "react";
import { usePathname } from "next/navigation";
import { useGSAP } from "@gsap/react";
import { gsap, ScrollTrigger, SplitText, MQ } from "@/lib/gsap";
import { scrollToTarget, startLenis } from "@/lib/lenis";
import { isFirstPage, markPageRunning } from "./loaded";

/** An entrance that is ready to go: play() runs it, finish() jumps straight to its end. */
type Reveal = { play(): unknown; finish(): unknown };

const SOFT = "cubic-bezier(0.25, 1, 0.5, 1)"; // GSAP's power3.out
const FIRM = "cubic-bezier(0.22, 1, 0.36, 1)"; // GSAP's power4.out
const GLIDE = "cubic-bezier(0.65, 0, 0.35, 1)"; // GSAP's power2.inOut

/**
 * Plays an entrance with the browser's own animations. They run beside the page's scripts, so they stay
 * smooth however busy the page is, and they leave nothing behind when they end. `gap` staggers the items.
 */
function enter(items: ArrayLike<Element>, from: Keyframe, to: Keyframe, { duration = 1100, gap = 0, easing = SOFT } = {}) {
  Array.from(items).forEach((item, i) =>
    item.animate([from, to], { duration, easing, delay: i * gap, fill: "backwards" }),
  );
}

/** Ends the hidden start state that globals.css gives an element (html.motion-ok …). */
const unhide = (el: HTMLElement) => {
  el.dataset.shown = "";
};

/** The same two controls for a paused GSAP animation. */
const fromGsap = (animation: gsap.core.Animation): Reveal => ({
  play: () => animation.play(),
  finish: () => animation.progress(1),
});

/**
 * One-time reveals. Each entry gets one element ready; watchReveals() below
 * calls it ahead of time and plays the result once the element is in view.
 */
const REVEALS: Record<string, (el: HTMLElement) => Reveal | null> = {
  // Headings rise line by line from behind a mask
  lines(el) {
    let waiting = true;
    const split = SplitText.create(el, {
      type: "lines",
      mask: "lines",
      linesClass: "split-line",
      autoSplit: true, // splits again if fonts load or the width changes, so the lines always wrap correctly
      onSplit: (self) => {
        if (waiting) place(self.lines, "translateY(105%)");
      },
    });
    unhide(el); // the heading itself may show now: its lines wait below their masks
    const settle = () => {
      waiting = false;
      place(split.lines, "");
    };
    return {
      play() {
        settle();
        enter(split.lines, { transform: "translateY(105%)" }, { transform: "none" }, { duration: 1150, gap: 90, easing: FIRM });
      },
      finish: settle,
    };
  },

  // opacity, not visibility: links inside stay reachable with the keyboard before they are revealed
  fade: (el) => ({
    play() {
      unhide(el);
      enter([el], { transform: "translateY(44px)", opacity: 0 }, { transform: "none", opacity: 1 });
    },
    finish: () => unhide(el),
  }),

  stagger: (el) => ({
    play() {
      unhide(el);
      const from = { transform: "translateY(36px)", opacity: 0 };
      enter(el.children, from, { transform: "none", opacity: 1 }, { duration: 1000, gap: 80 });
    },
    finish: () => unhide(el),
  }),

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
    if (strokes.length) tl.to(strokes, { strokeDashoffset: 0, duration: 1.6, ease: "power2.inOut", stagger: 0.06 }, 0);
    // Details start 0.6 s before the drawing is complete
    const drawn = Math.max(tl.duration(), sketches.length && 1.5 + (sketches.length - 1) * 0.08);
    if (fills.length) tl.to(fills, { autoAlpha: 1, duration: 0.6, stagger: 0.05 }, Math.max(0, drawn - 0.6));
    const lines = fromGsap(tl);
    return {
      play() {
        unhide(el);
        const from = { clipPath: "inset(0 0 100% 0)" };
        enter(sketches, from, { clipPath: "inset(0 0 0 0)" }, { duration: 1500, gap: 80, easing: GLIDE });
        lines.play();
      },
      finish() {
        unhide(el);
        lines.finish();
      },
    };
  },

  // Chart bars grow from their start
  bars(el) {
    const bars = el.querySelectorAll("[data-bar]");
    if (!bars.length) return null;
    return fromGsap(
      gsap.fromTo(bars, { scaleX: 0 }, { scaleX: 1, duration: 1.2, ease: "power3.out", stagger: 0.07, paused: true }),
    );
  },

  // Rating dots fill in one after another
  dots(el) {
    const dots = el.querySelectorAll("[data-dot-on]");
    if (!dots.length) return null;
    return fromGsap(gsap.from(dots, { scale: 0, duration: 0.5, ease: "back.out(2)", stagger: 0.015, paused: true }));
  },
};

const place = (items: Element[], transform: string) =>
  items.forEach((item) => {
    (item as HTMLElement).style.transform = transform;
  });

/** Numbers count up: <span data-counter="100"> */
function countUp(el: HTMLElement) {
  const target = Number(el.dataset.counter) || 0;
  const state = { n: 0 };
  el.textContent = "0";
  return fromGsap(
    gsap.to(state, {
      n: target,
      duration: 1.6,
      ease: "power2.out",
      paused: true,
      onUpdate: () => {
        el.textContent = Math.round(state.n).toLocaleString("en-IN");
      },
    }),
  );
}

/** Runs `work` in the browser's next quiet moment. `timeLeft` says how many milliseconds of it remain. */
function whenIdle(work: (timeLeft: () => number) => void) {
  if (typeof window.requestIdleCallback === "function") {
    const id = window.requestIdleCallback((deadline) => work(() => deadline.timeRemaining()));
    return () => window.cancelIdleCallback(id);
  }
  // Safari: short turns with pauses in between
  const id = window.setTimeout(() => {
    const end = performance.now() + 6;
    work(() => end - performance.now());
  }, 40);
  return () => window.clearTimeout(id);
}

/**
 * Prepares and plays the reveals above. Preparing takes real work, so it is done in the quiet moments right
 * after the page opens: not all at once (the page would freeze while opening) and not while scrolling
 * (scrolling would stutter). Someone who scrolls ahead of it gets each element prepared as it comes close.
 * Anything already scrolled past counts as reached, and reaching the end of the page (or printing it)
 * shows whatever is left.
 */
function watchReveals(context: gsap.Context) {
  const waiting = new Set(
    document.querySelectorAll<HTMLElement>("[data-reveal]:not([data-reveal='clip'], [data-shown]), [data-counter]"),
  );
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
    if (instantly) animation?.finish();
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
  let cancelIdle = () => {};
  const prepareInBreaks = () => {
    cancelIdle = whenIdle((timeLeft) => {
      for (const el of waiting) {
        prepare(el);
        if (timeLeft() < 3) break;
      }
      if (waiting.size) prepareInBreaks();
    });
  };
  prepareInBreaks();
  const end = document.querySelector("footer")?.lastElementChild;
  if (end) pageEnd.observe(end);
  const onPrint = () => {
    showRest(true);
    document.querySelectorAll<HTMLElement>("[data-reveal='clip']").forEach(unhide);
  };
  window.addEventListener("beforeprint", onPrint);

  return () => {
    cancelIdle();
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
export default function MotionProvider({ children }: { children: React.ReactNode }) {
  // Smooth scrolling for mouse and trackpad. Phones and tablets keep their own, which is smoother there:
  // with Lenis every swipe would first wait for the page's scripts. Also skipped for reduced motion.
  useEffect(() => {
    if ([MQ.reduced, MQ.touch].some((query) => window.matchMedia(query).matches)) return;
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

        // Image wipes are started by ScrollTrigger: a fully clipped element can't be watched for being "in view".
        document.querySelectorAll<HTMLElement>("[data-reveal='clip']:not([data-shown])").forEach((el) => {
          const wipe = () => {
            unhide(el);
            enter([el], { clipPath: "inset(100% 0 0 0)" }, { clipPath: "inset(0 0 0 0)" }, { duration: 1400, easing: FIRM });
            enter(el.querySelectorAll("img"), { transform: "scale(1.18)" }, { transform: "none" }, { duration: 1800 });
          };
          ScrollTrigger.create({ trigger: el, start: "top 88%", once: true, onEnter: wipe });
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

  return children;
}
