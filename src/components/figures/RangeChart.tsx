import type { CSSProperties } from "react";
import { keepTogether } from "@/lib/inline";

type Props = {
  title: string;
  caption: string;
  axis: { min: number; max: number; ticks: number[] };
  rows: { name: string; range: [number, number]; note: string }[];
  /** Column names of the table view. */
  columns: { name: string; range: string; note: string };
};

/**
 * Range chart: one horizontal bar per row spanning its typical GSM range.
 * Single series → one hue, no legend; values are labelled directly, every bar
 * has a hover tooltip, and a table view is available underneath.
 */
export default function RangeChart({ title, caption, axis, rows, columns }: Props) {
  const span = axis.max - axis.min;
  const pct = (v: number) => ((v - axis.min) / span) * 100;

  return (
    <figure className="rounded-sm border border-line bg-card p-5 sm:p-8">
      <figcaption>
        <span className="block text-lg font-semibold tracking-tight">{title}</span>
        <span className="mt-1 block text-sm text-fg-muted">{caption}</span>
      </figcaption>

      <div data-reveal="bars" className="mt-8" aria-hidden="true">
        {/* Axis + gridlines */}
        <div className="relative ml-[34%] h-5 sm:ml-[26%]">
          {axis.ticks.map((t) => (
            <span
              key={t}
              className="absolute -translate-x-1/2 text-[11px] tabular-nums text-fg-muted"
              style={{ left: `${pct(t)}%` }}
            >
              {t}
            </span>
          ))}
        </div>
        <ul className="relative mt-2 space-y-3">
          {/* gridlines */}
          <li className="pointer-events-none absolute inset-y-0 left-[34%] right-0 sm:left-[26%]" aria-hidden="true">
            {axis.ticks.map((t) => (
              <span key={t} className="absolute inset-y-0 w-px bg-line" style={{ left: `${pct(t)}%` }} />
            ))}
          </li>
          {rows.map(({ name, range: [lo, hi], note }) => {
            // No room after this bar on a phone: its label goes before the bar there.
            const labelFirst = pct(hi) > 72;
            return (
              <li key={name} className="group relative flex items-center">
                <span className="w-[34%] shrink-0 pr-3 text-[13px] font-medium leading-tight sm:w-[26%] sm:text-sm">{keepTogether(name)}</span>
                <span className="relative h-7 flex-1">
                  <span
                    data-bar
                    className="absolute inset-y-1 origin-left rounded-[4px] bg-accent transition-[filter] duration-300 group-hover:brightness-110"
                    style={{ left: `${pct(lo)}%`, width: `${pct(hi) - pct(lo)}%` }}
                  />
                  <span
                    className={`absolute top-1/2 -translate-y-1/2 whitespace-nowrap text-[12px] tabular-nums text-fg-muted ${
                      labelFirst
                        ? "right-[calc(100%-var(--lo))] pr-2 sm:left-[var(--hi)] sm:right-auto sm:pl-2 sm:pr-0"
                        : "left-[var(--hi)] pl-2"
                    }`}
                    style={{ "--lo": `${pct(lo)}%`, "--hi": `${pct(hi)}%` } as CSSProperties}
                  >
                    {lo}–{hi}
                  </span>
                  {/* Hover tooltip: desktop only, where it fits. Phones have the table below. */}
                  <span
                    className="pointer-events-none absolute -top-9 z-10 hidden whitespace-nowrap rounded-sm bg-fg px-2.5 py-1.5 text-[12px] text-canvas opacity-0 shadow-lg transition-opacity duration-200 group-hover:opacity-100 lg:block"
                    style={pct(lo) > 45 ? { right: `${100 - pct(hi)}%` } : { left: `${pct(lo)}%` }}
                  >
                    {name}: {lo}–{hi} GSM · {note}
                  </span>
                </span>
              </li>
            );
          })}
        </ul>
        <p className="ml-[34%] mt-3 text-[11px] uppercase tracking-[0.18em] text-fg-muted sm:ml-[26%]">GSM (grams per m²)</p>
      </div>

      <details className="mt-6 border-t border-line pt-4 text-sm">
        <summary className="cursor-pointer font-semibold text-fg-muted hover:text-fg">View as table</summary>
        <table className="mt-4 w-full text-left">
          <caption className="sr-only">{title}</caption>
          <thead>
            <tr className="border-b border-line text-fg-muted">
              <th scope="col" className="py-2 pr-4 font-medium">{columns.name}</th>
              <th scope="col" className="py-2 pr-4 font-medium">{columns.range}</th>
              <th scope="col" className="py-2 font-medium">{columns.note}</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.name} className="border-b border-line last:border-0">
                <th scope="row" className="py-2 pr-4 font-medium">{r.name}</th>
                <td className="whitespace-nowrap py-2 pr-4 tabular-nums">{r.range[0]}–{r.range[1]}</td>
                <td className="py-2 text-fg-muted">{r.note}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
