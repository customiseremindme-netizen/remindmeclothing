import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import Logo from "@/components/ui/Logo";
import AdminNav from "@/components/admin/AdminNav";
import { requireAdmin } from "@/lib/admin/session";
import { logout } from "../actions";

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  await requireAdmin();
  return (
    <>
      <header className="sticky top-0 z-30 border-b border-line bg-canvas/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center gap-x-6 gap-y-2 px-5 py-3">
          <Link href="/admin" className="flex items-center gap-3" aria-label="Dashboard overview">
            <Logo className="h-7 w-auto" />
            <span className="rounded-full border border-line px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-fg-muted">
              Admin
            </span>
          </Link>
          <div className="order-3 w-full sm:order-none sm:w-auto sm:flex-1">
            <AdminNav />
          </div>
          <div className="ml-auto flex items-center gap-1">
            <a href="/" target="_blank" rel="noopener" className="hidden items-center gap-1.5 rounded-full px-3 py-2 text-sm text-fg-muted hover:text-fg sm:flex">
              View site <ExternalLink size={14} aria-hidden="true" />
            </a>
            <form action={logout}>
              <button type="submit" className="flex items-center gap-1.5 rounded-full px-3 py-2 text-sm text-fg-muted hover:bg-canvas-2 hover:text-fg">
                <LogOut size={15} aria-hidden="true" /> Log out
              </button>
            </form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-6xl px-5 py-8 sm:py-10">{children}</main>
    </>
  );
}
