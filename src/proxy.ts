import { createServerClient } from "@supabase/ssr";
import { NextResponse, type NextRequest } from "next/server";
import { configured, SUPABASE_KEY, SUPABASE_URL } from "./lib/env";

// Refreshes the session cookie and protects /app.
export async function proxy(req: NextRequest) {
  const toLogin = () => {
    const url = req.nextUrl.clone();
    url.pathname = "/login"; url.search = `?next=${encodeURIComponent(req.nextUrl.pathname)}`;
    return NextResponse.redirect(url);
  };
  if (!configured) return toLogin();
  let res = NextResponse.next({ request: req });
  const supabase = createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => req.cookies.getAll(),
      setAll: (list) => {
        list.forEach((c) => req.cookies.set(c.name, c.value));
        res = NextResponse.next({ request: req });
        list.forEach((c) => res.cookies.set(c.name, c.value, c.options));
      },
    },
  });
  const { data: { user } } = await supabase.auth.getUser();
  return user ? res : toLogin();
}
export const config = { matcher: ["/app/:path*"] };
