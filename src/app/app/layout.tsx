import Link from "next/link";
import AppNav from "@/components/AppNav";
import { Logo } from "@/components/Art";
import { isAdmin, session } from "@/lib/supabase";
import { signOut } from "@/app/auth/actions";

export const metadata = { title: "App", robots: { index: false } };

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  const { supabase, user } = await session();
  const { data: plan, error } = await supabase.rpc("my_plan");
  return (
    <div className="min-h-screen bg-[#f5f3fb] md:grid md:grid-cols-[240px_1fr]">
      <aside className="bg-[#220d55] p-4 text-white md:sticky md:top-0 md:h-screen">
        <Link href="/app" className="mb-5 block text-sm"><Logo /></Link>
        <AppNav admin={isAdmin(user.email)} />
      </aside>
      <div className="min-w-0">
        <header className="flex flex-wrap items-center justify-end gap-3 border-b bg-white px-5 py-3 text-sm">
          <Link href="/app/billing" className="rounded-full bg-[var(--violet)] px-3 py-1 font-bold capitalize">{plan ?? "basic"} plan</Link>
          <Link href="/help" className="underline">Help</Link>
          <span className="max-w-[14rem] truncate">{user.email}</span>
          <form action={signOut}><button className="ab ab2">Sign out</button></form>
        </header>
        <main className="mx-auto max-w-6xl p-5">
          {error && <p role="alert" className="panel mb-4 border-red-300 text-red-700">The database is not set up. Run supabase/migrations/0001_init.sql in your Supabase SQL editor.</p>}
          {children}
        </main>
      </div>
    </div>
  );
}
