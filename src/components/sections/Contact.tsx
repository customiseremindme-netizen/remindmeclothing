import { ArrowUpRight, AtSign, Clock, Link2, Mail, MapPin, Phone } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import HoverLink from "@/components/ui/HoverLink";
import Overline from "@/components/ui/Overline";
import Logo from "@/components/ui/Logo";
import { contact } from "@/data/content";
import { site, phoneHref, emailHref, whatsappPlainHref, addressLine } from "@/config/site";

/** Address, phone, WhatsApp, email and map. `onFactoryPage`: shown on the page that explains the way to the factory. */
export default function Contact({ onFactoryPage = false }: { onFactoryPage?: boolean }) {
  const rows = [
    { icon: Phone, label: "Phone", value: site.contact.phone, href: phoneHref() },
    { icon: WhatsAppIcon, label: "WhatsApp", value: site.contact.phone, href: whatsappPlainHref(), external: true },
    { icon: Mail, label: "Email", value: site.contact.email, href: emailHref() },
    ...(site.social.instagram
      ? [{ icon: AtSign, label: "Instagram", value: "@" + handleFrom(site.social.instagram), href: site.social.instagram, external: true }]
      : []),
    ...(site.social.linkedin
      ? [{ icon: Link2, label: "LinkedIn", value: site.legalName, href: site.social.linkedin, external: true }]
      : []),
  ];

  return (
    <section id="contact" data-nav-theme="light" aria-labelledby="contact-title" className={`${onFactoryPage ? "bg-canvas" : "bg-canvas-2"} py-24 text-fg sm:py-32`}>
      <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5">
          <Overline>{contact.overline}</Overline>
          <h2 id="contact-title" data-reveal="lines" className="heading-lg mt-6">
            {contact.heading}
          </h2>
        </div>

        <div data-reveal="stagger" className="grid gap-10 sm:grid-cols-2 lg:col-span-7">
          <address className="not-italic">
            <Logo className="h-14 w-auto" />
            <p className="mt-3 text-base text-fg-muted">
              <span className="font-semibold text-fg">{site.legalName}</span> · {site.descriptor}
            </p>
            <p className="mt-6 flex items-start gap-3 text-base">
              <MapPin size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
              {addressLine()}
            </p>
            <p className="mt-3 flex items-start gap-3 text-base">
              <Clock size={18} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
              {site.contact.hours}
            </p>
            <a
              href={site.contact.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary mt-8"
            >
              {contact.directionsLabel}
              <ArrowUpRight size={16} aria-hidden="true" />
            </a>
            {!onFactoryPage && (
              <p className="mt-5 text-[15px]">
                <HoverLink href="/garment-factory-palladam-tiruppur" className="text-link">
                  {contact.visitLabel}
                </HoverLink>
              </p>
            )}
          </address>

          <ul className="divide-y divide-line border-y border-line">
            {rows.map(({ icon: Icon, label, value, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? "_blank" : undefined}
                  rel={external ? "noopener noreferrer" : undefined}
                  className="group flex min-h-[72px] items-center gap-4 py-4"
                >
                  <Icon size={18} className="shrink-0 text-accent" aria-hidden="true" />
                  <span className="flex-1">
                    <span className="block text-[11px] font-semibold uppercase tracking-[0.2em] text-fg-muted">{label}</span>
                    <span className="mt-0.5 block break-all text-base">{value}</span>
                  </span>
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="text-fg-muted transition-transform duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Map of the Google Business Profile location; loads only when scrolled near */}
        <div data-reveal="fade" className="lg:col-span-12">
          <div className="overflow-hidden rounded-sm border border-line bg-card">
            <iframe
              src={site.location.mapEmbedUrl}
              title={`Map: ${site.legalName}, ${site.location.city}`}
              loading="lazy"
              referrerPolicy="strict-origin-when-cross-origin"
              className="block aspect-[4/3] w-full sm:aspect-[21/9]"
            />
          </div>
          <a href={site.location.mapsUrl} target="_blank" rel="noopener noreferrer" className="link-underline mt-3 inline-block text-sm text-fg-muted">
            Open {site.legalName} on Google Maps
          </a>
        </div>
      </div>
    </section>
  );
}

/** "https://www.instagram.com/remindmeclothing/" → "remindmeclothing" */
function handleFrom(url: string) {
  return url.replace(/\/+$/, "").split("/").pop() ?? url;
}
