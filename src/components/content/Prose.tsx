import type { Block } from "@/data/types";
import { Inline, keepTogether } from "@/lib/inline";
import { slug } from "@/lib/quote-link";
import DataTable from "@/components/content/DataTable";
import Figure from "@/components/figures/Figure";

/** Address of a heading inside its page (#pick-the-weight-first). */
export const headingId = (block: { text: string; id?: string }) => block.id ?? slug(block.text);

/** Lays out the text blocks of a product, market or blog page. */
export default function Prose({ blocks }: { blocks: Block[] }) {
  return (
    <div className="[&>*:first-child]:mt-0">
      {blocks.map((b, i) => {
        switch (b.type) {
          case "h2":
            return (
              <h2 key={i} id={headingId(b)} lang={b.lang} data-reveal="fade" className="heading-md mt-16 scroll-mt-28 sm:mt-20">
                {keepTogether(b.text)}
              </h2>
            );
          case "h3":
            return (
              <h3 key={i} className="mt-10 text-xl font-medium tracking-tight">
                {b.text}
              </h3>
            );
          case "p":
            return (
              <p key={i} lang={b.lang} className="mt-5 text-[17px] leading-[1.75] text-fg-muted">
                <Inline text={b.text} />
              </p>
            );
          case "ul":
            return (
              <ul key={i} className="mt-6 space-y-3.5">
                {b.items.map((item) => (
                  <li key={item} className="relative pl-7 text-[17px] leading-relaxed text-fg-muted">
                    <span aria-hidden="true" className="absolute left-0 top-[0.8em] h-px w-4 bg-accent" />
                    <Inline text={item} />
                  </li>
                ))}
              </ul>
            );
          case "ol":
            return (
              <ol key={i} className="mt-7 space-y-5">
                {b.items.map((item, n) => (
                  <li key={item} className="relative pl-12 text-[17px] leading-relaxed text-fg-muted">
                    <span
                      aria-hidden="true"
                      className="absolute left-0 top-0 grid h-8 w-8 place-items-center rounded-full border border-accent text-[13px] font-semibold tabular-nums text-accent"
                    >
                      {n + 1}
                    </span>
                    <Inline text={item} />
                  </li>
                ))}
              </ol>
            );
          case "table":
            return <DataTable key={i} {...b} />;
          case "note":
            return (
              <aside key={i} className="mt-9 rounded-sm border border-line border-l-2 border-l-accent bg-card p-5 sm:p-7">
                <p className="font-semibold tracking-tight">{b.title}</p>
                <p className="mt-2 text-base leading-relaxed text-fg-muted">
                  <Inline text={b.text} />
                </p>
              </aside>
            );
          case "figure":
            return <Figure key={i} name={b.name} />;
        }
      })}
    </div>
  );
}
