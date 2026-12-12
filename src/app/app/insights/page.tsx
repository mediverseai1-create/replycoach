import { session } from "@/lib/supabase";
import { summarise } from "@/lib/stats";
import { ScoreChart, Stat } from "@/components/Charts";

export default async function Insights() {
  const { supabase } = await session();
  const { data } = await supabase.from("emails").select("score,outcome,created_at,report").order("created_at", { ascending: false }).limit(1000);
  const rows = data ?? [];
  const s = summarise(rows);
  const band = (min: number, max: number) => summarise(rows.filter((r) => r.score >= min && r.score <= max));
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl">Insights</h1>
      <div className="grid gap-4 sm:grid-cols-3"><Stat label="Emails analysed" value={s.total} /><Stat label="Average score" value={s.total ? s.avg : "–"} /><Stat label="Replies" value={s.replied} note={`of ${s.sent} marked sent`} /></div>
      <section className="panel"><h2 className="mb-3 text-lg">Score trend by week</h2><ScoreChart points={s.trend} /></section>
      <div className="grid gap-4 md:grid-cols-2">
        <section className="panel"><h2 className="mb-2 text-lg">Most missed checks</h2>{s.missed.length ? s.missed.map(([k, n]) => <div key={k} className="my-2 text-sm"><p className="flex justify-between"><span>{k}</span><b>{n}</b></p><div className="h-2 rounded bg-[var(--violet)]"><div className="h-2 rounded bg-[var(--primary)]" style={{ width: `${(n / s.total) * 100}%` }} /></div></div>) : <p className="text-sm text-gray-500">No data yet.</p>}</section>
        <section className="panel"><h2 className="mb-2 text-lg">Your reply rate by score</h2>
          {([["90 to 100", 90, 100], ["70 to 89", 70, 89], ["Under 70", 0, 69]] as const).map(([l, a, b]) => { const x = band(a, b); return <p key={l} className="flex justify-between border-b py-2 text-sm"><span>{l}</span><b>{x.replyRate === null ? "no sends yet" : `${x.replyRate}% of ${x.sent}`}</b></p>; })}
          <p className="mt-2 text-xs text-gray-500">Based only on the outcomes you mark. Small numbers are not meaningful.</p>
        </section>
      </div>
    </div>
  );
}
