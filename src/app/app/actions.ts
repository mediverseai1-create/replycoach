"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import { adminDb, isAdmin, session } from "@/lib/supabase";
import { scoreEmail, type Report } from "@/lib/score";
import { AiError, gemini } from "@/lib/ai";
import { parseCsv } from "@/lib/csv";

export type Result<T = undefined> = { ok: true; data: T } | { ok: false; error: string };
const fail = (error: string) => ({ ok: false as const, error });
const done = <T,>(data: T) => ({ ok: true as const, data });

const emailIn = z.object({ subject: z.string().max(200), body: z.string().min(1, "Write something first.").max(10000), recipient: z.string().max(2000).default("") });
export type EmailInput = z.input<typeof emailIn>;

async function consume(supabase: Awaited<ReturnType<typeof session>>["supabase"], kind: "analysis" | "personalize" | "draft" | "scout") {
  const { data, error } = await supabase.rpc("consume_usage", { p_kind: kind });
  if (error) return "Could not check your usage. Try again.";
  return data ? null : "You have reached this month's limit on your plan. See Billing to upgrade.";
}

const aiReady = () => (process.env.GEMINI_API_KEY ? null : "AI is not switched on yet. Add GEMINI_API_KEY to the server environment.");
const aiFail = (e: unknown) => fail(e instanceof AiError ? e.message : "Something went wrong. Try again.");

/* ---------- Email coach ---------- */
export async function scoreAction(input: EmailInput): Promise<Result<Report>> {
  const { supabase } = await session();
  const p = emailIn.safeParse(input);
  if (!p.success) return fail(p.error.issues[0].message);
  const limit = await consume(supabase, "analysis");
  return limit ? fail(limit) : done(scoreEmail(p.data.subject, p.data.body));
}

export async function saveEmail(input: EmailInput): Promise<Result<string>> {
  const { supabase } = await session();
  const p = emailIn.safeParse(input);
  if (!p.success) return fail(p.error.issues[0].message);
  const report = scoreEmail(p.data.subject, p.data.body);
  const { data: plan } = await supabase.rpc("my_plan");
  if (plan === "basic") {
    const limit = await consume(supabase, "analysis");
    if (limit) return fail(limit);
  }
  const { data, error } = await supabase.from("emails").insert({ ...p.data, score: report.score, report }).select("id").single();
  if (error) return fail("Could not save.");
  revalidatePath("/app");
  return done(data.id as string);
}

export async function rewriteAction(input: EmailInput): Promise<Result<{ subject: string; body: string; changes: string[] }>> {
  const { supabase } = await session();
  const p = emailIn.safeParse(input);
  if (!p.success) return fail(p.error.issues[0].message);
  const { data: plan } = await supabase.rpc("my_plan");
  if (plan === "basic") return fail("AI rewrites are part of paid plans. See Billing.");
  const report = scoreEmail(p.data.subject, p.data.body);
  try {
    return done(await gemini(
      z.object({ subject: z.string(), body: z.string(), changes: z.array(z.string()) }),
      "You are an email writing coach. Rewrite the email so it fixes the listed problems: 25-90 words, short paragraphs, simple words, subject of 1-4 words, one question. List what you changed and why.",
      { ...p.data, problems: report.checks.filter((c) => !c.ok).map((c) => c.tip) },
    ));
  } catch (e) { return aiFail(e); }
}

export async function draftAction(input: { bullets: string; goal: string }): Promise<Result<{ subject: string; body: string }>> {
  const { supabase } = await session();
  const p = z.object({ bullets: z.string().trim().min(10, "Add a few more details.").max(2000), goal: z.string().max(300) }).safeParse(input);
  if (!p.success) return fail(p.error.issues[0].message);
  const blocked = aiReady() || (await consume(supabase, "draft"));
  if (blocked) return fail(blocked);
  try {
    return done(await gemini(z.object({ subject: z.string(), body: z.string() }),
      "Write a short email (under 90 words, simple words, short paragraphs, one question) from the user's bullet points. Subject of 1-4 words. Leave [brackets] where a needed fact is missing.", p.data));
  } catch (e) { return aiFail(e); }
}

