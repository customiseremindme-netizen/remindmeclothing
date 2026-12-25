"use client";

import Link from "next/link";
import { useState } from "react";

/**
 * A link that loads its page as soon as the pointer or finger comes near, and not before.
 * Used where many links are on screen at once (footer, link cards, article text): loading all of
 * them in advance, as a normal <Link> does, would slow the page down on phones.
 */
export default function HoverLink(props: Omit<React.ComponentProps<typeof Link>, "prefetch">) {
  const [near, setNear] = useState(false);
  const load = () => setNear(true);
  return <Link {...props} prefetch={near ? null : false} onMouseEnter={load} onTouchStart={load} onFocus={load} />;
}
