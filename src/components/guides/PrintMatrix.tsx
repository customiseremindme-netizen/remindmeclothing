import Rating from "@/components/ui/Rating";
import { printing } from "@/data/guides";

/** Method × criteria comparison. It's a real table, so it reads well for screen readers too. */
export default function PrintMatrix() {
  return (
    <>
      <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-fg-muted lg:hidden" aria-hidden="true">
        Swipe to compare →
      </p>
      <div className="overflow-x-auto overflow-y-hidden rounded-sm border border-line bg-card" role="region" aria-label="Print method comparison" tabIndex={0}>
        <table data-reveal="dots" className="w-full min-w-[760px] text-left text-sm">
          <caption className="sr-only">Comparison of printing and embellishment methods, rated 1 to 5</caption>
          <thead>
            <tr className="border-b border-line">
              <th scope="col" className="sticky left-0 z-10 bg-card px-4 sm:px-5 py-4 font-semibold">Method</th>
              {printing.criteria.map((c) => (
                <th key={c.key} scope="col" className="px-4 py-4 font-medium text-fg-muted">
                  {c.label}
                </th>
              ))}
              <th scope="col" className="px-4 py-4 font-medium text-fg-muted">Fabrics</th>
            </tr>
          </thead>
          <tbody>
            {printing.methods.map((m) => (
              <tr key={m.name} className="border-b border-line bg-card transition-colors last:border-0 hover:bg-canvas-2">
                <th scope="row" className="sticky left-0 z-10 bg-inherit px-4 sm:px-5 py-4 font-semibold">{m.name}</th>
                {printing.criteria.map((c) => (
                  <td key={c.key} className="px-4 py-4">
                    <Rating value={m.ratings[c.key]} label={c.label} />
                  </td>
                ))}
                <td className="px-4 py-4 text-fg-muted">{m.fabrics}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
