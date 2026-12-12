// Crawls a running server and reports any internal link that does not resolve.
const base = process.argv[2] || "http://localhost:3000";
const seen = new Map(), queue = ["/"];
while (queue.length) {
  const path = queue.shift();
  if (seen.has(path)) continue;
  const res = await fetch(base + path, { redirect: "manual" });
  seen.set(path, res.status);
  if (res.status !== 200) continue;
  if (!res.headers.get("content-type")?.includes("html")) continue;
  for (const [, href] of (await res.text()).matchAll(/<a [^>]*href="(\/[^"#?]*)/g)) if (!seen.has(href)) queue.push(href);
}
const bad = [...seen].filter(([, s]) => s !== 200 && s !== 307);
console.log(`${seen.size} paths checked, ${bad.length} broken`, bad, "redirects:", [...seen].filter(([, s]) => s === 307).map(([p]) => p));
process.exit(bad.length ? 1 : 0);
