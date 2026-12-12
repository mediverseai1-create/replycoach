import Link from "next/link";
import { notFound } from "next/navigation";
import { session } from "@/lib/supabase";
import { ReportView } from "@/components/ReportView";
import { deleteEmail, setOutcome } from "../../actions";

export default async function Detail({ params }: { params: Promise<{ id: string }> }) {
  const { supabase } = await session();
  const { data: e } = await supabase.from("emails").select("*").eq("id", (await params).id).maybeSingle();
  if (!e) notFound();
  return (
    <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
      <div className="panel">
        <h1 className="text-2xl">{e.subject || "(no subject)"}</h1>
        <p className="text-sm text-gray-500">{e.recipient} · {e.created_at.slice(0, 10)}</p>
        <p className="mt-4 whitespace-pre-wrap">{e.body}</p>
        <div className="mt-5 flex flex-wrap items-center gap-2">
          {(["draft", "sent", "replied"] as const).map((o) => <form key={o} action={setOutcome}><input type="hidden" name="id" value={e.id} /><input type="hidden" name="outcome" value={o} /><button aria-pressed={e.outcome === o} className={`ab capitalize ${e.outcome === o ? "" : "ab2"}`}>{o}</button></form>)}
          <Link href={`/app/coach?email=${e.id}`} className="ab ab2">Edit a copy</Link>
          <form action={deleteEmail}><input type="hidden" name="id" value={e.id} /><button className="ab ab2 text-red-700">Delete</button></form>
        </div>
      </div>
      <div className="panel"><ReportView r={e.report} /></div>
    </div>
  );
}
