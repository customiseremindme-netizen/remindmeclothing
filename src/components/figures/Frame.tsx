/** Shared frame of the small diagrams: a title, one line of explanation, then the drawing. */
export default function Frame({ title, caption, children }: { title: string; caption?: string; children: React.ReactNode }) {
  return (
    <figure className="rounded-sm border border-line bg-card p-5 sm:p-8">
      <figcaption>
        <span className="block text-lg font-semibold tracking-tight">{title}</span>
        {caption && <span className="mt-1 block text-sm leading-relaxed text-fg-muted">{caption}</span>}
      </figcaption>
      {children}
    </figure>
  );
}
