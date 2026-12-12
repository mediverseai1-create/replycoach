import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Prose from "@/components/Prose";
import { fmt } from "@/lib/fmt";
import { POSTS } from "@/lib/posts";

type P = { params: Promise<{ slug: string }> };
const find = async (p: P["params"]) => { const { slug } = await p; return POSTS.find((x) => x.slug === slug); };
export async function generateMetadata({ params }: P): Promise<Metadata> { const post = await find(params); return { title: post?.title, description: post?.excerpt }; }

export default async function PostPage({ params }: P) {
  const post = await find(params);
  if (!post) notFound();
  const more = POSTS.filter((p) => p.cat === post.cat && p.slug !== post.slug).slice(0, 3);
  return (
    <article className="sec !pt-[4em]">
      <div className="wrap !max-w-[60em]">
        <Link href="/blog" className="font-bold text-[var(--primary)]">← All guides</Link>
        <p className="mt-[2em]"><span className="tag-sm bg-[var(--green)]">{post.cat}</span></p>
        <h1 className="h-m my-[.6em]">{post.title}</h1>
        <p className="mb-[2em] opacity-60">ReplyCoach · {fmt(post.date)}</p>
        <Prose text={post.body} />
        <div className="card mt-[4em] bg-[var(--violet)]"><h2 className="h-m">Score your next email</h2><Link href="/signup" className="btn btn-dark mt-[1em]">Start free</Link></div>
        {more.length > 0 && <div className="mt-[3em]"><h2 className="text-[1.6em]">Keep reading</h2>{more.map((m) => <Link key={m.slug} href={`/blog/${m.slug}`} className="mt-2 block underline">{m.title}</Link>)}</div>}
      </div>
    </article>
  );
}
