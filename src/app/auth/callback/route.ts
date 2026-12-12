import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/supabase";
import { configured, SITE_URL } from "@/lib/env";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const next = req.nextUrl.searchParams.get("next") === "/reset-password" ? "/reset-password" : "/app";
  if (configured && code) {
    const { error } = await (await db()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, SITE_URL));
  }
  return NextResponse.redirect(new URL("/login", SITE_URL));
}
