import Link from "next/link";
import { session } from "@/lib/supabase";

export default async function History({ searchParams }: { searchParams: Promise<{ q?: string; outcome?: string }> }) {
  const { supabase } = await session();
  const { q = "", outcome = "" } = await searchParams;
  let query = supabase.from("emails").select("id,subject,recipient,score,outcome,created_at").order("created_at", { ascending: false }).limit(200);
  if (q) query = query.ilike("subject", `%${q.replace(/[%_\\]/g, "\\$&")}%`);
  if (["draft", "sent", "replied"].includes(outcome)) query = query.eq("outcome", outcome);
  const { data } = await query;
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap justify-between gap-3"><h1 className="text-3xl">History</h1><a href="/app/history/export" className="ab ab2">Export CSV</a></div>
      <form className="flex flex-wrap gap-2"><input name="q" defaultValue={q} className="in !w-64" placeholder="Search subject" aria-label="Search subject" /><select name="outcome" defaultValue={outcome} className="in !w-40" aria-label="Outcome"><option value="">All outcomes</option><option value="draft">Draft</option><option value="sent">Sent</option><option value="replied">Replied</option></select><button className="ab">Filter</button></form>
      <div className="panel overflow-x-auto">
        <table className="w-full min-w-[520px] text-left text-sm"><thead><tr><th className="p-2">Subject</th><th>Recipient</th><th>Score</th><th>Outcome</th><th>Date</th></tr></thead>
          <tbody>{data?.map((e) => <tr key={e.id} className="border-t"><td className="p-2"><Link className="font-semibold underline" href={`/app/history/${e.id}`}>{e.subject || "(no subject)"}</Link></td><td>{e.recipient}</td><td>{e.score}</td><td className="capitalize">{e.outcome}</td><td>{e.created_at.slice(0, 10)}</td></tr>)}</tbody></table>
        {!data?.length && <p className="p-2 text-sm text-gray-500">No emails match.</p>}
      </div>
    </div>
  );
}
