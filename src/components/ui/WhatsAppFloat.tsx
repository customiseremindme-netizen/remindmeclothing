"use client";

import { useEffect, useState } from "react";
import { site, isPlaceholder, whatsappHref } from "@/config/site";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";

/**
 * Floating WhatsApp button. It appears after the first screen, steps aside for the footer (which has
 * its own WhatsApp link), and follows the section behind it: navy on light sections, yellow on navy.
 */
export default function WhatsAppFloat() {
  const [pastHero, setPastHero] = useState(false);
  const [atFooter, setAtFooter] = useState(false);
  const [onDark, setOnDark] = useState(false);

  useEffect(() => {
    const onScroll = () => setPastHero(window.scrollY > window.innerHeight * 0.8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const footerObserver = new IntersectionObserver(([entry]) => setAtFooter(entry.isIntersecting), {
      rootMargin: "0px 0px -20% 0px",
    });
    const footer = document.querySelector("footer");
    if (footer) footerObserver.observe(footer);

    // A thin band at the button's height tells which section is behind it.
    const toneObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setOnDark((entry.target as HTMLElement).dataset.navTheme === "dark");
        });
      },
      { rootMargin: "-93% 0px -5% 0px" },
    );
    document.querySelectorAll("[data-nav-theme]").forEach((el) => toneObserver.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      footerObserver.disconnect();
      toneObserver.disconnect();
    };
  }, []);

  if (isPlaceholder(site.contact.whatsapp)) return null;
  const visible = pastHero && !atFooter;

  return (
    <aside aria-label="Quick contact" inert={!visible} className={onDark ? "scheme-dark" : undefined}>
      <a
        href={whatsappHref()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with Remind Me on WhatsApp"
        className={`fixed bottom-4 right-4 z-40 grid h-12 w-12 place-items-center rounded-full bg-[var(--btn-bg)] text-[var(--btn-fg)] shadow-[0_10px_30px_-10px_rgb(0_0_0/0.55)] ring-1 ring-white/25 transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:scale-105 sm:bottom-8 sm:right-8 sm:h-14 sm:w-14 ${
          visible ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
        }`}
      >
        <WhatsAppIcon size={24} />
      </a>
    </aside>
  );
}
