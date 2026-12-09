"use client";

import { useState } from "react";

type Part = { id: string; label: string; detail: string };

/* Where each numbered marker sits on the drawing (200 × 200 space). */
const POINTS: Record<string, [number, number]> = {
  collar: [120, 41],
  tape: [88, 31],
  label: [100, 36],
  shoulder: [136, 33],
  sleeve: [166, 75],
  print: [100, 97],
  side: [149, 128],
  hem: [100, 170],
};

const BODY =
  "M82 30 L54 36 L19.6 60 L39 88 L51 74 Q51.5 124 52 172 Q100 175 148 172 Q148.5 124 149 74 L161 88 L180.4 60 L146 36 L118 30 C117 39 109 42 100 42 C91 42 83 39 82 30 Z";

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
          <path data-stroke d="M82 30 Q100 34.5 118 30" strokeWidth={0.9} />
          <path data-stroke d="M78 31 C79 43 89 47.5 100 47.5 C111 47.5 121 43 122 31" strokeWidth={0.9} />
          <path data-stroke d="M54 36 Q57.5 57 51 74 M146 36 Q142.5 57 149 74" strokeWidth={0.9} />
          <path data-fill d="M23.7 57.2 L43.1 85.2 M176.3 57.2 L156.9 85.2 M52 166 Q100 169 148 166" strokeWidth={0.6} strokeDasharray="2 1.8" />
          <rect data-fill x="95" y="33.5" width="10" height="5" rx="1" strokeWidth={0.7} />
          <rect data-fill x="70" y="66" width="60" height="62" rx="2" strokeWidth={0.7} strokeDasharray="3 2" className="text-accent" stroke="currentColor" />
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
