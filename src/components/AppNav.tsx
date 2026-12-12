"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";

const LINKS = [["/app","Overview","▦"],["/app/coach","Email Coach","✓"],["/app/write","Write & personalise","✎"],["/app/history","History","↺"],["/app/templates","Templates","❏"],["/app/scout","Scout","✦"],["/app/insights","Insights","▲"],["/app/team","Team","☺"],["/app/billing","Billing","$"],["/app/settings","Settings","⚙"]];

export default function AppNav({ admin }: { admin: boolean }) {
  const path = usePathname();
  return (
    <nav aria-label="App" className="flex gap-1 overflow-x-auto md:flex-col">
      {[...LINKS, ...(admin ? [["/app/admin","Payments admin","★"]] : [])].map(([h, t, i]) => {
        const on = h === "/app" ? path === h : path.startsWith(h);
        return <Link key={h} href={h} aria-current={on ? "page" : undefined} className={`flex items-center gap-3 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-semibold ${on ? "bg-[var(--green)] text-black" : "text-white/85 hover:bg-white/10"}`}><span aria-hidden>{i}</span>{t}</Link>;
      })}
    </nav>
  );
}
