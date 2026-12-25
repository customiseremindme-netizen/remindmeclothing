import Frame from "@/components/figures/Frame";
import { site } from "@/config/site";

/* ---------- How 100 pieces of one colour can be split into sizes ---------- */

const SPLIT: [size: string, pieces: number][] = [
  ["S", 15],
  ["M", 30],
  ["L", 30],
  ["XL", 18],
  ["XXL", 7],
];

export function SizeSplit() {
  const most = Math.max(...SPLIT.map(([, n]) => n));
  return (
    <Frame title="One colour, 100 pieces, five sizes" caption="A common starting split for adult unisex T-shirts. Use your own sales figures as soon as you have them.">
      <ul data-reveal="bars" className="mt-7 space-y-2.5">
        {SPLIT.map(([size, n]) => (
          <li key={size} className="flex items-center gap-3 sm:gap-4">
            <span className="w-10 shrink-0 text-sm font-semibold">{size}</span>
            <span className="relative h-7 flex-1" aria-hidden="true">
              <span data-bar className="absolute inset-y-0 left-0 origin-left rounded-[4px] bg-accent" style={{ width: `${(n / most) * 100}%` }} />
            </span>
            <span className="w-14 shrink-0 text-right text-sm tabular-nums text-fg-muted">{n} pcs</span>
          </li>
        ))}
      </ul>
    </Frame>
  );
}

/* ---------- School uniforms: a calendar that works back from June ---------- */

const PLAN = [
  { when: "January", what: "Choose the styles and collect a size list for each class." },
  { when: "February", what: "Sample made (7–10 days), tried on, corrected and approved." },
  { when: "March", what: "Order confirmed with final quantities and the advance." },
  { when: "April to mid-May", what: "Bulk production, 30–45 days." },
  { when: "Late May", what: "Delivery, handing out and swapping sizes that don't fit." },
  { when: "June", what: "School reopens with everyone in uniform." },
];

export function SchoolPlan() {
  return (
    <Frame title="Working back from a June reopening" caption="If your term starts in April, move every step two months earlier.">
      <ol className="relative mt-8">
        <span className="absolute bottom-3 left-[7px] top-2 w-px bg-line" aria-hidden="true" />
        <span data-progress-line className="absolute bottom-3 left-[7px] top-2 w-px origin-top bg-accent" aria-hidden="true" />
        {PLAN.map((step, i) => (
          <li key={step.when} className="relative grid gap-0.5 pb-6 pl-9 last:pb-0 sm:grid-cols-[10rem_1fr] sm:gap-6">
            {/* The line ends at the last dot, however many lines of text follow */}
            {i === PLAN.length - 1 && <span aria-hidden="true" className="absolute bottom-0 left-0 top-4 w-4 bg-card" />}
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-accent ${i === PLAN.length - 1 ? "bg-accent" : "bg-card"}`}
            />
            <span className="font-semibold tracking-tight">{step.when}</span>
            <span className="text-[15px] leading-relaxed text-fg-muted">{step.what}</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}

/* ---------- Who pays for which part of the journey ---------- */

const LEGS = ["Factory", "Port in India", "Ship or flight", "Duty and tax", "Your door"];
const TERMS = [
  { code: "EXW", name: "Ex-factory", legs: 1, note: "You or your forwarder collect from the factory. Our quotes start here." },
  { code: "FOB", name: "Free on board", legs: 2, note: "The seller clears Indian customs and loads the ship. You pay the freight." },
  { code: "CIF", name: "Cost, insurance and freight", legs: 3, note: "The seller also pays freight and basic insurance to your port." },
  { code: "DDP", name: "Delivered duty paid", legs: 5, note: "The seller pays everything to your door, duty and tax included." },
];

export function ShippingTerms() {
  return (
    <Frame title="Who pays for which part of the journey" caption="Blue or yellow: paid by the seller. Empty: paid by you.">
      <div className="mt-7">
        <div aria-hidden="true" className="grid grid-cols-5 gap-1 text-center text-[10px] font-medium leading-tight text-fg-muted sm:text-[12px]">
          {LEGS.map((leg) => (
            <span key={leg} className="flex items-end justify-center pb-1">
              {leg}
            </span>
          ))}
        </div>
        <ul data-reveal="bars" className="space-y-5">
          {TERMS.map((t) => (
            <li key={t.code}>
              <span aria-hidden="true" className="relative grid h-6 grid-cols-5 gap-1">
                {LEGS.map((leg) => (
                  <span key={leg} className="rounded-[3px] border border-line bg-canvas-2" />
                ))}
                <span data-bar className="absolute inset-y-0 left-0 origin-left rounded-[3px] bg-accent" style={{ width: `calc(${t.legs * 20}% - ${t.legs === 5 ? 0 : 2}px)` }} />
              </span>
              <p className="mt-2 text-[15px] leading-snug">
                <span className="font-semibold">
                  {t.code} ({t.name}).
                </span>{" "}
                <span className="text-fg-muted">{t.note}</span>
              </p>
            </li>
          ))}
        </ul>
      </div>
    </Frame>
  );
}

/* ---------- Where the factory is ---------- */

const STOPS = [
  { name: "Coimbatore International Airport", note: "about 20 km west, in a straight line" },
  { name: site.legalName, note: "Semmipalayam, Samigoundanpalayam", here: true },
  { name: "Palladam town", note: "about 6 km east" },
  { name: "Tiruppur city", note: "about 15 km beyond Palladam" },
];

export function Route() {
  return (
    <Frame title="From the airport to Tiruppur, with us in between" caption="A simple sketch, not to scale. Use the map or Google Maps for directions.">
      <ol className="relative mt-8 grid gap-6 sm:grid-cols-4 sm:gap-4">
        <span aria-hidden="true" className="absolute bottom-6 left-[8px] top-2 w-px bg-line sm:bottom-auto sm:left-2 sm:right-[20%] sm:top-[8px] sm:h-px sm:w-auto" />
        {STOPS.map((s) => (
          <li key={s.name} className="relative pl-9 sm:pl-0 sm:pt-9">
            <span
              aria-hidden="true"
              className={`absolute left-0 top-1 rounded-full border-2 border-accent sm:top-0 ${s.here ? "h-[17px] w-[17px] bg-accent ring-4 ring-accent/25" : "h-[17px] w-[17px] bg-card"}`}
            />
            <span className="block font-semibold leading-snug tracking-tight">{s.name}</span>
            <span className="mt-1 block text-sm leading-snug text-fg-muted">{s.note}</span>
          </li>
        ))}
      </ol>
    </Frame>
  );
}
