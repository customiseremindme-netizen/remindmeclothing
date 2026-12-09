import type { Metadata } from "next";

/* The dashboard is private: never indexed, never cached by search engines. */
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s · Admin · Remind Me" },
  robots: { index: false, follow: false, nocache: true, googleBot: { index: false, follow: false } },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-dvh bg-canvas text-fg">{children}</div>;
}
