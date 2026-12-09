import { redirect } from "next/navigation";
import Logo from "@/components/ui/Logo";
import { adminSetup } from "@/lib/admin/token";
import { isAdmin } from "@/lib/admin/session";
import LoginForm from "./LoginForm";

export const metadata = { title: "Log in" };

export default async function LoginPage() {
  if (await isAdmin()) redirect("/admin");
  const setup = adminSetup();

  return (
    <main className="grid min-h-dvh place-items-center px-5 py-16">
      <div className="w-full max-w-sm">
        <Logo className="h-10 w-auto" />
        <h1 className="mt-10 text-2xl font-medium tracking-tight">Admin dashboard</h1>
        {setup.ready ? (
          <>
            <p className="mt-2 text-[15px] text-fg-muted">Enquiries and job applications from the website.</p>
            <LoginForm />
          </>
        ) : (
          <div className="mt-6 rounded-sm border border-line bg-card p-5 text-[15px] leading-relaxed">
            <p className="font-semibold">Not set up yet</p>
            <p className="mt-2 text-fg-muted">
              Add these environment variables in Vercel (Project → Settings → Environment Variables), then redeploy:
            </p>
            <ul className="mt-3 list-disc space-y-1 pl-5">
              {setup.missing.map((m) => (
                <li key={m}>
                  <code className="text-[13px]">{m}</code>
                </li>
              ))}
            </ul>
            <p className="mt-3 text-fg-muted">The steps are in the project README, under “Admin dashboard”.</p>
          </div>
        )}
      </div>
    </main>
  );
}
