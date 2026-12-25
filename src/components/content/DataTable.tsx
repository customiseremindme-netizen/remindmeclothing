import { Inline, keepTogether } from "@/lib/inline";

type Props = { caption: string; headers: string[]; rows: string[][] };

/**
 * Comparison table for product, market and blog pages. On phones every row becomes a small card with its
 * column names, so nothing has to be scrolled sideways. (Changing how a table is displayed makes browsers
 * forget it is one, so the roles are spelled out for screen readers.)
 */
export default function DataTable({ caption, headers, rows }: Props) {
  // Two short columns fit a phone as they are.
  const stack = headers.length > 2;
  return (
    <div className="mt-8 overflow-hidden rounded-sm border border-line bg-card">
      <table role="table" className={`w-full text-left text-[15px] ${stack ? "max-sm:block" : ""}`}>
        <caption className="sr-only">{caption}</caption>
        <thead role="rowgroup" className={stack ? "max-sm:sr-only" : ""}>
          <tr role="row" className="border-b border-line bg-canvas-2">
            {headers.map((h, i) => (
              <th
                key={i}
                role="columnheader"
                scope="col"
                className="px-4 py-3.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-fg-muted sm:px-5 sm:text-[12px] sm:tracking-[0.12em]"
              >
                {h ? keepTogether(h) : <span className="sr-only">Point</span>}
              </th>
            ))}
          </tr>
        </thead>
        <tbody role="rowgroup" className={stack ? "max-sm:block" : ""}>
          {rows.map((row) => (
            <tr
              key={row[0]}
              role="row"
              className={`border-b border-line align-top last:border-0 ${stack ? "max-sm:block max-sm:px-4 max-sm:py-4" : ""}`}
            >
              <th
                role="rowheader"
                scope="row"
                className={`font-semibold leading-snug sm:w-[26%] sm:px-5 sm:py-4 ${stack ? "max-sm:block max-sm:pb-1 max-sm:text-base" : "px-4 py-3.5"}`}
              >
                <Inline text={row[0]} />
              </th>
              {row.slice(1).map((cell, i) => (
                <td
                  key={i}
                  role="cell"
                  className={`leading-relaxed text-fg-muted sm:px-5 sm:py-4 ${stack ? "max-sm:block max-sm:pt-1.5" : "px-4 py-3.5"}`}
                >
                  {stack && headers[i + 1] && (
                    <span aria-hidden="true" className="block text-[11px] font-semibold uppercase tracking-[0.1em] sm:hidden">
                      {keepTogether(headers[i + 1])}
                    </span>
                  )}
                  <Inline text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
