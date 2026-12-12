import Link from "next/link";
import { session } from "@/lib/supabase";
import { summarise } from "@/lib/stats";
import { ScoreChart, Stat } from "@/components/Charts";
import { LIMITS, type PlanId } from "@/lib/plans";
import { acceptInvite } from "./actions";

export default async function Overview() {
  const { supabase } = await session();
  const [emails, usage, plan, invites] = await Promise.all([
    supabase.from("emails").select("id,subject,score,outcome,created_at,report").order("created_at", { ascending: false }).limit(500),
    supabase.from("usage").select("kind,count").eq("period", new Date().toISOString().slice(0, 7)),
    supabase.rpc("my_plan"),
    supabase.rpc("my_invites"),
  ]);
  const rows = emails.data ?? [];
  const s = summarise(rows);
  const limits = LIMITS[(plan.data ?? "basic") as PlanId];
  const used = Object.fromEntries((usage.data ?? []).map((u) => [u.kind, u.count]));
  return (
    <div className="grid gap-5">
      <div className="flex flex-wrap items-center justify-between gap-3"><h1 className="text-3xl">Overview</h1><Link href="/app/coach" className="ab">Score a new email</Link></div>
      {(invites.data as { id: string; team: string }[] | null)?.map((i) => (
        <form key={i.id} action={acceptInvite} className="panel flex flex-wrap items-center justify-between gap-3 bg-[var(--violet)]"><span>You are invited to join <b>{i.team}</b>.</span><input type="hidden" name="id" value={i.id} /><button className="ab">Join team</button></form>
      ))}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Stat label="Saved emails" value={s.total} />
        <Stat label="Average score" value={s.total ? s.avg : "–"} />
        <Stat label="Marked sent" value={s.sent} />
        <Stat label="Reply rate" value={s.replyRate === null ? "–" : `${s.replyRate}%`} note="From outcomes you mark" />
      </div>
      <div className="grid gap-4 lg:grid-cols-[2fr_1fr]">
        <section className="panel"><h2 className="mb-3 text-lg">Weekly average score</h2><ScoreChart points={s.trend} /></section>
        <section className="panel"><h2 className="mb-3 text-lg">Used this month</h2>
          {(Object.keys(limits) as (keyof typeof limits)[]).map((k) => <p key={k} className="flex justify-between border-b py-2 text-sm capitalize"><span>{k}</span><b>{used[k] ?? 0} / {limits[k] ?? "∞"}</b></p>)}
          <Link href="/app/billing" className="mt-3 inline-block text-sm underline">See plans</Link>
        </section>
      </div>
      <section className="panel"><h2 className="mb-2 text-lg">Recent emails</h2>
        {rows.length ? rows.slice(0, 5).map((r) => <Link key={r.id} href={`/app/history/${r.id}`} className="flex justify-between gap-3 border-b py-2 text-sm hover:bg-[var(--violet)]"><span className="truncate">{r.subject || "(no subject)"}</span><b>{r.score}</b></Link>) : <p className="text-sm text-gray-500">Nothing saved yet.</p>}
      </section>
    </div>
  );
}
