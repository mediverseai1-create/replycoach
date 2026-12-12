"use server";
import { z } from "zod";
import { db } from "@/lib/supabase";
import { configured } from "@/lib/env";

export type FormState = { ok?: boolean; message?: string };

const schema = z.object({
  kind: z.enum(["contact", "demo", "newsletter", "session", "free-access"]),
  name: z.string().trim().max(100).default(""),
  email: z.email("Enter a valid email address.").max(200),
  message: z.string().trim().max(4000).default(""),
});

export async function sendMessage(_: FormState, form: FormData): Promise<FormState> {
  if (form.get("website")) return { ok: true, message: "Thanks." }; // honeypot
  const parsed = schema.safeParse(Object.fromEntries(form));
  if (!parsed.success) return { message: parsed.error.issues[0].message };
  if (!configured) return { message: "This form is not connected yet, so nothing was sent." };
  const { error } = await (await db()).from("contact_messages").insert(parsed.data);
  return error ? { message: "We could not save that. Please try again." } : { ok: true, message: "Got it. Thank you." };
}

export async function saveGameScore(name: string, score: number) {
  const p = z.object({ name: z.string().trim().min(1).max(40), score: z.number().int().min(0).max(600) }).safeParse({ name, score });
  if (!p.success || !configured) return false;
  const { error } = await (await db()).from("game_scores").insert(p.data);
  return !error;
}
