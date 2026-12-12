import { session } from "@/lib/supabase";
import { PLANS } from "@/lib/plans";
import { requestActivation } from "../actions";

export default async function Billing({ searchParams }: { searchParams: Promise<{ plan?: string; cycle?: string; sent?: string }> }) {
  const { supabase } = await session();
  const q = await searchParams;
  const [{ data: plan }, { data: sub }, { data: requests }] = await Promise.all([
    supabase.rpc("my_plan"), supabase.from("subscriptions").select("*").maybeSingle(),
    supabase.from("payment_requests").select("*").order("created_at", { ascending: false }),
  ]);
  const cycle = q.cycle === "monthly" ? "monthly" : "yearly";
  const chosen = PLANS.find((p) => p.id === q.plan && p.id !== "basic");
  const link = chosen && process.env[`PAYMENT_LINK_${chosen.id.toUpperCase()}_${cycle.toUpperCase()}`];
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl">Billing</h1>
      <p className="panel">Current plan: <b className="capitalize">{plan ?? "basic"}</b>{sub?.current_period_end && plan !== "basic" && ` · paid until ${sub.current_period_end.slice(0, 10)}`}</p>
      {q.sent === "1" && <p role="status" className="panel bg-[#f0fbd8]">Sent. Your plan changes once we confirm the payment.</p>}
      {q.sent === "0" && <p role="alert" className="panel bg-[var(--cream)]">Enter a payment reference of at least 3 characters.</p>}
      <div className="flex gap-2"><a className={`ab ${cycle === "yearly" ? "" : "ab2"}`} href="?cycle=yearly">Yearly</a><a className={`ab ${cycle === "monthly" ? "" : "ab2"}`} href="?cycle=monthly">Monthly</a></div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{PLANS.map((p) => (
        <div key={p.id} className={`panel flex flex-col ${chosen?.id === p.id ? "!border-2 !border-[var(--primary)]" : ""}`}>
          <h2 className="text-lg">{p.name}</h2><p className="display text-3xl">${p[cycle]}<span className="text-sm">{p.unit}</span></p>
          <ul className="my-3 flex-1 list-disc pl-4 text-sm">{p.features.map((f) => <li key={f}>{f}</li>)}</ul>
          {p.id === (plan ?? "basic") ? <span className="ab ab2">Current</span> : p.id !== "basic" && <a className="ab" href={`?plan=${p.id}&cycle=${cycle}`}>Upgrade</a>}
        </div>
      ))}</div>
      {chosen && (
        <section className="panel grid max-w-xl gap-3">
          <h2 className="text-xl">Activate {chosen.name} ({cycle})</h2>
          {link ? <>
            <p className="text-sm">1. Pay on the secure checkout page.</p><a className="ab justify-self-start" href={link} target="_blank" rel="noreferrer">Open checkout</a>
            <p className="text-sm">2. Paste the receipt or transaction reference. Paying alone does not switch the plan on; we check it first.</p>
            <form action={requestActivation} className="flex flex-wrap gap-2"><input type="hidden" name="plan" value={chosen.id} /><input type="hidden" name="cycle" value={cycle} /><input name="reference" className="in !w-72" placeholder="Payment reference" aria-label="Payment reference" required minLength={3} /><button className="ab">Submit</button></form>
          </> : <p className="text-sm">Checkout for this plan is not set up yet. <a className="underline" href="/contact">Contact us</a>.</p>}
        </section>
      )}
      {!!requests?.length && <section className="panel"><h2 className="mb-2 text-lg">Your payment requests</h2>{requests.map((r) => <p key={r.id} className="flex justify-between border-b py-1 text-sm capitalize"><span>{r.created_at.slice(0, 10)} · {r.plan} · {r.cycle}</span><b>{r.status}</b></p>)}</section>}
    </div>
  );
}
