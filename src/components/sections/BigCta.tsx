import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import { bigCta } from "@/data/content";
import { whatsappHref } from "@/config/site";

export default function BigCta() {
  const wa = whatsappHref();
  const external = wa.startsWith("http");

  return (
    <section
      data-nav-theme="dark"
      aria-labelledby="cta-title"
      className="scheme-dark relative isolate overflow-hidden bg-canvas supports-[overflow:clip]:overflow-clip py-28 text-fg sm:py-36 lg:py-48"
    >
      <div data-parallax="4" className="absolute inset-0 -z-10" style={{ "--drift": 4 } as React.CSSProperties}>
        <div data-parallax-target className="absolute inset-0">
          <Image src={bigCta.image.src} alt="" fill quality={85} sizes="100vw" className="object-cover opacity-40" style={{ objectPosition: bigCta.image.position }} />
        </div>
      </div>
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-canvas via-canvas/80 to-canvas/30" aria-hidden="true" />

      <div className="container-x">
        <p data-reveal="fade" className="font-serif text-2xl italic text-accent sm:text-3xl">
          {bigCta.overline}
        </p>
        <h2
          id="cta-title"
          data-reveal="lines"
          className="mt-6 max-w-[16ch] text-[clamp(2.8rem,8vw,8.5rem)] font-medium leading-[0.95] tracking-[-0.045em]"
        >
          {bigCta.statement}
        </h2>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <p data-reveal="fade" className="max-w-xl text-lg leading-relaxed text-fg/80 lg:col-span-6">
            {bigCta.copy}
          </p>
          <div data-reveal="fade" className="flex flex-col gap-3 sm:flex-row lg:col-span-6 lg:justify-end">
            <Link href={bigCta.primary.href} className="btn btn-primary">
              {bigCta.primary.label}
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
            <a
              href={wa}
              className="btn btn-outline"
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
            >
              <WhatsAppIcon size={16} />
              {bigCta.secondary.label}
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
