/**
 * Ranked horizontal bars: name, bar and count per row, all bars on one
 * baseline. One hue; the count sits at the bar's tip. On phones the bar
 * drops under the name.
 */
export default function BarList({
  title,
  note,
  items,
  empty = "Nothing yet.",
}: {
  title: string;
  note?: string;
  items: { name: string; count: number }[];
  empty?: string;
}) {
  const max = Math.max(1, ...items.map((i) => i.count));
  const total = items.reduce((s, i) => s + i.count, 0);
  return (
    <section className="rounded-sm border border-line bg-card p-5 sm:p-6" aria-label={title}>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="font-medium">{title}</h2>
        {note && <span className="text-sm text-fg-muted">{note}</span>}
      </div>
      {total === 0 ? (
        <p className="mt-6 text-sm text-fg-muted">{empty}</p>
      ) : (
        <ul className="mt-5 space-y-3">
          {items.map((item) => (
            <li
              key={item.name}
              className="grid gap-1.5 sm:grid-cols-[minmax(0,11rem)_1fr] sm:items-center sm:gap-4"
              aria-label={`${item.name}: ${item.count}`}
            >
              <span className="truncate text-sm" title={item.name}>
                {item.name}
              </span>
              <span className="flex items-center gap-2" aria-hidden="true">
                {item.count > 0 && (
                  <span className="block h-3 rounded-r-[4px] bg-chart" style={{ width: `${(item.count / max) * 85}%` }} />
                )}
                <span className="text-sm font-semibold tabular-nums">{item.count}</span>
              </span>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
