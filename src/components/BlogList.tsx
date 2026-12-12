"use client";
import Link from "next/link";
import { useState } from "react";
import { fmt } from "@/lib/fmt";
import { CATEGORIES, ROLE_FILTERS, type Post } from "@/lib/posts";

const TINTS = ["var(--green)", "var(--violet)", "var(--yellow)", "var(--pink)", "var(--blue)", "var(--orange)"];

export default function BlogList({ posts, initial = "All" }: { posts: Omit<Post, "body">[]; initial?: string }) {
  const [cat, setCat] = useState(initial);
  const [role, setRole] = useState("All");
  const [q, setQ] = useState("");
  const list = posts.filter((p) => (cat === "All" || p.cat === cat) && (role === "All" || p.roles.includes(role)) && `${p.title} ${p.excerpt}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <div className="mb-[1.6em] flex flex-wrap gap-[.6em]">
        {["All", ...CATEGORIES].map((c) => <button type="button" key={c} aria-pressed={cat === c} onClick={() => setCat(c)} className={`rounded-full border-2 border-black px-[1.1em] py-[.5em] font-bold ${cat === c ? "bg-[var(--green)] shadow-[3px_3px_0_#000]" : ""}`}>{c}</button>)}
      </div>
      <div className="row mb-[2.5em]">
        <input className="field !w-[22em] max-w-full" placeholder="Search guides" aria-label="Search guides" value={q} onChange={(e) => setQ(e.target.value)} />
        <select className="field !w-auto" aria-label="Filter by role" value={role} onChange={(e) => setRole(e.target.value)}>{["All", ...ROLE_FILTERS].map((r) => <option key={r} value={r}>{r === "All" ? "All roles" : r}</option>)}</select>
      </div>
      <div className="grid3">
        {list.map((p, i) => (
          <Link key={p.slug} href={`/blog/${p.slug}`} className="flex flex-col overflow-hidden rounded-[1em] border border-black/10 transition hover:-translate-y-1 hover:shadow-[6px_8px_0_#000]">
            <div className="grid h-[11em] place-items-center" style={{ background: TINTS[i % TINTS.length] }}><span className="tag-sm bg-white">{p.cat}</span></div>
            <div className="flex flex-1 flex-col p-[1.8em]"><h3 className="text-[1.6em] leading-tight">{p.title}</h3><p className="mt-[.8em] flex-1">{p.excerpt}</p><p className="mt-[1.4em] text-[.85em] opacity-60">ReplyCoach · {fmt(p.date)}</p></div>
          </Link>
        ))}
      </div>
      {!list.length && <p className="lead">Nothing matches that yet. Try another filter.</p>}
    </>
  );
}
