import { FaqList, FaqSchema } from "@/components/content/FaqList";
import { QuoteButtons } from "@/components/content/PageAside";
import PageHero from "@/components/layout/PageHero";
import SiteShell from "@/components/layout/SiteShell";
import BigCta from "@/components/sections/BigCta";
import { posts } from "@/data/blog";
import { faqPage } from "@/data/faq-page";
import { faq } from "@/data/guides";
import { topics } from "@/data/topics";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(faqPage.seo.title, faqPage.seo.description, "/faq");

/** Search data names each question on one page only: leave out any that another page already answers. */
const elsewhere = new Set([...faq.items, ...topics.flatMap((t) => t.faq), ...posts.flatMap((p) => p.faq)].map((f) => f.q));
const own = faqPage.groups.flatMap((g) => g.items).filter((f) => !elsewhere.has(f.q));

export default function FaqPage() {
  return (
    <SiteShell>
      <PageHero overline={faqPage.overline} heading={faqPage.heading} intro={faqPage.intro} crumb="Questions & answers" path="/faq" size="text">
        <div className="rise mt-9">
          <QuoteButtons quote="" />
        </div>
      </PageHero>

      <section data-nav-theme="light" aria-label="Questions by subject" className="bg-canvas py-16 text-fg sm:py-24">
        <div className="container-x grid gap-12 lg:grid-cols-12">
          <nav aria-label="Subjects" className="lg:sticky lg:top-28 lg:col-span-4 lg:self-start">
            <p className="eyebrow text-fg-muted">Subjects</p>
            <ul className="mt-4 flex flex-wrap gap-2 lg:block lg:border-l lg:border-line">
              {faqPage.groups.map((g) => (
                <li key={g.id}>
                  <a
                    href={`#${g.id}`}
                    className="block rounded-full border border-line px-4 py-2 text-[15px] leading-snug text-fg-muted transition-colors hover:border-accent hover:text-fg lg:-ml-px lg:rounded-none lg:border-0 lg:border-l lg:border-transparent lg:py-1.5"
                  >
                    {g.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="min-w-0 space-y-16 sm:space-y-20 lg:col-span-8">
            {faqPage.groups.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`${g.id}-title`} className="scroll-mt-28">
                <h2 id={`${g.id}-title`} data-reveal="fade" className="heading-md">
                  {g.title}
                </h2>
                <div className="mt-7">
                  <FaqList items={g.items} />
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>

      <BigCta />
      <FaqSchema items={own} />
    </SiteShell>
  );
}
