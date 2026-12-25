import LinkCards from "@/components/content/LinkCards";
import { guidePages } from "@/data/guides";
import { card } from "@/data/pages";

/** What to read next, at the foot of each guide page: three related pages, then the other guides. */
export default function GuideNext({ current }: { current: (typeof guidePages)[number]["href"] }) {
  const reading = guidePages.find((g) => g.href === current)?.reading ?? [];
  const others = guidePages.filter((g) => g.href !== current).map((g) => g.href);
  return (
    <section data-nav-theme="light" aria-labelledby="more-guides" className="bg-canvas-2 py-20 text-fg sm:py-24">
      <div className="container-x">
        <h2 id="more-guides" data-reveal="fade" className="eyebrow flex items-center gap-3 text-fg-muted">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          Keep reading
        </h2>
        <div className="mt-8">
          <LinkCards cards={[...reading, ...others].map(card)} />
        </div>
      </div>
    </section>
  );
}
