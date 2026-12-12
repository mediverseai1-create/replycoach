"use client";
import { useState, useTransition } from "react";
import { importLeads, researchLead } from "@/app/app/actions";

export function ImportLeads() {
  const [msg, setMsg] = useState("");
  const [busy, start] = useTransition();
  return (
    <div className="grid gap-2">
      <label className="text-sm font-semibold">CSV file with columns name, email, title, company, notes
        <input type="file" accept=".csv,text/csv" disabled={busy} className="in mt-1" onChange={(e) => {
          const file = e.target.files?.[0]; e.target.value = "";
          if (!file) return;
          if (file.size > 500_000) return setMsg("Keep the file under 500 KB.");
          start(async () => { const r = await importLeads({ csv: await file.text(), list: file.name.replace(/\.csv$/i, "") }); setMsg(r.ok ? `Imported ${r.data} leads.` : r.error); });
        }} />
      </label>
      <p role="status" className="text-sm font-semibold">{busy ? "Importing…" : msg}</p>
    </div>
  );
}

export function Research({ ids, label }: { ids: string[]; label: string }) {
  const [msg, setMsg] = useState("");
  const [busy, start] = useTransition();
  return (
    <span className="inline-flex items-center gap-2">
      <button className="ab" disabled={busy || !ids.length} onClick={() => start(async () => {
        setMsg("");
        for (const [i, id] of ids.entries()) { setMsg(`Researching ${i + 1} of ${ids.length}…`); const r = await researchLead(id); if (!r.ok) return setMsg(r.error); }
        setMsg("Done.");
      })}>{busy ? "Working…" : label}</button>
      <span role="status" className="text-sm font-semibold">{msg}</span>
    </span>
  );
}
