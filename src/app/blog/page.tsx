import Image from "next/image";
import GarmentFlat from "@/components/diagrams/GarmentFlat";
import JsonLd from "@/components/JsonLd";
import LinkCards from "@/components/content/LinkCards";
import PageHero from "@/components/layout/PageHero";
import SiteShell from "@/components/layout/SiteShell";
import BigCta from "@/components/sections/BigCta";
import HoverLink from "@/components/ui/HoverLink";
import { site } from "@/config/site";
import { blogPage, posts, readingMinutes } from "@/data/blog";
import { card } from "@/data/pages";
import type { Visual } from "@/data/types";
import { keepTogether } from "@/lib/inline";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(blogPage.seo.title, blogPage.seo.description, "/blog");

const REFERENCE = ["/garments", "/fabrics", "/printing", "/moq-terms", "/faq", "/export"];

function Cover({ cover, title }: { cover: Visual; title: string }) {
  const frame = "relative block aspect-[3/2] overflow-hidden rounded-sm";
  if ("image" in cover)
    return (
      <span className={`${frame} img-hover bg-canvas-2`}>
        <Image
          src={cover.image.src}
          alt=""
          fill
          sizes="(min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
          className="photo object-cover"
          style={{ objectPosition: cover.image.position }}
        />
      </span>
    );
  return (
    <span className={`${frame} scheme-dark grid place-items-center bg-canvas text-fg`} aria-hidden="true">
      <GarmentFlat
        shape={cover.shape}
        title={title}
        className="h-[84%] w-auto transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
      />
    </span>
  );
}

export default function BlogPage() {
  return (
    <SiteShell>
      <PageHero overline={blogPage.overline} heading={blogPage.heading} intro={blogPage.intro} crumb="Blog" path="/blog" size="text" />

      <section data-nav-theme="light" aria-label="Articles" className="bg-canvas py-16 text-fg sm:py-24">
        <div className="container-x">
          <ul data-reveal="stagger" className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-8 lg:gap-y-16">
            {posts.map((p) => (
              <li key={p.slug}>
                <article className="group relative">
                  <Cover cover={p.cover} title={p.label} />
                  <p className="mt-5 text-[13px] text-fg-muted">
                    <span className="font-semibold text-accent">{p.category}</span> · {readingMinutes(p)} min read
                  </p>
                  <h2 className="mt-2 text-xl font-medium leading-snug tracking-tight">
                    {/* The link covers the whole card */}
                    <HoverLink href={`/blog/${p.slug}`} className="after:absolute after:inset-0 group-hover:underline group-hover:decoration-accent group-hover:underline-offset-4">
                      {keepTogether(p.title)}
                    </HoverLink>
                  </h2>
                  <p className="mt-2.5 text-[15px] leading-relaxed text-fg-muted">{keepTogether(p.description)}</p>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section data-nav-theme="light" aria-labelledby="reference" className="bg-canvas-2 py-20 text-fg sm:py-24">
        <div className="container-x">
          <h2 id="reference" data-reveal="fade" className="heading-md">
            Look It Up
          </h2>
          <div className="mt-8">
            <LinkCards cards={REFERENCE.map(card)} />
          </div>
        </div>
      </section>

      <BigCta />

      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Blog",
          "@id": `${site.url}/blog#blog`,
          name: `${site.legalName} blog`,
          description: blogPage.seo.description,
          url: `${site.url}/blog`,
          inLanguage: "en-IN",
          publisher: { "@id": `${site.url}/#organization` },
          blogPost: posts.map((p) => ({
            "@type": "BlogPosting",
            "@id": `${site.url}/blog/${p.slug}#article`,
            headline: p.title,
            url: `${site.url}/blog/${p.slug}`,
            datePublished: p.published,
            dateModified: p.updated,
          })),
        }}
      />
    </SiteShell>
  );
}
