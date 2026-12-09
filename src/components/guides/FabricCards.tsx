import Rating from "@/components/ui/Rating";
import { fabrics } from "@/data/guides";

type Key = keyof typeof fabrics.ratingLabels;

export default function FabricCards() {
  const keys = Object.keys(fabrics.ratingLabels) as Key[];
  return (
    <ul data-reveal="dots" className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {fabrics.items.map((f) => (
        <li
          key={f.name}
          className="flex flex-col rounded-sm border border-line bg-card p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent"
        >
          <div className="flex items-baseline justify-between gap-3">
            <h3 className="text-lg font-semibold tracking-tight">{f.name}</h3>
            <span className="shrink-0 text-sm font-medium tabular-nums text-accent">
              {f.gsm[0]}–{f.gsm[1]} <span className="text-fg-muted">GSM</span>
            </span>
          </div>
          <p className="mt-2 text-sm text-fg-muted">{f.composition}</p>
          <p className="mt-4 text-[15px] leading-relaxed">{f.feel}</p>
          <dl className="mt-5 space-y-2.5 border-t border-line pt-5 text-sm">
            {keys.map((k) => (
              <div key={k} className="flex items-center justify-between gap-3">
                <dt className="text-fg-muted">{fabrics.ratingLabels[k]}</dt>
                <dd>
                  <Rating value={f.ratings[k]} label={fabrics.ratingLabels[k]} />
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-auto pt-5 text-sm">
            <span className="text-fg-muted">Best for: </span>
            <span className="font-medium">{f.bestFor}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
