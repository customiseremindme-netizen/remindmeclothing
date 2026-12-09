"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [
  { href: "/admin", label: "Overview" },
  { href: "/admin/enquiries", label: "Enquiries" },
  { href: "/admin/applications", label: "Applications" },
];

export default function AdminNav() {
  const pathname = usePathname();
  return (
    <nav aria-label="Dashboard" className="no-scrollbar -mx-1 flex overflow-x-auto">
      {LINKS.map((l) => {
        const active = l.href === "/admin" ? pathname === "/admin" : pathname.startsWith(l.href);
        return (
          <Link
            key={l.href}
            href={l.href}
            aria-current={active ? "page" : undefined}
            className={`whitespace-nowrap rounded-full px-3.5 py-2 text-sm transition-colors ${
              active ? "bg-fg text-canvas" : "text-fg-muted hover:bg-canvas-2 hover:text-fg"
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </nav>
  );
}
