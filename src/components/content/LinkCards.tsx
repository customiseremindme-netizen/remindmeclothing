import { ArrowRight } from "lucide-react";
import HoverLink from "@/components/ui/HoverLink";
import type { PageCard } from "@/data/pages";
import { keepTogether } from "@/lib/inline";

/** A row of cards that lead to other pages. */
export default function LinkCards({ cards, columns = 3 }: { cards: PageCard[]; columns?: 3 | 4 }) {
  return (
    <ul data-reveal="stagger" className={`grid gap-4 sm:grid-cols-2 ${columns === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {cards.map((c) => (
        <li key={c.href}>
          <HoverLink href={c.href} className="fill-card group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-card p-6">
            <span data-fill-muted className="text-[11px] font-semibold uppercase tracking-[0.16em] text-fg-muted">
              {c.kind}
            </span>
            <span className="mt-2.5 flex items-start justify-between gap-3 text-lg font-medium leading-snug tracking-tight">
              <span>{keepTogether(c.label)}</span>
              <ArrowRight data-fill-arrow size={17} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
            </span>
            <span data-fill-muted className="mt-2 text-[15px] leading-relaxed text-fg-muted">
              {keepTogether(c.blurb)}
            </span>
          </HoverLink>
        </li>
      ))}
    </ul>
  );
}
