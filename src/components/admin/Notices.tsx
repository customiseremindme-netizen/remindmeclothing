import { Database, TriangleAlert } from "lucide-react";

/** Shown when no database is connected yet. */
export function SetupNotice() {
  return (
    <div className="rounded-sm border border-line bg-card p-6 sm:p-8">
      <Database size={28} strokeWidth={1.5} className="text-accent" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-medium tracking-tight">Connect the database to start saving enquiries</h2>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
        Until a free Supabase database is connected, the website&apos;s forms check every field but store nothing, so there is
        nothing to show here yet.
      </p>
      <ol className="mt-5 list-decimal space-y-2 pl-5 text-[15px] leading-relaxed">
        <li>Create a free project at supabase.com.</li>
        <li>
          In its <strong>SQL Editor</strong>, run the script in <code className="text-[13px]">docs/supabase-setup.sql</code>.
        </li>
        <li>
          Add <code className="text-[13px]">SUPABASE_URL</code> and <code className="text-[13px]">SUPABASE_SERVICE_ROLE_KEY</code> in Vercel → Settings
          → Environment Variables, then redeploy.
        </li>
      </ol>
      <p className="mt-5 text-sm text-fg-muted">Full steps: README → “Admin dashboard”.</p>
    </div>
  );
}

/** Shown when the database answered with an error (usually the setup script hasn't been run). */
export function DbError({ error }: { error: unknown }) {
  const message = error instanceof Error ? error.message : String(error);
  return (
    <div role="alert" className="rounded-sm border border-error/40 bg-card p-6 sm:p-8">
      <TriangleAlert size={28} strokeWidth={1.5} className="text-error" aria-hidden="true" />
      <h2 className="mt-4 text-xl font-medium tracking-tight">Couldn&apos;t load data from the database</h2>
      <p className="mt-3 max-w-2xl text-[15px] leading-relaxed text-fg-muted">
        This usually means the setup script hasn&apos;t been run yet, or was run before this update. Run{" "}
        <code className="text-[13px]">docs/supabase-setup.sql</code> in Supabase → SQL Editor (it is safe to run again), then reload this page.
      </p>
      <p className="mt-4 break-words rounded-sm bg-canvas-2 p-3 font-mono text-xs text-fg-muted">{message}</p>
    </div>
  );
}
