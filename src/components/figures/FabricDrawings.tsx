import Frame from "@/components/figures/Frame";

/* Everything is drawn from numbers, so the two halves of each comparison share exactly the same fabric. */
const range = (n: number) => Array.from({ length: n }, (_, i) => i);

/** The smooth outside of a knit: a row of V-shaped stitches on a solid band. */
const FACE = range(19).map((i) => `M${12 + i * 15.3} 27 l5.5 9 l5.5 -9`).join(" ");
/** French terry: open loops on the inside. */
const LOOPS = range(12).map((i) => `M${14 + i * 24} 47 C${2 + i * 24} 98 ${42 + i * 24} 98 ${30 + i * 24} 47`);
/** Looks random but is the same on every build: 0 up to 1. */
const scatter = (i: number, seed: number) => {
  const x = Math.sin(i * 12.9898 + seed * 78.233) * 43758.5453;
  return x - Math.floor(x);
};
const at = (n: number) => n.toFixed(1);
/** Fleece: the same loops, brushed until they break into soft hair. */
const HAIR = range(78).map((i) => {
  const sway = (scatter(i, 1) - 0.5) * 11;
  const length = 30 + scatter(i, 2) * 20;
  return `M${at(16 + i * 3.6)} 47 q${at(sway)} ${at(length / 2)} ${at(sway * 1.6)} ${at(length)}`;
}).join(" ");
/** Loose fibres standing up from the surface, before and after bio-washing. */
const fuzz = (count: number, tallest: number) =>
  range(count).map((i) => {
    const lean = (scatter(i, 3) - 0.5) * 14;
    const height = tallest * (0.35 + scatter(i, 4) * 0.65);
    return `M${at(18 + (i * 274) / (count - 1))} 58 q${at(lean / 2)} ${at(-height * 0.7)} ${at(lean)} ${at(-height)}`;
  }).join(" ");

function Band({ y }: { y: number }) {
  return (
    <g transform={`translate(0 ${y})`}>
      <rect x="2" y="18" width="306" height="29" rx="4" strokeWidth="2.5" />
      <path d={FACE} strokeWidth="1.8" className="text-accent" stroke="currentColor" />
    </g>
  );
}

function Panel({ title, text, label, children }: { title: string; text: string; label: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="rounded-sm bg-canvas-2 p-4 sm:p-5">
        <svg viewBox="0 0 310 118" role="img" aria-label={label} fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className="h-auto w-full text-fg">
          {children}
        </svg>
      </div>
      <p className="mt-4 font-semibold tracking-tight">{title}</p>
      <p className="mt-1 text-[15px] leading-relaxed text-fg-muted">{text}</p>
    </div>
  );
}

/** French terry and fleece seen from the side. */
export function TerryFleece() {
  return (
    <Frame title="Seen from the side" caption="The outside is the same smooth knit. The inside makes the difference.">
      <div data-reveal="draw" className="mt-7 grid gap-8 sm:grid-cols-2">
        <Panel
          title="French terry"
          text="Loops stay open on the inside. Air moves through them, so it is cooler and lighter."
          label="Side view of French terry: smooth outside, open loops inside"
        >
          <Band y={0} />
          {LOOPS.map((d) => (
            <path key={d} data-stroke d={d} strokeWidth="2.5" />
          ))}
        </Panel>
        <Panel
          title="Fleece"
          text="The loops are brushed into soft hair that traps warm air. It is warmer, thicker and softer inside."
          label="Side view of fleece: smooth outside, brushed soft hair inside"
        >
          <Band y={0} />
          <path data-fill d={HAIR} strokeWidth="1.7" />
        </Panel>
      </div>
    </Frame>
  );
}

/** What bio-washing does to the surface of a cotton knit. */
export function BioWash() {
  return (
    <Frame title="What bio-wash does" caption="An enzyme bath removes the loose cotton fibres that stand up from the surface.">
      <div data-reveal="draw" className="mt-7 grid gap-8 sm:grid-cols-2">
        <Panel
          title="Before"
          text="Loose fibres stand up. They blur the print and roll into small balls (pilling) after a few washes."
          label="Knit surface before bio-wash, with many loose fibres standing up"
        >
          <path data-fill d={fuzz(62, 34)} strokeWidth="1.6" />
          <Band y={42} />
        </Panel>
        <Panel
          title="After"
          text="The surface is clean. Colours look sharper, prints sit flatter and the fabric feels smoother."
          label="Knit surface after bio-wash, with almost no loose fibres"
        >
          <path data-fill d={fuzz(6, 12)} strokeWidth="1.6" />
          <Band y={42} />
        </Panel>
      </div>
    </Frame>
  );
}
