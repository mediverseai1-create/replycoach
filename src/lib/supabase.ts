import { createServerClient } from "@supabase/ssr";
import { createClient } from "@supabase/supabase-js";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { configured, SUPABASE_KEY, SUPABASE_URL } from "./env";

export async function db() {
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => { try { list.forEach((c) => store.set(c.name, c.value, c.options)); } catch { /* read-only during render; proxy refreshes */ } },
    },
  });
}

/** Signed-in client plus user, or redirect to sign in. */
export async function session() {
  if (!configured) redirect("/login");
  const supabase = await db();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) redirect("/login");
  return { supabase, user };
}

export const isAdmin = (email?: string) =>
  !!email && (process.env.ADMIN_EMAILS || "").toLowerCase().split(",").map((s) => s.trim()).includes(email.toLowerCase());

/** Service-role client. Server only; callers must check isAdmin first. */
export function adminDb() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  return key ? createClient(SUPABASE_URL, key, { auth: { persistSession: false } }) : null;
}
