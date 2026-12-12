import { session } from "@/lib/supabase";
import { toCsv } from "@/lib/csv";

export async function GET() {
  const { supabase } = await session();
  const { data } = await supabase.from("leads").select("*").order("created_at");
  const csv = toCsv([["name", "email", "title", "company", "why_them", "why_now", "confidence", "subject", "body", "score"],
    ...(data ?? []).map((l) => [l.name, l.email, l.title, l.company, l.research?.whyThem, l.research?.whyNow, l.research?.confidence, l.draft_subject, l.draft_body, l.score])]);
  return new Response(csv, { headers: { "content-type": "text/csv; charset=utf-8", "content-disposition": "attachment; filename=replycoach-leads.csv" } });
}
