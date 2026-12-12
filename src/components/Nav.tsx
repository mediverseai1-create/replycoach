"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Logo } from "./Art";

const MENUS = [
  { label: "Product", groups: [
    { title: "The Email Coach", links: [["Coach overview","/coach"],["Pricing","/coach#pricing"],["For sellers","/for/sellers"],["For leaders","/for/leaders"],["For anyone","/for/anyone"]] },
    { title: "Scout", links: [["Your AI outreach agent","/scout"],["CRM enrichment","/crm"],["Scout pricing","/scout#pricing"]] },
  ] },
  { label: "Resources", groups: [
    { title: "Learn", links: [["Blog & guides","/blog"],["The playbook","/playbook"],["Email certification","/certification"],["Weekly session","/weekly"],["Newsletter","/letter"]] },
  ] },
  { label: "Support", groups: [
    { title: "Help", links: [["Help library","/help"],["Contact","/contact"],["Free access","/free-access"],["Privacy & security","/privacy"]] },
  ] },
];
const DARK = ["/", "/coach", "/scout", "/crm"];

export default function Nav() {
  const path = usePathname();
  const [open, setOpen] = useState<string | null>(null);
  const [mobile, setMobile] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const f = () => setScrolled(window.scrollY > 40);
    f(); window.addEventListener("scroll", f, { passive: true });
    return () => window.removeEventListener("scroll", f);
  }, []);
  const light = DARK.includes(path) && !scrolled && !mobile;
  return (
    <header onKeyDown={(e) => e.key === "Escape" && setOpen(null)} className={`sticky top-0 z-50 transition-colors ${light ? "text-white" : "bg-white text-black shadow-sm"} ${DARK.includes(path) && !scrolled && !mobile ? (path === "/scout" || path === "/crm" ? "bg-[#1b0a3d]" : "bg-[var(--primary)]") : ""}`}>
      <nav className="wrap flex h-[5.4em] items-center gap-[2.4em]" aria-label="Main">
        <Link href="/" className={`text-[1.1em] ${light ? "" : "text-[var(--primary)]"}`} aria-label="ReplyCoach home"><Logo/></Link>
        <ul className="hidden items-center gap-[1.8em] font-medium min-[992px]:flex">
          {MENUS.map((m) => (
            <li key={m.label} className="relative" onMouseEnter={() => setOpen(m.label)} onMouseLeave={() => setOpen(null)}>
              <button type="button" className="py-4" aria-expanded={open === m.label} onClick={() => setOpen(open === m.label ? null : m.label)}>{m.label} <span aria-hidden>⌄</span></button>
              {open === m.label && (
                <div className="absolute left-0 top-full flex gap-8 rounded-[1em] border border-black/10 bg-white p-[1.6em] text-black shadow-2xl">
                  {m.groups.map((g) => (
                    <div key={g.title} className="min-w-[13em]">
                      <p className="mb-2 text-[.8em] font-extrabold uppercase tracking-wider text-[var(--primary)]">{g.title}</p>
                      {g.links.map(([t, h]) => <Link key={h} href={h} className="block rounded-lg px-2 py-2 hover:bg-[var(--violet)]">{t}</Link>)}
                    </div>
                  ))}
                </div>
              )}
            </li>
          ))}
        </ul>
        <div className="ml-auto hidden items-center gap-[1.4em] min-[992px]:flex">
          <Link href="/login" className="font-medium">Sign in</Link>
          <Link href="/contact?topic=demo" className="font-medium">Team demo</Link>
          <Link href="/signup" className="btn btn-ghost !px-[1em] !py-[.7em]">Start free</Link>
        </div>
        <button type="button" className="ml-auto text-[2em] min-[992px]:hidden" aria-label="Menu" aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? "✕" : "☰"}</button>
      </nav>
      {mobile && (
        <div className="h-[calc(100dvh-5.4em)] overflow-y-auto bg-white px-6 pb-10 text-[1.3em] text-black min-[992px]:hidden">
          {MENUS.flatMap((m) => m.groups).map((g) => (
            <details key={g.title} className="border-b py-3"><summary className="font-bold">{g.title}</summary>
              {g.links.map(([t, h]) => <Link key={h} href={h} onClick={() => setMobile(false)} className="block py-2 pl-3">{t}</Link>)}
            </details>
          ))}
          <div className="row mt-6"><Link href="/login" className="btn btn-light">Sign in</Link><Link href="/signup" className="btn btn-primary">Start free</Link></div>
        </div>
      )}
    </header>
  );
}
