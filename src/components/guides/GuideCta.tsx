import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guidePages } from "@/data/guides";

/** "Keep reading" links to the other guides, shown at the foot of each guide page. */
export default function GuideNext({ current }: { current: string }) {
  const others = guidePages.filter((g) => g.href !== current);
  return (
    <section data-nav-theme="light" aria-labelledby="more-guides" className="bg-canvas-2 py-20 text-fg sm:py-24">
      <div className="container-x">
        <h2 id="more-guides" data-reveal="fade" className="eyebrow flex items-center gap-3 text-fg-muted">
          <span className="h-px w-8 bg-accent" aria-hidden="true" />
          More guides
        </h2>
        <ul data-reveal="stagger" className="mt-8 grid gap-4 sm:grid-cols-3">
          {others.map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="group flex h-full flex-col justify-between gap-8 rounded-sm border border-line bg-card p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent"
              >
                <span>
                  <span className="block text-xl font-medium tracking-tight">{g.label}</span>
                  <span className="mt-2 block text-[15px] leading-relaxed text-fg-muted">{g.blurb}</span>
                </span>
                <ArrowRight size={18} aria-hidden="true" className="text-accent transition-transform duration-500 group-hover:translate-x-1" />
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
