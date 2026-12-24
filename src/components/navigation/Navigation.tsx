"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { navCta, navItems } from "@/data/content";
import { site, whatsappHref, emailHref, phoneHref } from "@/config/site";
import { getLenis, scrollToTarget } from "@/lib/lenis";
import Logo from "@/components/ui/Logo";
import ThemeToggle from "@/components/ui/ThemeToggle";

type Theme = "dark" | "light";

/** "/#about" → "#about" when we are already on the home page. */
const hashOnHome = (href: string, pathname: string) =>
  pathname === "/" && href.startsWith("/#") ? href.slice(1) : null;

/**
 * Fixed header. Transparent over the hero; after scrolling it picks up a
 * translucent light or dark treatment depending on the section beneath it.
 * Sections declare their tone with data-nav-theme="dark" | "light".
 * Links are either home-page sections ("/#about") or guide pages ("/fabrics").
 */
export default function Navigation() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<Theme>("dark"); // tone of the section under the header
  const [activeHash, setActiveHash] = useState("");
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Scroll state + which section sits under the header
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const themed = Array.from(document.querySelectorAll<HTMLElement>("[data-nav-theme]"));
    const themeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setTheme((entry.target as HTMLElement).dataset.navTheme as Theme);
        });
      },
      { rootMargin: "-30px 0px -94% 0px" },
    );
    themed.forEach((el) => themeObserver.observe(el));

    // Highlight home-page sections as they scroll past (home page only)
    const linked =
      pathname === "/"
        ? navItems
            .filter((item) => item.href.startsWith("/#"))
            .map((item) => document.getElementById(item.href.slice(2)))
            .filter((el): el is HTMLElement => !!el)
        : [];
    const activeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const hash = `/#${entry.target.id}`;
          // Set it while the section is on screen, clear it once the section has passed.
          setActiveHash((current) => (entry.isIntersecting ? hash : current === hash ? "" : current));
        });
      },
      { rootMargin: "-45% 0px -54% 0px" },
    );
    linked.forEach((el) => activeObserver.observe(el));

    return () => {
      window.removeEventListener("scroll", onScroll);
      themeObserver.disconnect();
      activeObserver.disconnect();
    };
  }, [pathname]);

  // Mobile menu: lock scroll, close on Escape, keep focus inside
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    const toggle = toggleRef.current;
    lenis?.stop();
    document.documentElement.style.overflow = "hidden";
    const first = menuRef.current?.querySelector<HTMLElement>("a, button");
    first?.focus();

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "Tab" && menuRef.current) {
        const focusables = menuRef.current.querySelectorAll<HTMLElement>("a, button");
        const firstEl = focusables[0];
        const lastEl = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === firstEl) {
          e.preventDefault();
          lastEl.focus();
        } else if (!e.shiftKey && document.activeElement === lastEl) {
          e.preventDefault();
          firstEl.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
      lenis?.start();
      toggle?.focus();
    };
  }, [open]);

  /** Smooth-scroll within the home page; otherwise let Next.js navigate. */
  const go = (href: string) => (e: React.MouseEvent) => {
    const hash = href === "/" && pathname === "/" ? "#top" : hashOnHome(href, pathname);
    setOpen(false);
    if (!hash) return;
    e.preventDefault();
    // Wait a frame so scrolling is unlocked before we move.
    requestAnimationFrame(() => scrollToTarget(hash === "#top" ? 0 : hash));
    history.replaceState(null, "", hash === "#top" ? location.pathname : hash);
  };

  const isActive = (href: string) => (href.startsWith("/#") ? activeHash === href : pathname === href);

  // Over dark sections (or with the menu open) the header uses the dark scheme.
  // In site-wide dark mode the colour variables are already dark everywhere.
  const scheme = theme === "dark" || open ? "scheme-dark" : "";
  const surface =
    !scrolled || open ? "bg-transparent border-transparent" : "bg-canvas/70 border-line backdrop-blur-xl";

  const contactLinks = [
    { label: site.contact.phone, href: phoneHref() },
    { label: site.contact.email, href: emailHref() },
    { label: "WhatsApp", href: whatsappHref() },
  ];

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 border-b text-fg transition-[background-color,border-color,color] duration-500 ${scheme} ${surface}`}
      >
        <nav aria-label="Main" className="container-x flex h-16 items-center justify-between gap-6 lg:h-[76px]">
          <Link href="/" onClick={go("/")} className="relative z-10 block py-2" aria-label={`${site.name} — home`}>
            <Logo className="h-9 w-auto transition-[filter] duration-500 lg:h-10" />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  onClick={go(item.href)}
                  aria-current={isActive(item.href) ? (item.href.startsWith("/#") ? "true" : "page") : undefined}
                  className={`relative block px-3 py-2 text-[13px] font-medium tracking-wide transition-opacity duration-300 ${
                    isActive(item.href) ? "opacity-100" : "opacity-65 hover:opacity-100"
                  }`}
                >
                  {item.label}
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-3 -bottom-0.5 h-px origin-left bg-current transition-transform duration-500 ${
                      isActive(item.href) ? "scale-x-100" : "scale-x-0"
                    }`}
                  />
                </Link>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <ThemeToggle />
            <Link
              href={navCta.href}
              onClick={go(navCta.href)}
              className="btn btn-primary hidden min-h-11 py-2.5 text-[13px] sm:inline-flex"
            >
              {navCta.label}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
              className="relative z-10 -mr-2 grid h-12 w-12 place-items-center lg:hidden"
            >
              {open ? <X size={22} aria-hidden="true" /> : <Menu size={22} aria-hidden="true" />}
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen menu (phones and tablets) */}
      <div
        id="mobile-menu"
        ref={menuRef}
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        inert={!open}
        className={`scheme-dark fixed inset-0 z-40 flex flex-col overflow-y-auto bg-canvas text-fg transition-[clip-path] duration-700 ease-[cubic-bezier(0.76,0,0.24,1)] lg:hidden ${
          open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"
        }`}
      >
        <div className="container-x flex flex-1 flex-col justify-between gap-10 pb-10 pt-24">
          <ul className="space-y-0.5">
            {navItems.map((item, i) => (
              <li key={item.href} className="overflow-hidden">
                <Link
                  href={item.href}
                  onClick={go(item.href)}
                  aria-current={isActive(item.href) ? "page" : undefined}
                  style={{ transitionDelay: open ? `${120 + i * 45}ms` : "0ms" }}
                  className={`block py-1 text-[clamp(1.9rem,8vw,3.2rem)] font-medium leading-tight tracking-tight transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                    open ? "translate-y-0" : "translate-y-full"
                  } ${isActive(item.href) ? "text-accent" : ""}`}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className={`space-y-5 transition-opacity duration-500 ${open ? "opacity-100 delay-500" : "opacity-0"}`}>
            <Link href={navCta.href} onClick={go(navCta.href)} className="btn btn-primary w-full">
              {navCta.label}
              <ArrowUpRight size={16} aria-hidden="true" />
            </Link>
            <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
              {contactLinks.map((link) => {
                const external = link.href.startsWith("http");
                return (
                  <a
                    key={link.label}
                    href={link.href}
                    onClick={link.href.startsWith("/#") ? go(link.href) : undefined}
                    target={external ? "_blank" : undefined}
                    rel={external ? "noopener noreferrer" : undefined}
                  >
                    {link.label}
                  </a>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
