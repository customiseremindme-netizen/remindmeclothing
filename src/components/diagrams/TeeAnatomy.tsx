"use client";

import { useState } from "react";

type Part = { id: string; label: string; detail: string };

/* Where each numbered marker sits on the drawing (200 × 200 space). */
const POINTS: Record<string, [number, number]> = {
  collar: [117, 33],
  tape: [84, 26],
  label: [100, 31],
  shoulder: [137, 28],
  sleeve: [168, 74],
  print: [100, 99],
  side: [144, 132],
  hem: [100, 178],
};

const BODY =
  "M74 24 L52 32 L22 62 L38 80 L56 68 L57 182 Q100 186 143 182 L144 68 L162 80 L178 62 L148 32 L126 24 C120 47 80 47 74 24 Z";

/** Annotated T-shirt: numbered markers on the drawing match the list beside it. */
export default function TeeAnatomy({ parts }: { parts: Part[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-6">
        <svg
          viewBox="0 0 200 200"
          role="img"
          aria-label="Diagram of a T-shirt with its main construction parts numbered"
          className="mx-auto w-full max-w-[520px] text-fg"
          fill="none"
          stroke="currentColor"
          strokeLinecap="round"
          strokeLinejoin="round"
          data-reveal="draw"
        >
          <path data-fill d={BODY} fill="currentColor" fillOpacity={0.05} stroke="none" />
          <path data-stroke d={BODY} strokeWidth={1.2} />
          <path data-stroke d="M74 24 Q100 29 126 24" strokeWidth={0.9} />
          <path data-stroke d="M79 25.5 C84 41 116 41 121 25.5" strokeWidth={0.9} />
          <path data-stroke d="M52 32 Q51 52 56 68 M148 32 Q149 52 144 68" strokeWidth={0.9} />
          <path data-fill d="M25.7 58.7 L41.7 76.7 M174.3 58.7 L158.3 76.7 M57 176 Q100 180 143 176" strokeWidth={0.6} strokeDasharray="2 1.8" />
          <rect data-fill x="95" y="28" width="10" height="6" rx="1" strokeWidth={0.7} />
          <rect data-fill x="72" y="68" width="56" height="58" rx="2" strokeWidth={0.7} strokeDasharray="3 2" className="text-accent" stroke="currentColor" />
          {parts.map((part, i) => {
            const [x, y] = POINTS[part.id] ?? [100, 100];
            const on = active === part.id;
            return (
              <g
                key={part.id}
                data-fill
                className="cursor-pointer"
                onMouseEnter={() => setActive(part.id)}
                onMouseLeave={() => setActive(null)}
              >
                <circle cx={x} cy={y} r={on ? 7 : 5.5} className="fill-accent transition-all duration-300" stroke="none" />
                <text
                  x={x}
                  y={y + 2.3}
                  textAnchor="middle"
                  fontSize="6.5"
                  fontWeight="700"
                  className="fill-on-accent"
                  stroke="none"
                >
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <ol data-reveal="stagger" className="grid gap-x-8 gap-y-1 sm:grid-cols-2 lg:col-span-6">
        {parts.map((part, i) => (
          <li
            key={part.id}
            onMouseEnter={() => setActive(part.id)}
            onMouseLeave={() => setActive(null)}
            className={`flex gap-4 rounded-sm border-b border-line py-4 transition-colors duration-300 ${
              active === part.id ? "text-accent" : ""
            }`}
          >
            <span
              aria-hidden="true"
              className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-accent text-[11px] font-bold text-on-accent"
            >
              {i + 1}
            </span>
            <span>
              <span className="block font-semibold tracking-tight">{part.label}</span>
              <span className="mt-1 block text-[15px] leading-relaxed text-fg-muted">{part.detail}</span>
            </span>
          </li>
        ))}
      </ol>
    </div>
  );
}
