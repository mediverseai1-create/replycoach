import { NextResponse, type NextRequest } from "next/server";
import { db } from "@/lib/supabase";
import { originFor } from "@/lib/origin";
import { configured, SITE_URL } from "@/lib/env";

export async function GET(req: NextRequest) {
  const code = req.nextUrl.searchParams.get("code");
  const next = req.nextUrl.searchParams.get("next") === "/reset-password" ? "/reset-password" : "/app";
  const origin = originFor(SITE_URL, req.headers);
  if (configured && code) {
    const { error } = await (await db()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(next, origin));
  }
  return NextResponse.redirect(new URL("/login", origin));
}
