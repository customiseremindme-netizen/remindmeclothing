import type { Source } from "@/data/types";

/** "2026-12-25" → "December 2026" or "25 December 2026" */
export const longDate = (iso: string, day = true) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    ...(day ? { day: "numeric" } : {}),
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

/** Where the figures on a page come from, and when they were last checked. */
export default function Sources({ items, checked }: { items?: Source[]; checked: string }) {
  if (!items?.length) return null;
  return (
    <div className="mt-16 border-t border-line pt-7 text-sm leading-relaxed text-fg-muted">
      <h2 className="font-semibold text-fg">Sources, checked in {longDate(checked, false)}</h2>
      <ul className="mt-3 space-y-1.5">
        {items.map((s) => (
          <li key={s.href}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" className="text-link font-normal">
              {s.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