export async function personalizeAction(notes: string): Promise<Result<{ openers: { line: string; basedOn: string }[]; missing: string }>> {
  const { supabase } = await session();
  const p = z.string().trim().min(20, "Paste at least a sentence or two about the person.").max(2000).safeParse(notes);
  if (!p.success) return fail(p.error.issues[0].message);
  const blocked = aiReady() || (await consume(supabase, "personalize"));
  if (blocked) return fail(blocked);
  try {
    return done(await gemini(
      z.object({ openers: z.array(z.object({ line: z.string(), basedOn: z.string() })).max(3), missing: z.string() }),
      "Suggest up to 3 one-sentence email openers, each tied to a specific fact quoted from the notes in basedOn. In missing, say what information would help. Return no openers if the notes hold no usable fact.", { notes: p.data }));
  } catch (e) { return aiFail(e); }
}

export async function setOutcome(form: FormData) {
  const { supabase } = await session();
  const outcome = z.enum(["draft", "sent", "replied"]).parse(form.get("outcome"));
  await supabase.from("emails").update({ outcome }).eq("id", z.uuid().parse(form.get("id")));
  revalidatePath("/app", "layout");
}

export async function deleteEmail(form: FormData) {
  const { supabase } = await session();
  await supabase.from("emails").delete().eq("id", z.uuid().parse(form.get("id")));
  revalidatePath("/app", "layout");
  redirect("/app/history");
}

/* ---------- Templates ---------- */
export async function saveTemplate(input: { name: string; subject: string; body: string }): Promise<Result> {
  const { supabase } = await session();
  const p = z.object({ name: z.string().trim().min(1, "Name the template.").max(80), subject: z.string().max(200), body: z.string().min(1).max(10000) }).safeParse(input);
  if (!p.success) return fail(p.error.issues[0].message);
  const { error } = await supabase.from("templates").insert({ ...p.data, score: scoreEmail(p.data.subject, p.data.body).score });
  if (error) return fail("Could not save the template.");
  revalidatePath("/app/templates");
  return done(undefined);
}

export async function deleteTemplate(form: FormData) {
  const { supabase } = await session();
  await supabase.from("templates").delete().eq("id", z.uuid().parse(form.get("id")));
  revalidatePath("/app/templates");
}

/* ---------- Scout ---------- */
export async function saveAgent(form: FormData) {
  const { supabase, user } = await session();
  const text = z.string().max(3000);
  await supabase.from("agents").upsert({ user_id: user.id, offer: text.parse(form.get("offer")), proof: text.parse(form.get("proof")), instructions: text.parse(form.get("instructions")), updated_at: new Date().toISOString() });
  revalidatePath("/app/scout");
}

export async function importLeads(input: { csv: string; list: string }): Promise<Result<number>> {
  const { supabase } = await session();
  if (input.csv.length > 500_000) return fail("That file is too large. Keep it under 500 KB.");
  const [head, ...rows] = parseCsv(input.csv);
  const cols = (head ?? []).map((h) => h.trim().toLowerCase());
  const at = (r: string[], k: string) => (r[cols.indexOf(k)] ?? "").trim().slice(0, k === "notes" ? 1500 : 200);
  if (!cols.includes("name")) return fail('The first row needs a "name" column.');
  if (rows.length > 200) return fail("Import up to 200 rows at a time.");
  const leads = rows.map((r) => ({ list_name: input.list.slice(0, 80) || "Imported", name: at(r, "name"), email: at(r, "email"), title: at(r, "title"), company: at(r, "company"), notes: at(r, "notes") })).filter((l) => l.name);
  if (!leads.length) return fail("No rows with a name were found.");
  const { error } = await supabase.from("leads").insert(leads);
  if (error) return fail("Could not import the file.");
  revalidatePath("/app/scout");
  return done(leads.length);
}

export async function researchLead(id: string): Promise<Result> {
  const { supabase } = await session();
  if (!z.uuid().safeParse(id).success) return fail("Unknown lead.");
  const [{ data: lead }, { data: agent }] = await Promise.all([
    supabase.from("leads").select("*").eq("id", id).single(),
    supabase.from("agents").select("offer,proof,instructions").maybeSingle(),
  ]);
  if (!lead) return fail("Unknown lead.");
  if (!agent?.offer.trim()) return fail("Train your agent first: describe what you offer.");
  const blocked = aiReady() || (await consume(supabase, "scout"));
  if (blocked) return fail(blocked);
  try {
    const out = await gemini(
      z.object({ whyThem: z.string(), whyNow: z.string(), confidence: z.enum(["low", "medium", "high"]), subject: z.string(), body: z.string() }),
      "You are an outreach researcher. Using only the lead data and the seller's offer and proof, explain why this person and why now, rate confidence in that reasoning, then draft a short email (under 90 words, one question, subject of 1-4 words). Follow the seller's writing instructions in agent.instructions for tone and style only. If data is thin, say so and use low confidence.",
      { lead: { name: lead.name, title: lead.title, company: lead.company, notes: lead.notes }, agent },
    );
    await supabase.from("leads").update({
      research: { whyThem: out.whyThem, whyNow: out.whyNow, confidence: out.confidence },
      draft_subject: out.subject, draft_body: out.body, score: scoreEmail(out.subject, out.body).score,
    }).eq("id", id);
  } catch (e) { return aiFail(e); }
  revalidatePath("/app/scout");
  return done(undefined);
}

