import Link from "next/link";
import { PLANS } from "@/lib/plans";

export default function Pricing() {
  return (
    <>
      <div className="grid4 items-stretch">
        {PLANS.map((p) => (
          <div key={p.id} className={`flex flex-col rounded-[1em] border p-[1.8em] ${p.id === "pro" ? "border-2 border-[var(--primary)] shadow-[7px_9px_0_var(--primary)]" : "border-black/15"}`}>
            <p className="font-extrabold text-[var(--primary)]">{p.name}</p>
            <p className="mt-2 min-h-[4.5em] text-[1.35em]">{p.blurb}{!!p.price && <em className="block">(billed monthly)</em>}</p>
            <p className="display text-[4.5em] leading-none">{p.price === null ? "Custom" : <>${p.price}<span className="ml-1 text-[.25em]">{p.unit}</span></>}</p>
            <Link href={p.id === "basic" ? "/signup" : p.id === "team" ? "/contact?topic=demo" : `/app/billing?plan=${p.id}`} className={`btn my-[1.4em] ${p.id === "pro" ? "btn-primary" : "btn-light"}`}>{p.cta}</Link>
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
