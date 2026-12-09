"use client";

import { useState } from "react";

type Part = { id: string; label: string; detail: string };

/* Where each numbered marker sits on the drawing (200 × 200 space). */
const POINTS: Record<string, [number, number]> = {
  collar: [116, 39],
  tape: [84, 37],
  label: [100, 49],
  shoulder: [140, 36],
  sleeve: [170, 80],
  print: [100, 98],
  side: [148, 128],
  hem: [100, 176],
};

const BODY = "M70 30 L50 38 L20 62 L34 88 L52 78 L52 180 L148 180 L148 78 L166 88 L180 62 L150 38 L130 30 Q100 52 70 30 Z";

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
          <path data-stroke d="M76 33 Q100 47 124 33" strokeWidth={0.9} />
          <path data-stroke d="M80 34 Q100 44 120 34" strokeWidth={0.6} strokeDasharray="1.5 1.5" />
          <path data-stroke d="M30 81 L47 72 M153 72 L170 81" strokeWidth={0.9} />
          <path data-stroke d="M52 172 L148 172" strokeWidth={0.9} />
          <path data-stroke d="M52 78 L52 46 M148 78 L148 46" strokeWidth={0.9} />
          <rect data-fill x="95" y="46" width="10" height="6" rx="1" strokeWidth={0.7} />
          <rect data-fill x="72" y="72" width="56" height="54" rx="2" strokeWidth={0.7} strokeDasharray="3 2" className="text-accent" stroke="currentColor" />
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
