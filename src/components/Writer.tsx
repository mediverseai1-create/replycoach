"use client";
import { useState, useTransition } from "react";
import { draftAction, personalizeAction, saveTemplate } from "@/app/app/actions";

export default function Writer() {
  const [bullets, setBullets] = useState("");
  const [goal, setGoal] = useState("");
  const [notes, setNotes] = useState("");
  const [draft, setDraft] = useState<{ subject: string; body: string } | null>(null);
  const [openers, setOpeners] = useState<{ openers: { line: string; basedOn: string }[]; missing: string } | null>(null);
  const [msg, setMsg] = useState("");
  const [busy, start] = useTransition();
  return (
    <div className="grid gap-4 lg:grid-cols-2">
      <section className="panel grid content-start gap-3">
        <h2 className="text-xl">First draft from bullets</h2>
        <textarea className="in min-h-40" value={bullets} onChange={(e) => setBullets(e.target.value)} placeholder={"• who they are\n• why you are writing\n• what you can offer"} aria-label="Bullet points" />
        <input className="in" value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="Goal, e.g. get a yes to seeing an example" aria-label="Goal" />
        <button className="ab" disabled={busy} onClick={() => start(async () => { setMsg(""); const r = await draftAction({ bullets, goal }); if (r.ok) setDraft(r.data); else setMsg(r.error); })}>Write my draft</button>
        {draft && <div className="rounded-xl bg-[var(--violet)] p-4 text-sm"><p className="font-bold">{draft.subject}</p><p className="mt-2 whitespace-pre-wrap">{draft.body}</p>
          <div className="mt-3 flex gap-2"><button className="ab ab2" onClick={() => navigator.clipboard.writeText(`${draft.subject}\n\n${draft.body}`)}>Copy</button><button className="ab" onClick={() => start(async () => { const r = await saveTemplate({ name: draft.subject.slice(0, 80) || "AI draft", ...draft }); setMsg(r.ok ? "Saved. Open it from Templates to score it." : r.error); })}>Save to templates</button></div></div>}
      </section>
      <section className="panel grid content-start gap-3">
        <h2 className="text-xl">Personalisation assistant</h2>
        <textarea className="in min-h-40" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Paste what you know: a job post, a profile summary, your call notes…" aria-label="Notes about the recipient" />
        <button className="ab" disabled={busy} onClick={() => start(async () => { setMsg(""); const r = await personalizeAction(notes); if (r.ok) setOpeners(r.data); else setMsg(r.error); })}>Suggest openers</button>
        {openers && <div className="grid gap-2 text-sm">{openers.openers.map((o, i) => <div key={i} className="rounded-lg bg-[var(--cream)] p-3"><p className="font-semibold">{o.line}</p><p className="text-xs text-gray-600">Based on: {o.basedOn}</p></div>)}<p className="text-gray-600">{openers.missing}</p></div>}
      </section>
      <p role="status" className="text-sm font-semibold lg:col-span-2">{busy ? "Working…" : msg}</p>
    </div>
  );
}
