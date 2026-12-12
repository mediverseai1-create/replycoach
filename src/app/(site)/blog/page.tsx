import type { Metadata } from "next";
import Link from "next/link";
import BlogList from "@/components/BlogList";
import { POSTS } from "@/lib/posts";
export const metadata: Metadata = { title: "Blog & guides" };

export default function Blog() {
  const metas = POSTS.map(({ body: _, ...m }) => m);
  const featured = ["score-explained", "cold-email-basics", "personalisation-mistakes"].map((s) => POSTS.find((p) => p.slug === s)!);
  return (
    <section className="sec !pt-[4em]">
      <div className="wrap">
        <h1 className="h-l">ReplyCoach Library ✉️</h1>
        <div className="grid3 my-[3em]">{featured.map((p, i) => <Link key={p.slug} href={`/blog/${p.slug}`} className="card min-h-[15em] transition hover:-translate-y-1" style={{ background: ["var(--green)", "var(--violet)", "var(--yellow)"][i] }}><span className="tag-sm bg-white">{p.cat}</span><h2 className="mt-[1.4em] text-[1.8em] leading-tight">{p.title}</h2></Link>)}</div>
        <h2 className="h-m mb-[1em]">Latest</h2>
        <BlogList posts={metas} />
      </div>
    </section>
  );
}
