import { notFound } from "next/navigation";
import { adminDb, isAdmin, session } from "@/lib/supabase";
import { decidePayment } from "../actions";

export default async function Admin() {
  const { user } = await session();
  if (!isAdmin(user.email) || !user.email_confirmed_at) notFound();
  const admin = adminDb();
  if (!admin) return <p className="panel">Add SUPABASE_SERVICE_ROLE_KEY to the server environment to manage payments.</p>;
  const [{ data: reqs }, { data: messages }] = await Promise.all([
    admin.from("payment_requests").select("*").eq("status", "pending").order("created_at"),
    admin.from("contact_messages").select("*").order("created_at", { ascending: false }).limit(50),
  ]);
  const ids = (reqs ?? []).map((r) => r.user_id);
  const { data: people } = ids.length ? await admin.from("profiles").select("id,email").in("id", ids) : { data: [] };
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl">Payments admin</h1>
      <p className="text-sm">Check each reference in your payment provider before approving.</p>
      {!reqs?.length && <p className="panel">No pending requests.</p>}
      {reqs?.map((r) => (
        <form key={r.id} action={decidePayment} className="panel flex flex-wrap items-center gap-3 text-sm">
          <span><b>{people?.find((p) => p.id === r.user_id)?.email}</b> · {r.plan} {r.cycle} · ref <code>{r.reference}</code></span>
          <input type="hidden" name="id" value={r.id} /><label>Seats <input name="seats" type="number" min={1} max={500} defaultValue={1} className="in !w-20" /></label>
          <button name="decision" value="approve" className="ab">Approve</button><button name="decision" value="reject" className="ab ab2">Reject</button>
        </form>
      ))}
      <section className="panel"><h2 className="mb-2 text-lg">Latest form messages</h2>{messages?.map((m) => <p key={m.id} className="border-b py-2 text-sm"><b>{m.kind}</b> · {m.name} {m.email}<br />{m.message}</p>)}</section>
    </div>
  );
}
