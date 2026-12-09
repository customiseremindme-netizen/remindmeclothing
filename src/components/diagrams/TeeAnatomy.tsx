"use client";

import { useState } from "react";
import GarmentFlat from "@/components/diagrams/GarmentFlat";

type Part = { id: string; label: string; detail: string };

/* Where each numbered marker sits on /flats/tee.svg (1000 × 1000 space). */
const POINTS: Record<string, [number, number]> = {
  collar: [612, 130],
  tape: [424, 94],
  label: [500, 38],
  shoulder: [706, 121],
  sleeve: [876, 416],
  print: [500, 410],
  side: [784, 690],
  hem: [500, 921],
};

/* Markers that sit beside their part get a short leader line to it. */
const LEADERS: Record<string, [number, number, number, number]> = {
  label: [500, 64, 500, 104],
};

/** Annotated T-shirt: numbered markers on the drawing match the list beside it. */
export default function TeeAnatomy({ parts }: { parts: Part[] }) {
  const [active, setActive] = useState<string | null>(null);

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
      <div className="lg:col-span-6">
        <div data-reveal="draw" className="relative mx-auto aspect-square w-full max-w-[520px] text-fg">
          <GarmentFlat
            shape="tee"
            title="T-shirt with its main construction parts numbered"
            className="absolute inset-0 h-full w-full"
          />
          <svg
            viewBox="0 0 1000 1000"
            aria-hidden="true"
            className="absolute inset-0 h-full w-full"
            fill="none"
            stroke="currentColor"
            strokeLinecap="round"
          >
            {/* Print area */}
            <rect
              data-fill
              x="360"
              y="262"
              width="280"
              height="296"
              rx="12"
              strokeWidth={4}
              strokeDasharray="16 11"
              className="text-accent"
            />
            {parts.map((part) => {
              const leader = LEADERS[part.id];
              if (!leader) return null;
              const [x1, y1, x2, y2] = leader;
              return (
                <g key={`${part.id}-leader`} data-fill className="text-accent">
                  <path d={`M${x1} ${y1} L${x2} ${y2}`} strokeWidth={4} />
                  <circle cx={x2} cy={y2} r={6} fill="currentColor" stroke="none" />
                </g>
              );
            })}
            {parts.map((part, i) => {
              const [x, y] = POINTS[part.id] ?? [500, 500];
              const on = active === part.id;
              return (
                <g
                  key={part.id}
                  data-fill
                  className="cursor-pointer"
                  onMouseEnter={() => setActive(part.id)}
                  onMouseLeave={() => setActive(null)}
                >
                  <circle cx={x} cy={y} r={on ? 31 : 25} className="fill-accent transition-all duration-300" stroke="none" />
                  <text
                    x={x}
                    y={y + 10}
                    textAnchor="middle"
                    fontSize="29"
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
