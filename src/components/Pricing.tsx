"use client";
import Link from "next/link";
import { useState } from "react";
import { PLANS, type Cycle } from "@/lib/plans";

export default function Pricing() {
  const [cycle, set] = useState<Cycle>("yearly");
  return (
    <>
      <div className="mb-[2em] flex justify-center gap-2" role="group" aria-label="Billing cycle">
        {(["yearly","monthly"] as Cycle[]).map((c) => <button key={c} type="button" aria-pressed={cycle === c} onClick={() => set(c)} className={`rounded-[.7em] px-[1.3em] py-[.7em] font-bold capitalize ${cycle === c ? "bg-[var(--blue)]" : "bg-[#d9e3fb]"}`}>{c}</button>)}
      </div>
      <div className="grid4 items-stretch">
        {PLANS.map((p) => (
          <div key={p.id} className={`flex flex-col rounded-[1em] border p-[1.8em] ${p.id === "pro" ? "border-2 border-[var(--primary)] shadow-[7px_9px_0_var(--primary)]" : "border-black/15"}`}>
            <p className="font-extrabold text-[var(--primary)]">{p.name}</p>
            <p className="mt-2 min-h-[4.5em] text-[1.35em]">{p.blurb}{p.yearly > 0 && cycle === "yearly" && <em className="block">(billed annually)</em>}</p>
            <p className="display text-[4.5em] leading-none">${p[cycle]}<span className="ml-1 text-[.25em]">{p.unit}</span></p>
            <Link href={p.id === "basic" ? "/signup" : `/app/billing?plan=${p.id}&cycle=${cycle}`} className={`btn my-[1.4em] ${p.id === "pro" ? "btn-primary" : "btn-light"}`}>{p.cta}</Link>
            <ul className="grid gap-[.7em]">
              {p.features.map((f) => <li key={f} className="flex gap-2"><span className="text-[var(--primary)]">●</span>{f}</li>)}
              {p.off?.map((f) => <li key={f} className="flex gap-2 text-gray-400"><span>○</span>{f}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <details className="mt-[2.5em] rounded-[1em] bg-[var(--gray)] p-[1.6em]">
        <summary className="cursor-pointer font-extrabold">Compare every feature</summary>
        <div className="overflow-x-auto"><table className="mt-4 w-full min-w-[34em] text-left">
          <thead><tr><th className="p-2">Feature</th>{PLANS.map((p) => <th key={p.id} className="p-2">{p.name}</th>)}</tr></thead>
          <tbody>
            {[["Email scores / month","5","Unlimited","Unlimited","Unlimited"],["Personalisations / month","5","Unlimited","Unlimited","Unlimited"],["AI first drafts / month","3","Unlimited","Unlimited","Unlimited"],["AI rewrites","—","✓","✓","✓"],["Scout leads / month","5","50","1,000","1,000"],["CSV export","—","—","✓","✓"],["Coaching dashboard","—","—","—","✓"]].map((r) => <tr key={r[0]} className="border-t border-black/10">{r.map((c, i) => <td key={i} className="p-2">{c}</td>)}</tr>)}
          </tbody>
        </table></div>
      </details>
    </>
  );
}
