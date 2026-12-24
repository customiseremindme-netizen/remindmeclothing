import { printing } from "@/data/guides";

/* Small line icons, one per method (drawn in on scroll). */
const ICONS: Record<string, React.ReactNode> = {
  screen: (
    <>
      <rect data-stroke x="8" y="10" width="32" height="22" rx="2" />
      <path data-stroke d="M8 18 H40 M14 32 V38 M34 32 V38 M6 38 H42" />
      <path data-stroke d="M30 4 L40 14" />
    </>
  ),
  dtf: (
    <>
      <rect data-stroke x="6" y="8" width="20" height="26" rx="2" />
      <path data-stroke d="M26 21 H34 M30 17 L34 21 L30 25" />
      <path data-stroke d="M36 10 H44 V34 H36 Z" />
      <circle data-stroke cx="16" cy="21" r="5" />
    </>
  ),
  dtg: (
    <>
      <rect data-stroke x="6" y="6" width="36" height="12" rx="2" />
      <path data-stroke d="M14 18 V22 M24 18 V24 M34 18 V22" />
      <path data-stroke d="M10 30 H38 V42 H10 Z" />
    </>
  ),
  sublimation: (
    <>
      <path data-stroke d="M8 38 Q14 30 8 22 Q2 14 8 6" />
      <path data-stroke d="M20 38 Q26 30 20 22 Q14 14 20 6" />
      <path data-stroke d="M32 38 Q38 30 32 22 Q26 14 32 6" />
      <path data-stroke d="M4 42 H44" />
    </>
  ),
  embroidery: (
    <>
      <path data-stroke d="M24 4 V20" />
      <circle data-stroke cx="24" cy="24" r="4" />
      <path data-stroke d="M6 36 L12 32 L18 36 L24 32 L30 36 L36 32 L42 36" />
      <path data-stroke d="M6 42 H42" />
    </>
  ),
  puff: (
    <>
      <path data-stroke d="M6 38 H42" />
      <path data-stroke d="M10 38 Q10 22 18 22 Q26 22 26 38" />
      <path data-stroke d="M24 38 Q24 16 33 16 Q42 16 40 38" />
    </>
  ),
  heat: (
    <>
      <path data-stroke d="M8 14 H40 L36 24 H12 Z" />
      <path data-stroke d="M24 4 V14" />
      <path data-stroke d="M8 34 H40 M14 30 V34 M34 30 V34" />
      <path data-stroke d="M16 40 Q18 37 16 34 M24 42 Q26 39 24 36 M32 40 Q34 37 32 34" />
    </>
  ),
  water: (
    <>
      <path data-stroke d="M24 6 Q36 22 36 30 A12 12 0 0 1 12 30 Q12 22 24 6 Z" />
      <path data-stroke d="M18 30 A6 6 0 0 0 24 36" />
    </>
  ),
};

export default function PrintMethods() {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {printing.methods.map((m) => (
        <li
          key={m.name}
          className="group flex flex-col rounded-sm border border-line bg-card p-6 transition-[transform,border-color] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-accent"
        >
          <svg
            data-reveal="draw"
            viewBox="0 0 48 48"
            className="h-12 w-12 text-accent"
            fill="none"
            stroke="currentColor"
            strokeWidth={1.8}
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            {ICONS[m.icon]}
          </svg>
          <h3 className="mt-5 text-lg font-semibold tracking-tight">{m.name}</h3>
          <p className="mb-5 mt-2 text-[15px] leading-relaxed text-fg-muted">{m.summary}</p>
          <p className="mt-auto border-t border-line pt-4 text-sm">
            <span className="text-fg-muted">Best for: </span>
            <span className="font-medium">{m.bestFor}</span>
          </p>
        </li>
      ))}
    </ul>
  );
}
