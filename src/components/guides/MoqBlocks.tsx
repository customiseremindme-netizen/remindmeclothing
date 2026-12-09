import { Plus } from "lucide-react";
import { moq } from "@/data/guides";

export function MoqHighlights() {
  return (
    <ul data-reveal="stagger" className="mt-12 grid gap-px overflow-hidden rounded-sm border border-line bg-line sm:grid-cols-3">
      {moq.highlights.map((h) => (
        <li key={h.label} className="bg-canvas p-6 sm:p-8">
          <p className="text-4xl font-medium tracking-tight sm:text-5xl">
            <span data-counter={h.value} className="tabular-nums">
              {h.value}
            </span>
            <span className="text-2xl text-accent sm:text-3xl">{h.suffix}</span>
          </p>
          <p className="mt-2 text-sm text-fg-muted">{h.label}</p>
        </li>
      ))}
    </ul>
  );
}

export function MoqTable() {
  const { headers, rows } = moq.table;
  return (
    <div className="overflow-x-auto rounded-sm border border-line bg-card" role="region" aria-label="Minimum order quantities" tabIndex={0}>
      <table className="w-full min-w-[560px] text-left text-[15px]">
        <caption className="sr-only">Minimum order quantities by garment</caption>
        <thead>
          <tr className="border-b border-line bg-canvas-2">
            {headers.map((h) => (
              <th key={h} scope="col" className="px-5 py-4 text-[12px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody data-reveal="stagger">
          {rows.map(([garment, ...cells]) => (
            <tr key={garment} className="border-b border-line transition-colors last:border-0 hover:bg-canvas-2">
              <th scope="row" className="px-5 py-4 font-semibold">{garment}</th>
              {cells.map((c, i) => (
                <td key={i} className={`px-5 py-4 tabular-nums ${i === 0 ? "font-medium text-accent" : "text-fg-muted"}`}>
                  {c}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function OrderTimeline() {
  const { title, steps } = moq.timeline;
  return (
    <figure>
      <figcaption className="text-2xl font-medium tracking-tight">{title}</figcaption>
      <ol className="relative mt-10">
        <span className="absolute bottom-2 left-[15px] top-2 w-px bg-line" aria-hidden="true" />
        <span data-progress-line className="absolute bottom-2 left-[15px] top-2 w-px origin-top bg-accent" aria-hidden="true" />
        {steps.map((s, i) => (
          <li key={s.title} data-reveal="fade" className="relative grid gap-2 pb-10 pl-14 last:pb-0 sm:grid-cols-[1fr_auto] sm:gap-8">
            <span
              aria-hidden="true"
              className="absolute left-0 top-0 grid h-[31px] w-[31px] place-items-center rounded-full border border-accent bg-canvas text-[12px] font-semibold text-accent"
            >
              {i + 1}
            </span>
            <div>
              <h3 className="text-lg font-semibold tracking-tight">{s.title}</h3>
              <p className="mt-1.5 max-w-xl text-[15px] leading-relaxed text-fg-muted">{s.detail}</p>
            </div>
            <span className="self-start justify-self-start rounded-full bg-canvas-2 px-3 py-1 text-sm font-medium tabular-nums">
              {s.time}
            </span>
          </li>
        ))}
      </ol>
    </figure>
  );
}

export function TermsList() {
  const { title, intro, items } = moq.terms;
  return (
    <div>
      <h2 id="terms" className="heading-md scroll-mt-28">{title}</h2>
      <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-fg-muted">{intro}</p>
      <div data-reveal="stagger" className="mt-8 border-t border-line">
        {items.map((t, i) => (
          <details key={t.title} className="group border-b border-line" open={i === 0}>
            <summary className="flex min-h-[60px] cursor-pointer list-none items-center justify-between gap-4 py-4 text-lg font-medium tracking-tight [&::-webkit-details-marker]:hidden">
              <span>
                <span className="mr-3 text-sm tabular-nums text-accent">{String(i + 1).padStart(2, "0")}</span>
                {t.title}
              </span>
              <Plus size={18} aria-hidden="true" className="shrink-0 transition-transform duration-500 group-open:rotate-45" />
            </summary>
            <p className="max-w-3xl pb-6 pl-9 text-[15px] leading-relaxed text-fg-muted">{t.body}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
