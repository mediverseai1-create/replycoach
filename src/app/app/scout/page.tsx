import { session } from "@/lib/supabase";
import { ImportLeads, Research } from "@/components/Scout";
import { deleteLead, saveAgent } from "../actions";

export default async function ScoutPage() {
  const { supabase } = await session();
  const [{ data: agent }, { data: leads }] = await Promise.all([
    supabase.from("agents").select("*").maybeSingle(),
    supabase.from("leads").select("*").order("created_at", { ascending: false }).limit(500),
  ]);
  const pending = (leads ?? []).filter((l) => !l.draft_body).slice(0, 5).map((l) => l.id as string);
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl">Scout</h1>
      <div className="grid gap-4 lg:grid-cols-2">
        <section className="panel"><h2 className="mb-2 text-lg">1. Upload your lead list</h2><ImportLeads /></section>
        <form action={saveAgent} className="panel grid gap-2"><h2 className="text-lg">2. Train and instruct your agent</h2>
          <textarea name="offer" className="in" rows={2} defaultValue={agent?.offer} placeholder="What you offer and who it helps" aria-label="Offer" maxLength={3000} />
          <textarea name="proof" className="in" rows={2} defaultValue={agent?.proof} placeholder="Proof you can stand behind" aria-label="Proof" maxLength={3000} />
          <textarea name="instructions" className="in" rows={2} defaultValue={agent?.instructions} placeholder="Instructions: tone, length, what to avoid" aria-label="Instructions" maxLength={3000} />
          <button className="ab justify-self-start">Save agent</button>
        </form>
      </div>
      <section className="panel">
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2"><h2 className="text-lg">3. Research and review ({leads?.length ?? 0})</h2><div className="flex flex-wrap gap-2"><Research ids={pending} label={`Research next ${pending.length || ""}`} /><a className="ab ab2" href="/app/scout/export">Export CSV</a></div></div>
        {!leads?.length && <p className="text-sm text-gray-500">No leads yet.</p>}
        {leads?.map((l) => (
          <details key={l.id} className="border-t py-2 text-sm">
            <summary className="cursor-pointer"><b>{l.name}</b> · {l.title} {l.company && `at ${l.company}`} <span className="float-right">{l.draft_body ? `score ${l.score}` : "not researched"}</span></summary>
            <div className="mt-2 grid gap-2 pl-4">
              {l.notes && <p className="text-gray-600">Notes: {l.notes}</p>}
              {l.research && <p><b>Why them:</b> {l.research.whyThem}<br /><b>Why now:</b> {l.research.whyNow}<br /><b>Confidence:</b> {l.research.confidence}</p>}
              {l.draft_body && <div className="rounded-lg bg-[var(--violet)] p-3"><p className="font-bold">{l.draft_subject}</p><p className="whitespace-pre-wrap">{l.draft_body}</p><a className="mt-2 inline-block underline" href={`mailto:${encodeURIComponent(l.email)}?subject=${encodeURIComponent(l.draft_subject)}&body=${encodeURIComponent(l.draft_body)}`}>Review in your mail app</a></div>}
              <div className="flex flex-wrap gap-2"><Research ids={[l.id]} label={l.draft_body ? "Redo" : "Research & draft"} /><form action={deleteLead}><input type="hidden" name="id" value={l.id} /><button className="ab ab2">Delete</button></form></div>
            </div>
          </details>
        ))}
      </section>
    </div>
  );
}
