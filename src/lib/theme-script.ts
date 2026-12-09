/** Shared by the server layout and the client theme helpers. */
export const THEME_STORAGE_KEY = "remindme-theme-v2";

/**
 * Inline <head> script: the site always opens in the normal (light) theme;
 * dark mode applies only after the visitor turns it on with the toggle.
 * Runs before the page paints, so there is never a flash.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem('${THEME_STORAGE_KEY}')==='dark'?'dark':'light';document.documentElement.dataset.theme=t;}catch(e){document.documentElement.dataset.theme='light';}})();`;
