"use client";

import Lenis from "lenis";
import { gsap, prefersReducedMotion, ScrollTrigger } from "@/lib/gsap";

let instance: Lenis | null = null;

/**
 * Starts Lenis smooth scrolling and drives it from GSAP's ticker so
 * ScrollTrigger and Lenis always agree on the scroll position.
 * Returns a cleanup function.
 */
export function startLenis() {
  if (instance) return () => {};

  const lenis = new Lenis({
    lerp: 0.1,
    smoothWheel: true,
  });
  instance = lenis;
  // Stay paused while the preloader is on screen.
  if (document.documentElement.dataset.loading === "true") lenis.stop();

  lenis.on("scroll", ScrollTrigger.update);
  const tick = (time: number) => lenis.raf(time * 1000);
  gsap.ticker.add(tick);
  gsap.ticker.lagSmoothing(0);

  return () => {
    gsap.ticker.remove(tick);
    lenis.destroy();
    instance = null;
  };
}

export const getLenis = () => instance;

/** Holds the page still while something covers it (the menu, the photo viewer), with or without Lenis. */
export function pauseScroll() {
  instance?.stop();
  document.documentElement.style.overflow = "hidden";
  document.documentElement.dataset.held = ""; // colours the strip the scrollbar leaves behind
}

export function resumeScroll() {
  document.documentElement.style.overflow = "";
  delete document.documentElement.dataset.held;
  instance?.start();
}

/** Scroll helper that works with or without Lenis running. `immediate` jumps, otherwise it glides. */
export function scrollToTarget(target: string | HTMLElement | number, immediate = false) {
  if (instance) {
    if (immediate) instance.resize(); // the page may have just changed height
    instance.scrollTo(target, immediate ? { immediate: true, force: true } : { duration: 1.4 });
    return;
  }
  const behavior = immediate ? "instant" : prefersReducedMotion() ? "auto" : "smooth";
  if (typeof target === "number") {
    window.scrollTo({ top: target, behavior });
  } else {
    (typeof target === "string" ? document.querySelector(target) : target)?.scrollIntoView({ behavior });
  }
}
