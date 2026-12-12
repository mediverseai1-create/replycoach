import type { Metadata } from "next";
import Link from "next/link";
import BlogList from "@/components/BlogList";
import { POSTS } from "@/lib/posts";
export const metadata: Metadata = { title: "Help library" };

export default function Help() {
  return (
    <section className="sec !pt-[4em]">
      <div className="wrap">
        <h1 className="h-l">Help library</h1>
        <p className="lead my-[1.4em]">Answers about the product. Still stuck? <Link href="/contact" className="font-bold underline">Write to us</Link>.</p>
        <BlogList posts={POSTS.map(({ body: _, ...m }) => m)} initial="Product help" />
      </div>
    </section>
  );
}
