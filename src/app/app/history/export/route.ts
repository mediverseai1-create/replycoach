import { session } from "@/lib/supabase";
import { toCsv } from "@/lib/csv";

export async function GET() {
  const { supabase } = await session();
  const { data: plan } = await supabase.rpc("my_plan");
  if (plan !== "pro" && plan !== "team") return new Response("CSV export is part of the Pro and Team plans.", { status: 403 });
  const { data } = await supabase.from("emails").select("created_at,recipient,subject,body,score,outcome").order("created_at", { ascending: false });
  const csv = toCsv([["date", "recipient", "subject", "body", "score", "outcome"], ...(data ?? []).map((e) => [e.created_at, e.recipient, e.subject, e.body, e.score, e.outcome])]);
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=replycoach-history.csv" } });
}
