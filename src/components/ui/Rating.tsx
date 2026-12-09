/** 1–5 rating shown as dots, with the number available to screen readers. */
export default function Rating({ value, max = 5, label }: { value: number; max?: number; label?: string }) {
  return (
    <span className="inline-flex items-center gap-1" role="img" aria-label={`${label ? label + ": " : ""}${value} out of ${max}`}>
      {Array.from({ length: max }, (_, i) =>
        i < value ? (
          <span key={i} data-dot-on className="h-2.5 w-2.5 rounded-full bg-accent" />
        ) : (
          <span key={i} className="h-2.5 w-2.5 rounded-full border border-fg/25" />
        ),
      )}
    </span>
  );
}
