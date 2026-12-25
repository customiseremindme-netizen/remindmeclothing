import SiteShell from "@/components/layout/SiteShell";
import PageHero from "@/components/layout/PageHero";
import BigCta from "@/components/sections/BigCta";
import JsonLd from "@/components/JsonLd";
import { FaqList, FaqSchema } from "@/components/content/FaqList";
import LinkCards from "@/components/content/LinkCards";
import PageAside from "@/components/content/PageAside";
import Prose from "@/components/content/Prose";
import Sources, { longDate } from "@/components/content/Sources";
import HoverLink from "@/components/ui/HoverLink";
import { emailHref, site } from "@/config/site";
import { readingMinutes, wordCount } from "@/data/blog";
import { card } from "@/data/pages";
import type { Post } from "@/data/types";
import { Inline } from "@/lib/inline";
import { ogImage } from "@/lib/meta";

/** Layout of a blog article: short answer first, then the details, questions, sources and related pages. */
export default function ArticlePage({ post }: { post: Post }) {
  const path = `/blog/${post.slug}`;
  const url = `${site.url}${path}`;
  const updated = post.updated !== post.published;
  return (
    <SiteShell>
      <PageHero
        overline={post.category.toUpperCase()}
        heading={post.title}
        intro={post.description}
        crumb={post.label}
        path={path}
        trail={[{ label: "Blog", href: "/blog" }]}
        size="text"
      >
        <p className="rise mt-7 flex flex-wrap gap-x-5 gap-y-1 text-sm text-fg-muted">
          <span>By {site.legalName}</span>
          <span>
            <time dateTime={post.published}>{longDate(post.published)}</time>
          </span>
          {updated && (
            <span>
              Updated <time dateTime={post.updated}>{longDate(post.updated)}</time>
            </span>
          )}
          <span>{readingMinutes(post)} min read</span>
        </p>
      </PageHero>

      <section data-nav-theme="light" aria-label={post.label} className="bg-canvas pb-20 pt-14 text-fg sm:pb-28 sm:pt-20">
        <div className="container-x grid gap-14 lg:grid-cols-12 lg:gap-12">
          <article className="min-w-0 lg:col-span-8 xl:col-span-7">
            <div className="mb-14 rounded-sm border-l-2 border-accent bg-card p-6 sm:p-8">
              <p className="eyebrow text-accent">Short answer</p>
              <p className="mt-4 text-lg leading-relaxed sm:text-xl sm:leading-relaxed">
                <Inline text={post.answer} />
              </p>
            </div>
            <Prose blocks={post.body} />
            <h2 className="heading-md mt-16 sm:mt-20">Common questions</h2>
            <div className="mt-7">
              <FaqList items={post.faq} />
            </div>
            <p className="mt-14 text-[15px] leading-relaxed text-fg-muted">
              Published by <span className="font-semibold text-fg">{site.legalName}</span>, a knitted garment manufacturer in{" "}
              <HoverLink href="/garment-factory-palladam-tiruppur" className="text-link">
                Palladam, Tiruppur
              </HoverLink>
              . Found something unclear or out of date?{" "}
              <a href={emailHref()} className="text-link">
                Tell us
              </a>
              , and we&apos;ll correct it.
            </p>
            <Sources items={post.sources} checked={post.updated} />
          </article>
          <PageAside body={post.body} quote="" quoteTitle="Planning an order?" />
        </div>
      </section>

      <section data-nav-theme="light" aria-labelledby="related" className="bg-canvas-2 py-20 text-fg sm:py-24">
        <div className="container-x">
          <h2 id="related" data-reveal="fade" className="heading-md">
            Read Next
          </h2>
          <div className="mt-8">
            <LinkCards cards={post.related.map(card)} columns={post.related.length % 4 ? 3 : 4} />
          </div>
        </div>
      </section>

      <BigCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "BlogPosting",
          "@id": `${url}#article`,
          headline: post.title,
          description: post.description,
          url,
          mainEntityOfPage: url,
          datePublished: post.published,
          dateModified: post.updated,
          author: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.legalName, url: site.url },
          publisher: { "@id": `${site.url}/#organization` },
          image: `${site.url}${"image" in post.cover ? post.cover.image.src : ogImage.url}`,
          articleSection: post.category,
          wordCount: wordCount(post),
          inLanguage: "en-IN",
          isPartOf: { "@id": `${site.url}/blog#blog` },
          ...(post.sources?.length ? { citation: post.sources.map((s) => s.href) } : {}),
        }}
      />
      <FaqSchema items={post.faq} />
    </SiteShell>
  );
}
