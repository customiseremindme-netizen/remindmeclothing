import Link from "next/link";
import { footer } from "@/data/content";
import { site, whatsappHref, emailHref, socialLinks, addressLine, phoneHref, whatsappPlainHref } from "@/config/site";
import BackToTop from "@/components/ui/BackToTop";
import CurrentYear from "@/components/ui/CurrentYear";
import Logo from "@/components/ui/Logo";

export default function Footer() {
  const wa = whatsappHref();
  const connect = [
    ...socialLinks().map((link) => ({ ...link, external: true })),
    { label: "WhatsApp", href: wa, external: wa.startsWith("http") },
    { label: "Email", href: emailHref(), external: false },
    { label: `Design studio: ${site.designPartner.name}`, href: site.designPartner.url, external: true },
  ];

  return (
    <footer data-nav-theme="dark" className="scheme-dark relative overflow-hidden bg-canvas text-fg">
      <div className="container-x relative z-10 pb-10 pt-24 sm:pt-32">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <Logo className="h-14 w-auto sm:h-16" />
            <p className="mt-3 font-serif text-2xl italic text-fg-muted">{site.tagline}</p>
            {/* Name, address, phone: matches the Google Business Profile */}
            <address className="mt-6 max-w-sm space-y-2 text-sm not-italic leading-relaxed text-fg-muted">
              <p>
                <a href={site.location.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline">
                  <span className="font-semibold text-fg">{site.legalName}</span>
                  <br />
                  {addressLine()}
                </a>
              </p>
              <p>
                <a href={phoneHref()} className="link-underline">{site.contact.phone}</a>
                {" · "}
                <a href={whatsappPlainHref()} target="_blank" rel="noopener noreferrer" className="link-underline">WhatsApp</a>
                {" · "}
                <a href={emailHref()} className="link-underline">{site.contact.email}</a>
              </p>
              <p>{site.contact.hours}</p>
            </address>
          </div>

          <nav aria-label="Footer" className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:col-span-7">
            {footer.columns.map((col) => (
              <div key={col.title}>
                <h2 className="eyebrow text-fg-muted">{col.title}</h2>
                <ul className="mt-5 space-y-1">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      {link.href.startsWith("/#") ? (
                        <a href={link.href} className="link-underline inline-block py-1.5 text-[15px]">
                          {link.label}
                        </a>
                      ) : (
                        <Link href={link.href} className="link-underline inline-block py-1.5 text-[15px]">
                          {link.label}
                        </Link>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="eyebrow text-fg-muted">{footer.connectTitle}</h2>
              <ul className="mt-5 space-y-1">
                {connect.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      target={link.external ? "_blank" : undefined}
                      rel={link.external ? "noopener noreferrer" : undefined}
                      className="link-underline inline-block py-1.5 text-[15px]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-20 flex flex-col-reverse gap-6 border-t border-line pt-6 sm:mt-28 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-col gap-1.5 text-sm text-fg-muted sm:flex-row sm:gap-6">
            <p>
              © <CurrentYear builtIn={new Date().getFullYear()} /> {footer.copyright}
            </p>
            <p>
              Designed by{" "}
              <a href={site.designPartner.url} target="_blank" rel="noopener noreferrer" className="link-underline font-medium text-fg">
                {site.designPartner.name}
              </a>
            </p>
          </div>
          <BackToTop />
        </div>
      </div>

      {/* Large faded wordmark (the supplied logo file) */}
      <div aria-hidden="true" className="pointer-events-none container-x -mb-[2vw] select-none opacity-[0.06]">
        <Logo className="mx-auto h-auto w-[min(100%,1100px)]" />
      </div>
    </footer>
  );
}
