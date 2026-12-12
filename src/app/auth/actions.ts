"use server";
import { redirect } from "next/navigation";
import { headers } from "next/headers";
import { originFor } from "@/lib/origin";
import { z } from "zod";
import { db } from "@/lib/supabase";
import { configured, SITE_URL } from "@/lib/env";

export type AuthState = { error?: string; message?: string };
const off = { error: "Accounts are not connected yet. Add the Supabase keys and rebuild." };
const email = z.email("Enter a valid email address.");
const password = z.string().min(8, "Use at least 8 characters.").max(72);
const safeNext = (v: FormDataEntryValue | null) => (typeof v === "string" && /^\/app(\/[\w\-/]*)?(\?[\w\-=&]*)?$/.test(v) ? v : "/app");

export async function signIn(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured) return off;
  const { error } = await (await db()).auth.signInWithPassword({ email: String(f.get("email")), password: String(f.get("password")) });
  if (error) return { error: error.message };
  redirect(safeNext(f.get("next")));
}

export async function signUp(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured) return off;
  const p = z.object({ name: z.string().trim().min(1, "Tell us your name.").max(80), email, password }).safeParse(Object.fromEntries(f));
  if (!p.success) return { error: p.error.issues[0].message };
  const { data, error } = await (await db()).auth.signUp({ email: p.data.email, password: p.data.password, options: { data: { full_name: p.data.name }, emailRedirectTo: `${originFor(SITE_URL, await headers())}/auth/callback` } });
  if (error) return { error: error.message };
  if (data.session) redirect("/app");
  return { message: "Check your email and click the confirmation link." };
}

export async function requestReset(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured) return off;
  const p = email.safeParse(f.get("email"));
  if (!p.success) return { error: p.error.issues[0].message };
  await (await db()).auth.resetPasswordForEmail(p.data, { redirectTo: `${originFor(SITE_URL, await headers())}/auth/callback?next=/reset-password` });
  return { message: "If that address has an account, a reset link is on its way." };
}

export async function updatePassword(_: AuthState, f: FormData): Promise<AuthState> {
  if (!configured) return off;
  const p = password.safeParse(f.get("password"));
  if (!p.success) return { error: p.error.issues[0].message };
  const { error } = await (await db()).auth.updateUser({ password: p.data });
  return error ? { error: "Could not update. Open the reset link again, then retry." } : { message: "Password updated." };
}

export async function signOut() {
  if (configured) await (await db()).auth.signOut();
  redirect("/login");
}
