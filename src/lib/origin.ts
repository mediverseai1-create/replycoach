const LOCAL = /^(localhost|127\.0\.0\.1|\[::1\])(:\d+)?$/;

/**
 * The public address to put in sign-in links. A real NEXT_PUBLIC_SITE_URL wins.
 * If it is missing or still says localhost, use the host the visitor is on.
 * Supabase only follows redirect URLs on its allow list, so a forged Host header cannot redirect a user elsewhere.
 */
export function originFor(configured: string, headers: { get(name: string): string | null }) {
  const set = configured.replace(/\/+$/, "");
  if (set && !LOCAL.test(set.replace(/^https?:\/\//, ""))) return set;
  const host = (headers.get("x-forwarded-host") || headers.get("host") || "").split(",")[0].trim();
  if (!/^[a-z0-9.\-[\]:]+$/i.test(host)) return set || "http://localhost:3000";
  return `${LOCAL.test(host) ? "http" : "https"}://${host}`;
}
