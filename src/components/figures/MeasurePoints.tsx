import GarmentFlat from "@/components/diagrams/GarmentFlat";
import Frame from "@/components/figures/Frame";

/* Lines on /flats/tee.svg (1000 × 1000): where each measurement starts and ends, and where its letter sits. */
const POINTS: { name: string; how: string; line: [number, number, number, number]; at: [number, number] }[] = [
  { name: "Chest", how: "Side to side, 2.5 cm below the armhole. Laid flat, so half of the full chest.", line: [222, 482, 778, 482], at: [500, 482] },
  { name: "Body length", how: "From the highest point of the shoulder straight down to the hem.", line: [672, 104, 672, 930], at: [672, 690] },
  { name: "Shoulder", how: "From one shoulder seam to the other, straight across the back.", line: [215, 24, 785, 24], at: [330, 24] },
  { name: "Sleeve length", how: "From the shoulder seam to the sleeve edge.", line: [172, 118, 22, 346], at: [97, 232] },
  { name: "Sleeve opening", how: "Straight across the sleeve edge, laid flat.", line: [34, 412, 168, 503], at: [101, 458] },
  { name: "Neck width", how: "Between the two points where collar and shoulder meet.", line: [392, 236, 608, 236], at: [500, 236] },
];

/** The measurements a size chart needs, shown on a T-shirt. */
export default function MeasurePoints() {
  return (
    <Frame title="Six measurements every T-shirt size chart needs" caption="Lay the T-shirt flat and measure without stretching it.">
      <div className="mt-6 grid items-center gap-8 sm:grid-cols-2">
        <div data-reveal="draw" className="relative mx-auto aspect-square w-full max-w-[360px] text-fg">
          <GarmentFlat shape="tee" title="T-shirt with six measuring lines, A to F" className="absolute inset-0 h-full w-full opacity-60" />
          <svg viewBox="0 0 1000 1000" aria-hidden="true" className="absolute inset-0 h-full w-full overflow-visible text-accent" fill="none" stroke="currentColor">
            {POINTS.map(({ name, line: [x1, y1, x2, y2], at: [x, y] }, i) => (
              <g key={name}>
                <path data-stroke d={`M${x1} ${y1} L${x2} ${y2}`} strokeWidth="9" />
                <g data-fill>
                  <circle cx={x1} cy={y1} r="11" fill="currentColor" stroke="none" />
                  <circle cx={x2} cy={y2} r="11" fill="currentColor" stroke="none" />
                  <circle cx={x} cy={y} r="32" className="fill-accent" stroke="none" />
                  <text x={x} y={y + 13} textAnchor="middle" fontSize="38" fontWeight="700" className="fill-on-accent" stroke="none">
                    {"ABCDEF"[i]}
                  </text>
                </g>
              </g>
            ))}
          </svg>
        </div>
        <ol className="space-y-3.5">
          {POINTS.map((p, i) => (
            <li key={p.name} className="flex gap-3.5">
              <span aria-hidden="true" className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-bold text-on-accent">
                {"ABCDEF"[i]}
              </span>
              <span className="text-[15px] leading-snug">
                <span className="font-semibold">{p.name}.</span> <span className="text-fg-muted">{p.how}</span>
              </span>
            </li>
          ))}
        </ol>
      </div>
    </Frame>
  );
}
