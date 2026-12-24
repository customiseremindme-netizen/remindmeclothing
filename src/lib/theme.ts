"use client";

import { useSyncExternalStore } from "react";
import { THEME_STORAGE_KEY } from "./theme-script";

export type Theme = "light" | "dark";

const read = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

const apply = (theme: Theme) => {
  document.documentElement.dataset.theme = theme;
};

/**
 * Called by the toggle: switches theme and remembers the choice. The browser fades from a picture of the old
 * page to the new one. (A colour transition on every element would freeze phones for half a second.)
 * Browsers that can't do that, and visitors who prefer reduced motion, get the new colours straight away.
 */
export function setTheme(theme: Theme) {
  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (calm || typeof document.startViewTransition !== "function") apply(theme);
  else {
    const fade = document.startViewTransition(() => {
      apply(theme);
      // The header, buttons and links have colour transitions of their own: end those, so everything fades together
      document.getAnimations().forEach((a) => a instanceof CSSTransition && a.finish());
    });
    fade.ready.catch(() => {}); // the fade can be skipped, e.g. in a hidden tab; the theme still changes
  }
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    /* storage unavailable (private mode) — theme still applies for this visit */
  }
}

function subscribe(callback: () => void) {
  const observer = new MutationObserver(callback);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

/** Current theme, kept in sync with <html data-theme>. */
export function useTheme(): Theme {
  return useSyncExternalStore(subscribe, read, () => "light");
}
