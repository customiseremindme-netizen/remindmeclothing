import { Fragment } from "react";
import HoverLink from "@/components/ui/HoverLink";

/** **bold** or [label](address) */
const MARKUP = /\*\*(.+?)\*\*|\[([^\]]+)\]\(([^)\s]+)\)/g;

/** The text without its markup, for search data and /llms.txt. */
export const plainText = (text: string) => text.replace(MARKUP, (_, bold, label) => bold ?? label);

/** "T-shirt", "30–45 days", short pairs such as "Bio-Wash", and "India–UAE" */
const TOGETHER =
  /(\bT-[Ss]hirts?|\d[\d,.]*–\d[\d,.]*(?: (?:GSM|days|cm|months|minutes))?|\b[A-Za-z]{2,6}-[A-Za-z]{2,7}\b(?!-)|\b[A-Z][A-Za-z]+–[A-Z][A-Za-z]+)/;

/** Keeps words such as "T-shirt" and ranges such as "30–45 days" on one line. */
export const keepTogether = (text: string): React.ReactNode[] =>
  text.split(TOGETHER).map((part, i) =>
    i % 2 ? (
      <span key={i} className="whitespace-nowrap">
        {part}
      </span>
    ) : (
      part
    ),
  );

/** Shows text from the data files with its **bold** parts and [links](/page). */
export function Inline({ text }: { text: string }) {
  const parts: React.ReactNode[] = [];
  let end = 0;
  const plain = (from: number, to: number) => parts.push(<Fragment key={`t${from}`}>{keepTogether(text.slice(from, to))}</Fragment>);
  for (const m of text.matchAll(MARKUP)) {
    const [whole, bold, label, href] = m;
    if (m.index > end) plain(end, m.index);
    if (bold) {
      parts.push(
        <strong key={m.index} className="font-semibold text-fg">
          {keepTogether(bold)}
        </strong>,
      );
    } else if (/^https?:/.test(href)) {
      parts.push(
        <a key={m.index} href={href} target="_blank" rel="noopener noreferrer" className="text-link">
          {keepTogether(label)}
        </a>,
      );
    } else {
      parts.push(
        <HoverLink key={m.index} href={href} className="text-link">
          {keepTogether(label)}
        </HoverLink>,
      );
    }
    end = m.index + whole.length;
  }
  if (end < text.length) plain(end, text.length);
  return <>{parts}</>;
}
