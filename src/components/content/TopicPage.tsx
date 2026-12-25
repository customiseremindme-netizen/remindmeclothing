import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import BigCta from "@/components/sections/BigCta";
import JsonLd from "@/components/JsonLd";
import { FaqList, FaqSchema } from "@/components/content/FaqList";
import LinkCards from "@/components/content/LinkCards";
import PageAside, { QuoteButtons } from "@/components/content/PageAside";
import Prose from "@/components/content/Prose";
import Sources from "@/components/content/Sources";
import VisualBlock from "@/components/content/VisualBlock";
import { site } from "@/config/site";
import { card } from "@/data/pages";
import type { Topic } from "@/data/types";

/**
 * Layout of every product and market page: short answer first, key figures, then the details,
 * questions and related pages. The text lives in src/data/topics.
 */
export default function TopicPage({ topic, children }: { topic: Topic; children?: React.ReactNode }) {
  const url = `${site.url}${topic.path}`;
  return (
    <SiteShell>
      <PageHero
        overline={topic.overline}
        heading={topic.heading}
        intro={topic.intro}
        crumb={topic.label}
        path={topic.path}
        trail={topic.trail}
        size="text"
        aside={<VisualBlock visual={topic.visual} title={topic.label} />}
      >
        <div className="rise mt-9">
          <QuoteButtons quote={topic.quote} />
        </div>
      </PageHero>

      <section data-nav-theme="light" aria-label="At a glance" className="bg-canvas pt-14 text-fg sm:pt-20">
        <div className="container-x">
          <dl data-reveal="stagger" className="grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-line bg-line lg:grid-cols-4">
            {topic.glance.map((g) => (
              <div key={g.label} className="bg-canvas p-4 sm:p-6">
                <dt className="text-[13px] text-fg-muted">{g.label}</dt>
                <dd className="mt-1.5 text-base font-semibold leading-snug tracking-tight sm:text-lg">{g.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section data-nav-theme="light" aria-label={topic.label} className="bg-canvas pb-20 pt-14 text-fg sm:pb-28 sm:pt-20">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-8 xl:col-span-7">
            <Prose blocks={topic.body} />
            <Sources items={topic.sources} checked={topic.updated} />
          </div>
          <PageAside body={topic.body} quote={topic.quote} quoteTitle="Have a design or an idea?" />
        </div>
      </section>

      {children}

      <section data-nav-theme="light" aria-labelledby="questions" className="bg-canvas-2 py-20 text-fg sm:py-28">
        <div className="container-x max-w-5xl">
          <h2 id="questions" data-reveal="lines" className="heading-lg">
            Common Questions.
          </h2>
          <div className="mt-10">
            <FaqList items={topic.faq} />
          </div>
        </div>
      </section>

      <section data-nav-theme="light" aria-labelledby="related" className="bg-canvas py-20 text-fg sm:py-24">
        <div className="container-x">
          <h2 id="related" data-reveal="fade" className="heading-md">
            Related Pages
          </h2>
          <div className="mt-8">
            <LinkCards cards={topic.related.map(card)} columns={topic.related.length % 4 ? 3 : 4} />
          </div>
        </div>
      </section>

      <BigCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Service",
          "@id": `${url}#service`,
          name: topic.service,
          serviceType: topic.service,
          description: topic.intro,
          url,
          provider: { "@id": `${site.url}/#organization` },
          areaServed: topic.areaServed,
        }}
      />
      <FaqSchema items={topic.faq} />
    </SiteShell>
  );
}
