"use client";

/**
 * Tiny event bridge between the preloader and the hero intro.
 * The hero waits for the preloader curtain before animating in.
 */
const EVENT = "remindme:loaded";

declare global {
  interface Window {
    __remindmeLoaded?: boolean;
  }
}

export function markLoaded() {
  window.__remindmeLoaded = true;
  window.dispatchEvent(new Event(EVENT));
}

export function onLoaded(callback: () => void) {
  if (window.__remindmeLoaded) {
    callback();
    return () => {};
  }
  window.addEventListener(EVENT, callback, { once: true });
  return () => window.removeEventListener(EVENT, callback);
}

/**
 * The first page of a visit is on screen before the scripts arrive; later pages are drawn by them.
 * Intros use this to avoid hiding text the visitor is already reading.
 */
let firstPage = true;
export const isFirstPage = () => firstPage;
export const markPageRunning = () => {
  firstPage = false;
};
