import GarmentFlat from "@/components/diagrams/GarmentFlat";
import { garments } from "@/data/guides";

export default function GarmentGrid() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {garments.items.map((g) => (
        <li key={g.name} className="group flex flex-col rounded-sm border border-line bg-card p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent sm:p-7">
          <div data-reveal="draw" className="relative grid aspect-[5/4] place-items-center rounded-sm bg-canvas-2">
            <GarmentFlat
              shape={g.shape}
              title={g.name}
              className="h-[78%] w-auto text-fg transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
            />
            <span className="absolute left-3 top-3 rounded-full bg-card px-2.5 py-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
              {g.category}
            </span>
          </div>
          <h3 className="mt-6 text-xl font-medium tracking-tight">{g.name}</h3>
          <p className="mt-2 text-[15px] leading-relaxed text-fg-muted">{g.note}</p>
          <dl className="mt-5 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-fg-muted">Fabrics</dt>
              <dd className="flex flex-wrap gap-1.5">
                {g.fabrics.map((f) => (
                  <span key={f} className="rounded-full border border-line px-2.5 py-0.5">
                    {f}
                  </span>
                ))}
              </dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-fg-muted">Weight</dt>
              <dd className="font-medium tabular-nums">{g.gsm} GSM</dd>
            </div>
            <div className="flex gap-3">
              <dt className="w-20 shrink-0 text-fg-muted">Finishes</dt>
              <dd>{g.finishes.join(" · ")}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>
  );
}
