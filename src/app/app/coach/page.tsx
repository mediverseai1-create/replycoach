import Editor from "@/components/Editor";
import { session } from "@/lib/supabase";

export default async function Coach({ searchParams }: { searchParams: Promise<{ template?: string; email?: string }> }) {
  const { supabase } = await session();
  const q = await searchParams;
  const source = q.template ? supabase.from("templates").select("subject,body").eq("id", q.template) : q.email ? supabase.from("emails").select("subject,body").eq("id", q.email) : null;
  const [plan, initial] = await Promise.all([supabase.rpc("my_plan"), source ? source.maybeSingle() : null]);
  return <><h1 className="mb-4 text-3xl">Email Coach</h1><Editor key={q.template ?? q.email ?? "new"} paid={!!plan.data && plan.data !== "basic"} initial={initial?.data ?? undefined} /></>;
}
