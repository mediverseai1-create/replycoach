"use client";
import { useState, useTransition } from "react";
import Link from "next/link";
import { rewriteAction, saveEmail, saveTemplate, scoreAction } from "@/app/app/actions";
import { scoreEmail, type Report } from "@/lib/score";
import { ReportView } from "./ReportView";

export default function Editor({ paid, initial }: { paid: boolean; initial?: { subject: string; body: string } }) {
  const [subject, setSubject] = useState(initial?.subject ?? "");
  const [body, setBody] = useState(initial?.body ?? "");
  const [recipient, setRecipient] = useState("");
  const [scored, setScored] = useState<Report | null>(null);
  const [ai, setAi] = useState<{ subject: string; body: string; changes: string[] } | null>(null);
  const [note, setNote] = useState("");
  const [phone, setPhone] = useState(false);
  const [busy, start] = useTransition();
  // Paid plans see the score update while typing; free accounts score on demand.
  const report = paid && body.trim() ? scoreEmail(subject, body) : scored;
  const input = { subject, body, recipient };
  const act = (fn: () => Promise<void>) => { setNote(""); start(async () => { try { await fn(); } catch { setNote("Something went wrong. Check your connection and try again."); } }); };
  const enc = encodeURIComponent;

  return (
    <div className="grid gap-4 lg:grid-cols-[3fr_2fr]">
      <div className="panel grid content-start gap-3">
        <input className="in" value={recipient} onChange={(e) => setRecipient(e.target.value)} placeholder="Recipient email or name (optional)" aria-label="Recipient" />
        <input className="in font-semibold" value={subject} onChange={(e) => setSubject(e.target.value)} placeholder="Subject" aria-label="Subject" maxLength={200} />
        <textarea className="in min-h-[280px]" value={body} onChange={(e) => setBody(e.target.value)} placeholder="Paste or write your email…" aria-label="Email body" maxLength={10000} />
        <div className="flex flex-wrap gap-2">
          {!paid && <button className="ab" disabled={busy || !body.trim()} onClick={() => act(async () => { const r = await scoreAction(input); if (r.ok) setScored(r.data); else setNote(r.error); })}>Score email</button>}
          <button className="ab" disabled={busy || !body.trim()} onClick={() => act(async () => { const r = await saveEmail(input); setNote(r.ok ? "Saved to history." : r.error); })}>Save</button>
          <button className="ab ab2" disabled={busy || !body.trim()} onClick={() => act(async () => { const r = await rewriteAction(input); if (r.ok) setAi(r.data); else setNote(r.error); })}>AI rewrite</button>
          <button className="ab ab2" disabled={busy || !body.trim()} onClick={() => { const name = window.prompt("Template name"); if (name) act(async () => { const r = await saveTemplate({ name, subject, body }); setNote(r.ok ? "Template saved." : r.error); }); }}>Save as template</button>
          <button className="ab ab2" onClick={() => setPhone(!phone)}>{phone ? "Hide" : "Phone"} preview</button>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-sm"><span>Open in:</span>
          <a className="underline" target="_blank" rel="noreferrer" href={`https://mail.google.com/mail/?view=cm&fs=1&to=${enc(recipient)}&su=${enc(subject)}&body=${enc(body)}`}>Gmail</a>
          <a className="underline" target="_blank" rel="noreferrer" href={`https://outlook.office.com/mail/deeplink/compose?to=${enc(recipient)}&subject=${enc(subject)}&body=${enc(body)}`}>Outlook</a>
          <a className="underline" href={`mailto:${enc(recipient)}?subject=${enc(subject)}&body=${enc(body)}`}>Mail app</a>
          <button className="underline" onClick={async () => { await navigator.clipboard.writeText(`${subject}\n\n${body}`); setNote("Copied."); }}>Copy</button>
        </div>
        <p role="status" className="min-h-5 text-sm font-semibold">{busy ? "Working…" : note} {note.includes("Billing") && <Link href="/app/billing" className="underline">Upgrade</Link>}</p>
        {ai && (
          <div className="rounded-xl bg-[var(--violet)] p-4 text-sm">
            <p className="font-bold">AI suggestion · score {scoreEmail(ai.subject, ai.body).score}</p>
            <p className="mt-2 font-semibold">{ai.subject}</p><p className="mt-1 whitespace-pre-wrap">{ai.body}</p>
            <ul className="mt-2 list-disc pl-4">{ai.changes.map((c, i) => <li key={i}>{c}</li>)}</ul>
            <div className="mt-3 flex gap-2"><button className="ab" onClick={() => { setSubject(ai.subject); setBody(ai.body); setAi(null); }}>Use this</button><button className="ab ab2" onClick={() => setAi(null)}>Dismiss</button></div>
          </div>
        )}
      </div>
      <div className="grid content-start gap-4">
        {phone && <div className="mx-auto w-[290px] rounded-[2rem] border-8 border-black bg-white p-4 text-sm"><p className="font-bold">{subject || "(no subject)"}</p><p className="mt-3 max-h-[380px] overflow-y-auto whitespace-pre-wrap break-words">{body}</p></div>}
        <div className="panel">
          {report ? <ReportView r={report} /> : <p className="text-sm text-gray-500">{paid ? "Your score appears as you type." : "Press Score email to see your score and fixes."}</p>}
        </div>
      </div>
    </div>
  );
}
