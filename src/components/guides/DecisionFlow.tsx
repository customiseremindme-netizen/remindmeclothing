import { ArrowDown, ArrowRight } from "lucide-react";
import { printing } from "@/data/guides";

/** Simple yes/no flowchart for choosing a print method. */
export default function DecisionFlow() {
  const { title, steps, fallback } = printing.decision;
  return (
    <figure className="rounded-sm border border-line bg-card p-5 sm:p-8">
      <figcaption className="text-lg font-semibold tracking-tight">{title}</figcaption>
      <ol data-reveal="stagger" className="mt-8">
        {steps.map((step, i) => (
          <li key={step.question}>
            <div className="grid items-center gap-3 sm:grid-cols-[1fr_auto_auto]">
              <p className="rounded-sm border border-line bg-canvas px-5 py-4 text-[15px] leading-snug">
                <span className="mr-2 font-semibold text-accent">{i + 1}.</span>
                {step.question}
              </p>
              <span className="flex items-center gap-2 pl-5 text-xs font-semibold uppercase tracking-[0.18em] text-fg-muted sm:pl-0">
                Yes <ArrowRight size={14} aria-hidden="true" />
              </span>
              <span className="justify-self-start rounded-full bg-brand-primary px-4 py-2 text-sm font-semibold text-white">
                {step.yes}
              </span>
            </div>
            <span className="flex items-center gap-2 py-3 pl-5 text-xs font-semibold uppercase tracking-[0.18em] text-fg-muted">
              <ArrowDown size={14} aria-hidden="true" /> No
            </span>
          </li>
        ))}
        <li>
          <p className="rounded-sm border border-accent bg-canvas px-5 py-4 text-[15px] font-medium">{fallback}</p>
        </li>
      </ol>
    </figure>
  );
}