export async function deleteLead(form: FormData) {
  const { supabase } = await session();
  await supabase.from("leads").delete().eq("id", z.uuid().parse(form.get("id")));
  revalidatePath("/app/scout");
}

/* ---------- Team ---------- */
export async function createTeam(form: FormData) {
  const { supabase } = await session();
  const name = z.string().trim().min(1).max(80).parse(form.get("name"));
  await supabase.rpc("create_team", { p_name: name });
  revalidatePath("/app/team");
}

export async function invite(form: FormData) {
  const { supabase } = await session();
  const email = z.email().safeParse(form.get("email"));
  const { data: org } = await supabase.rpc("my_org");
  if (email.success && org) await supabase.from("invites").insert({ org_id: org, email: email.data.toLowerCase() });
  revalidatePath("/app/team");
}

export async function acceptInvite(form: FormData) {
  const { supabase } = await session();
  await supabase.rpc("accept_invite", { p_id: z.uuid().parse(form.get("id")) });
  revalidatePath("/app", "layout");
}

export async function removeMember(form: FormData) {
  const { supabase } = await session();
  await supabase.from("memberships").delete().eq("user_id", z.uuid().parse(form.get("id")));
  revalidatePath("/app/team");
}

/* ---------- Billing ---------- */
export async function requestActivation(form: FormData) {
  const { supabase, user } = await session();
  const p = z.object({ plan: z.enum(["starter", "pro", "team"]), cycle: z.enum(["monthly", "yearly"]), reference: z.string().trim().min(3).max(200) }).safeParse(Object.fromEntries(form));
  if (p.success) await supabase.from("payment_requests").insert({ ...p.data, user_id: user.id });
  revalidatePath("/app/billing");
  redirect(`/app/billing?sent=${p.success ? 1 : 0}`);
}

export async function decidePayment(form: FormData) {
  const { user } = await session();
  const admin = adminDb();
  if (!isAdmin(user.email) || !user.email_confirmed_at || !admin) return;
  const id = z.uuid().parse(form.get("id"));
  const approve = form.get("decision") === "approve";
  const seats = z.coerce.number().int().min(1).max(500).parse(form.get("seats") || 1);
  const { data: req } = await admin.from("payment_requests").update({ status: approve ? "approved" : "rejected" }).eq("id", id).eq("status", "pending").select("*").maybeSingle();
  if (req && approve) {
    const end = new Date();
    if (req.cycle === "yearly") end.setFullYear(end.getFullYear() + 1); else end.setMonth(end.getMonth() + 1);
    const { error } = await admin.from("subscriptions").upsert({ user_id: req.user_id, plan: req.plan, seats, current_period_end: end.toISOString(), updated_at: new Date().toISOString() });
    if (error) await admin.from("payment_requests").update({ status: "pending" }).eq("id", id);
  }
  revalidatePath("/app/admin");
}

/* ---------- Settings ---------- */
export async function saveProfile(form: FormData) {
  const { supabase, user } = await session();
  const p = z.object({ full_name: z.string().trim().max(80), role_type: z.enum(["seller", "leader", "anyone"]) }).parse(Object.fromEntries(form));
  await supabase.from("profiles").update(p).eq("id", user.id);
  revalidatePath("/app", "layout");
}

export async function deleteMyData(form: FormData) {
  const { supabase, user } = await session();
  if (form.get("confirm") !== "DELETE") return;
  await Promise.all(["emails", "templates", "leads", "agents"].map((t) => supabase.from(t).delete().eq("user_id", user.id)));
  revalidatePath("/app", "layout");
  redirect("/app");
}
