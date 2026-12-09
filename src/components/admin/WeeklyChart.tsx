"use client";

import { useState } from "react";

type Week = { label: string; range: string; count: number };

/** Rounds the axis top up to a clean even number (4, 6, 8, 10, 20, 40, 50 …) so the midline is a whole number too. */
function niceMax(n: number) {
  if (n <= 4) return 4;
  if (n <= 10) return Math.ceil(n / 2) * 2;
  const pow = 10 ** Math.floor(Math.log10(n));
  return ([1, 2, 4, 5, 6, 8, 10].find((s) => s * pow >= n) ?? 10) * pow;
}

/**
 * Enquiries per week, one column per week. Columns: ≤24px wide, 4px rounded
 * cap, square at the baseline; hairline grid; value labels only on the
 * latest and the busiest week. Hover/focus shows each week; a table view
 * carries every value.
 */
export default function WeeklyChart({ weeks }: { weeks: Week[] }) {
  const [active, setActive] = useState<number | null>(null);
  const max = niceMax(Math.max(...weeks.map((w) => w.count)));
  const peak = weeks.reduce((best, w, i) => (w.count > weeks[best].count ? i : best), 0);
  const last = weeks.length - 1;
  const total = weeks.reduce((s, w) => s + w.count, 0);

  return (
    <figure className="rounded-sm border border-line bg-card p-5 sm:p-6">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-2">
        <span className="font-medium">Enquiries per week</span>
        <span className="text-sm text-fg-muted">Last 12 weeks · {total} in total</span>
      </figcaption>

      <div className="mt-6 flex gap-3">
        {/* y-axis */}
        <div className="relative w-6 shrink-0 text-right text-xs tabular-nums text-fg-muted" aria-hidden="true" style={{ height: 180 }}>
          {[max, max / 2, 0].map((v, i) => (
            <span key={v} className="absolute right-0 -translate-y-1/2" style={{ top: `${i * 50}%` }}>
              {v}
            </span>
          ))}
        </div>

        <div className="min-w-0 flex-1">
          <div className="relative" style={{ height: 180 }}>
            {/* hairline grid: top, middle, baseline */}
            {[0, 50, 100].map((top) => (
              <div key={top} aria-hidden="true" className="absolute inset-x-0 border-t border-line" style={{ top: `${top}%` }} />
            ))}
            <ul className="absolute inset-0 grid grid-cols-12" role="list" aria-label="Enquiries per week">
              {weeks.map((w, i) => {
                const h = (w.count / max) * 100;
                const labelled = w.count > 0 && (i === last || i === peak);
                const on = active === i;
                return (
                  <li
                    key={w.range}
                    tabIndex={0}
                    aria-label={`${w.range}: ${w.count} ${w.count === 1 ? "enquiry" : "enquiries"}`}
                    onPointerEnter={() => setActive(i)}
                    onPointerLeave={() => setActive((a) => (a === i ? null : a))}
                    onFocus={() => setActive(i)}
                    onBlur={() => setActive((a) => (a === i ? null : a))}
                    className="relative flex h-full cursor-default items-end justify-center outline-none focus-visible:bg-canvas-2"
                  >
                    {labelled && !on && (
                      <span
                        aria-hidden="true"
                        className="absolute text-xs font-semibold tabular-nums"
                        style={{ bottom: `calc(${h}% + 4px)` }}
                      >
                        {w.count}
                      </span>
                    )}
                    <span
                      aria-hidden="true"
                      className={`block w-[min(24px,62%)] rounded-t-[4px] bg-chart transition-opacity ${active !== null && !on ? "opacity-55" : ""}`}
                      style={{ height: `${h}%` }}
                    />
                    {on && (
                      <span
                        role="tooltip"
                        className="pointer-events-none absolute z-10 whitespace-nowrap rounded-sm border border-line bg-canvas px-2.5 py-1.5 text-left shadow-lg"
                        style={{
                          bottom: `calc(${h}% + 8px)`,
                          ...(i < 2 ? { left: 0 } : i > 9 ? { right: 0 } : { left: "50%", transform: "translateX(-50%)" }),
                        }}
                      >
                        <span className="block text-sm font-semibold tabular-nums">
                          {w.count} {w.count === 1 ? "enquiry" : "enquiries"}
                        </span>
                        <span className="block text-xs text-fg-muted">{w.range}</span>
                      </span>
                    )}
                  </li>
                );
              })}
            </ul>
          </div>
          {/* x-axis: every third week on phones, every second on tablets, all on desktop (counted back from the latest).
              Hidden labels keep their grid cell so the visible ones stay under their columns. */}
          <div className="mt-2 grid grid-cols-12 text-[11px] text-fg-muted" aria-hidden="true">
            {weeks.map((w, i) => {
              const back = last - i;
              const show = `${back % 3 === 0 ? "visible" : "invisible"} ${back % 2 === 0 ? "sm:visible" : "sm:invisible"} lg:visible`;
              return (
                <span key={w.range} className={`${show} flex justify-center whitespace-nowrap`}>
                  {w.label}
                </span>
              );
            })}
          </div>
        </div>
      </div>

      <details className="mt-5 text-sm">
        <summary className="cursor-pointer text-fg-muted hover:text-fg">View as table</summary>
        <table className="mt-3 w-full max-w-sm text-left">
          <thead>
            <tr className="border-b border-line text-fg-muted">
              <th scope="col" className="py-1.5 font-medium">
                Week
              </th>
              <th scope="col" className="py-1.5 text-right font-medium">
                Enquiries
              </th>
            </tr>
          </thead>
          <tbody>
            {weeks.map((w) => (
              <tr key={w.range} className="border-b border-line">
                <td className="py-1.5">{w.range}</td>
                <td className="py-1.5 text-right tabular-nums">{w.count}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>
    </figure>
  );
}
