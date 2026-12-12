import type { Metadata } from "next";
import MessageForm from "@/components/MessageForm";
export const metadata: Metadata = { title: "The Reply Letter" };

export default function Letter() {
  return (
    <section className="sec bg-[var(--violet)]"><div className="wrap grid2 items-center">
      <div><h1 className="h-l">The Reply Letter</h1><p className="lead my-[1.4em] max-w-[24em]">Useful reading about email, without the padding.</p><MessageForm kind="newsletter" button="Sign up" inline /></div>
      <div className="card border-2 border-black bg-white shadow-[8px_10px_0_#000]"><h2 className="h-m">An email you will want to open</h2>{["One writing habit to try", "A before-and-after rewrite", "Guides worth your time", "Under five minutes to read"].map((t) => <p key={t} className="body-l mt-[1em] rounded-xl bg-[var(--gray)] p-[1em]">{t}</p>)}</div>
    </div></section>
  );
}
