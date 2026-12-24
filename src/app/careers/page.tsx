import { ArrowRight, Briefcase, Check, Globe2, Mail, MapPin } from "lucide-react";
import WhatsAppIcon from "@/components/ui/WhatsAppIcon";
import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import Overline from "@/components/ui/Overline";
import { careers } from "@/data/careers";
import { site, whatsappHref } from "@/config/site";
import { pageMeta } from "@/lib/meta";
import JsonLd from "@/components/JsonLd";
import ApplyForm from "@/components/sections/ApplyForm";
import { isStorageConfigured } from "@/lib/supabase";

export const metadata = pageMeta(
  "Careers — Overseas Sales Associate",
  "Join Remind Me, a knitted garment manufacturer in Tiruppur, as an Overseas Sales Associate representing us to clothing brands and buyers in your country.",
  "/careers",
);

const mailto = (subject: string) => `mailto:${site.contact.email}?subject=${encodeURIComponent(subject)}`;

function List({ title, items }: { title: string; items: string[] }) {
  return (
    <div>
      <h4 className="eyebrow text-fg-muted">{title}</h4>
      <ul className="mt-4 space-y-3">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-[15px] leading-relaxed">
            <Check size={16} className="mt-1 shrink-0 text-accent" aria-hidden="true" />
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function CareersPage() {
  const roles = careers.roles.filter((r) => r.open);
  const wa = whatsappHref();
  const waExternal = wa.startsWith("http");
  /* Online applications need the database (see README → Admin dashboard). */
  const online = isStorageConfigured();
  const apply = online ? careers.apply : { ...careers.apply, ...careers.apply.offline };

  return (
    <SiteShell>
      <PageHero overline={careers.overline} heading={careers.heading} intro={careers.intro} crumb="Careers" path="/careers" />

      <section data-nav-theme="light" aria-labelledby="why-title" className="bg-canvas py-20 text-fg sm:py-24">
        <h2 id="why-title" className="sr-only">
          Why Join Us
        </h2>
        <ul data-reveal="stagger" className="container-x grid gap-5 sm:grid-cols-3">
          {careers.why.map((w, i) => (
            <li key={w.title} className="rounded-sm border border-line bg-card p-6 sm:p-8">
              <span className="font-serif text-4xl italic leading-none text-accent" aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <h3 className="mt-6 text-xl font-medium tracking-tight">{w.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{w.copy}</p>
            </li>
          ))}
        </ul>
      </section>

      <section data-nav-theme="light" aria-labelledby="openings-title" className="bg-canvas-2 py-20 text-fg sm:py-28">
        <div className="container-x">
          <Overline>OPEN POSITIONS</Overline>
          <h2 id="openings-title" data-reveal="lines" className="heading-lg mt-6">
            {roles.length} Open {roles.length === 1 ? "Role" : "Roles"}
          </h2>

          <div className="mt-12 space-y-8">
            {roles.map((role) => (
              <article
                key={role.slug}
                id={role.slug}
                data-reveal="fade"
                className="scroll-mt-28 rounded-sm border border-line bg-card p-6 sm:p-10"
              >
                <div className="flex flex-col gap-6 border-b border-line pb-8 lg:flex-row lg:items-start lg:justify-between">
                  <div className="max-w-3xl">
                    <h3 className="heading-md">{role.title}</h3>
                    <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-sm text-fg-muted">
                      <li className="flex items-center gap-2">
                        <Globe2 size={15} className="shrink-0 text-accent" aria-hidden="true" />
                        {role.location}
                      </li>
                      <li className="flex items-center gap-2">
                        <Briefcase size={15} className="shrink-0 text-accent" aria-hidden="true" />
                        {role.type}
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin size={15} className="shrink-0 text-accent" aria-hidden="true" />
                        Reports to {site.location.area} HQ
                      </li>
                    </ul>
                    <p className="mt-6 text-base leading-relaxed sm:text-[17px]">{role.summary}</p>
                  </div>
                  <a href={online ? "#apply" : mailto(`Application – ${role.title}`)} className="btn btn-primary shrink-0 self-start">
                    Apply now
                    <ArrowRight size={16} aria-hidden="true" />
                  </a>
                </div>
                <div className="mt-8 grid gap-10 lg:grid-cols-3">
                  <List title="What you'll do" items={role.responsibilities} />
                  <List title="What we're looking for" items={role.requirements} />
                  <List title="What we offer" items={role.offer} />
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="apply"
        data-nav-theme="dark"
        aria-labelledby="apply-title"
        className="scheme-dark grain relative scroll-mt-20 bg-canvas py-20 text-fg sm:py-28"
      >
        <div className="container-x relative grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="apply-title" data-reveal="lines" className="heading-lg">
              {apply.heading}
            </h2>
            <p data-reveal="fade" className="mt-6 max-w-md text-base leading-relaxed text-fg-muted">
              {apply.note}
            </p>
            <ol data-reveal="stagger" className="mt-10 space-y-5">
              {apply.steps.map((s, i) => (
                <li key={s} className="flex gap-4 text-[17px] leading-relaxed">
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-accent text-sm font-bold text-on-accent" aria-hidden="true">
                    {i + 1}
                  </span>
                  {s}
                </li>
              ))}
            </ol>
          </div>
          <div className="lg:col-span-7 lg:col-start-6 xl:col-span-6 xl:col-start-7">
            {online && <ApplyForm />}
            {online && <p className="mt-10 text-sm text-fg-muted">{careers.apply.altPrompt}</p>}
            <div data-reveal="fade" className={`${online ? "mt-4" : ""} flex flex-col gap-3 sm:flex-row`}>
              <a href={mailto("Careers – General application")} className={`btn ${online ? "btn-outline" : "btn-primary"}`}>
                <Mail size={16} aria-hidden="true" />
                {site.contact.email}
              </a>
              <a
                href={wa}
                target={waExternal ? "_blank" : undefined}
                rel={waExternal ? "noopener noreferrer" : undefined}
                className="btn btn-outline"
              >
                <WhatsAppIcon size={16} />
                WhatsApp us
              </a>
            </div>
          </div>
        </div>
      </section>
      {roles.map((role) => (
        <JsonLd
          key={role.slug}
          data={{
            "@context": "https://schema.org",
            "@type": "JobPosting",
            title: role.title,
            description: `<p>${role.summary}</p><p><strong>Responsibilities:</strong></p><ul>${role.responsibilities.map((r) => `<li>${r}</li>`).join("")}</ul><p><strong>Requirements:</strong></p><ul>${role.requirements.map((r) => `<li>${r}</li>`).join("")}</ul>`,
            datePosted: role.datePosted,
            employmentType: ["FULL_TIME", "PART_TIME", "CONTRACTOR"],
            jobLocationType: "TELECOMMUTE",
            applicantLocationRequirements: role.countries.map((c) => ({ "@type": "Country", name: c })),
            hiringOrganization: { "@type": "Organization", name: site.legalName, sameAs: site.url, logo: `${site.url}/brand/remindme-icon-512.png` },
            directApply: online,
          }}
        />
      ))}
    </SiteShell>
  );
}
