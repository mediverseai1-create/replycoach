import { session } from "@/lib/supabase";
import { createTeam, invite, removeMember } from "../actions";

type Row = { user_id: string; full_name: string; email: string; emails: number; avg_score: number | null; replied: number; sent: number };

export default async function Team() {
  const { supabase, user } = await session();
  const { data: orgId } = await supabase.rpc("my_org");
  if (!orgId) return (
    <form action={createTeam} className="panel grid max-w-md gap-3"><h1 className="text-2xl">Create your team</h1><p className="text-sm">Invite people and coach them from one dashboard. Teammates get paid features when the owner has the Team plan with enough seats. If someone invited you, accept on the Overview page.</p><input name="name" className="in" placeholder="Team name" aria-label="Team name" required maxLength={80} /><button className="ab">Create team</button></form>
  );
  const [{ data: org }, { data: stats }, { data: invites }] = await Promise.all([
    supabase.from("organizations").select("*").eq("id", orgId).single(),
    supabase.rpc("team_stats"),
    supabase.from("invites").select("*"),
  ]);
  const owner = org?.owner_id === user.id;
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl">{org?.name}</h1>
      {!owner ? <p className="panel">You are a member of this team. The owner sees your totals and average score, never your email text.</p> : (
        <>
          <section className="panel overflow-x-auto"><h2 className="mb-2 text-lg">Coaching dashboard</h2>
            <table className="w-full min-w-[520px] text-left text-sm"><thead><tr><th className="p-2">Person</th><th>Emails</th><th>Avg score</th><th>Reply rate</th><th /></tr></thead>
              <tbody>{(stats as Row[] | null)?.sort((a, b) => Number(a.avg_score ?? 101) - Number(b.avg_score ?? 101)).map((m) => <tr key={m.user_id} className="border-t"><td className="p-2">{m.full_name || m.email}</td><td>{m.emails}</td><td>{m.avg_score ?? "–"}</td><td>{Number(m.sent) ? `${Math.round((Number(m.replied) / Number(m.sent)) * 100)}%` : "–"}</td><td>{m.user_id !== user.id && <form action={removeMember}><input type="hidden" name="id" value={m.user_id} /><button className="underline">Remove</button></form>}</td></tr>)}</tbody></table>
            <p className="mt-2 text-xs text-gray-500">Lowest average first, so you can see who to coach.</p>
          </section>
          <form action={invite} className="panel flex flex-wrap gap-2"><input name="email" type="email" className="in !w-72" placeholder="teammate@company.com" aria-label="Teammate email" required /><button className="ab">Invite</button><p className="w-full text-xs text-gray-500">No email is sent. Ask them to sign up with this address and accept on their Overview page.</p>{invites?.map((i) => <p key={i.id} className="w-full text-sm">Pending: {i.email}</p>)}</form>
        </>
      )}
    </div>
  );
}
