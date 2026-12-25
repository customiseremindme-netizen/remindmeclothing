import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import Overline from "@/components/ui/Overline";
import GarmentFlat from "@/components/diagrams/GarmentFlat";
import HoverLink from "@/components/ui/HoverLink";
import { posts } from "@/data/blog";
import { guidePages } from "@/data/guides";

/* A tiny illustration for each guide card. */
function Glyph({ href }: { href: string }) {
  if (href === "/garments") return <GarmentFlat shape="oversized" title="oversized T-shirt" className="h-full w-auto" />;
  const common = { viewBox: "0 0 120 90", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round" as const, className: "h-full w-auto", "aria-hidden": true };
  if (href === "/fabrics")
    return (
      <svg {...common}>
        {[[10, 70], [30, 50], [20, 85], [45, 90], [5, 40]].map(([x, w], i) => (
          <path key={i} data-stroke d={`M${x + 10} ${14 + i * 15} H${x + 10 + w}`} strokeWidth={8} />
        ))}
      </svg>
    );
  if (href === "/printing")
    return (
      <svg {...common}>
        <rect data-stroke x="20" y="12" width="80" height="50" rx="3" />
        <path data-stroke d="M20 28 H100 M34 62 V76 M86 62 V76 M14 76 H106" />
        <circle data-stroke cx="60" cy="45" r="9" />
      </svg>
    );
  return (
    <svg {...common}>
      <path data-stroke d="M10 45 H110" />
      {[15, 40, 65, 90, 110].map((x) => (
        <circle key={x} data-stroke cx={x} cy={45} r={6} />
      ))}
      <path data-stroke d="M15 25 V35 M65 25 V35 M110 55 V65 M40 55 V65" />
    </svg>
  );
}

export default function GuidesTeaser() {
  return (
    <section data-nav-theme="light" aria-labelledby="guides-title" className="bg-canvas-2 py-24 text-fg sm:py-32">
      <div className="container-x">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <Overline>BUYER&apos;S GUIDES</Overline>
            <h2 id="guides-title" data-reveal="lines" className="heading-lg mt-6">
              Everything You Need to Plan an Order.
            </h2>
          </div>
          <p data-reveal="fade" className="max-w-sm text-base leading-relaxed text-fg-muted lg:col-span-4 lg:col-start-9">
            Garment styles, fabrics, print methods, minimum quantities and terms — explained with simple diagrams.
          </p>
        </div>
        <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {guidePages.map((g, i) => (
            <li key={g.href}>
              <Link
                href={g.href}
                className="fill-card group flex h-full flex-col overflow-hidden rounded-sm border border-line bg-card p-6"
              >
                <div data-reveal="draw" data-fill-icon className="grid h-28 place-items-center rounded-sm bg-canvas text-accent transition-colors duration-500 group-hover:bg-white/10">
                  <div className="h-20">
                    <Glyph href={g.href} />
                  </div>
                </div>
                <span data-fill-muted className="mt-6 text-[11px] font-semibold tabular-nums tracking-[0.2em] text-fg-muted">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="mt-2 flex items-start justify-between gap-3 text-xl font-medium tracking-tight">
                  {g.label}
                  <ArrowUpRight data-fill-arrow size={18} aria-hidden="true" className="mt-1 shrink-0 text-accent" />
                </span>
                <span data-fill-muted className="mt-2 text-[15px] leading-relaxed text-fg-muted">{g.blurb}</span>
              </Link>
            </li>
          ))}
        </ul>
        <div className="mt-8 flex flex-col gap-3 border-t border-line pt-6 text-[15px] lg:flex-row lg:items-baseline lg:gap-8">
          <h3 className="eyebrow shrink-0 text-fg-muted">From the blog</h3>
          <ul className="flex flex-wrap gap-x-7 gap-y-2.5">
            {posts.slice(0, 3).map((p) => (
              <li key={p.slug}>
                <HoverLink href={`/blog/${p.slug}`} className="text-link">
                  {p.label}
                </HoverLink>
              </li>
            ))}
            <li>
              <HoverLink href="/blog" className="text-link">
                All articles
              </HoverLink>
            </li>
            <li>
              <HoverLink href="/faq" className="text-link">
                Questions &amp; answers
              </HoverLink>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}
