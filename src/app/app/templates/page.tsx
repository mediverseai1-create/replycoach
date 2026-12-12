import Link from "next/link";
import { session } from "@/lib/supabase";
import { deleteTemplate } from "../actions";

export default async function Templates() {
  const { supabase } = await session();
  const { data } = await supabase.from("templates").select("*").order("created_at", { ascending: false });
  return (
    <div className="grid gap-4">
      <h1 className="text-3xl">Templates</h1>
      {!data?.length && <p className="panel text-sm text-gray-500">No templates yet. Write an email in the coach and choose “Save as template”.</p>}
      <div className="grid gap-4 md:grid-cols-2">{data?.map((t) => (
        <article key={t.id} className="panel"><div className="flex justify-between gap-2"><h2 className="text-lg">{t.name}</h2><b>{t.score}</b></div><p className="mt-1 text-sm font-semibold">{t.subject}</p><p className="mt-1 line-clamp-4 whitespace-pre-wrap text-sm">{t.body}</p>
          <div className="mt-3 flex gap-2"><Link href={`/app/coach?template=${t.id}`} className="ab">Use</Link><form action={deleteTemplate}><input type="hidden" name="id" value={t.id} /><button className="ab ab2">Delete</button></form></div></article>
      ))}</div>
    </div>
  );
}
