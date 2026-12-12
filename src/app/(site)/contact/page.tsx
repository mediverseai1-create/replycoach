import type { Metadata } from "next";
import MessageForm from "@/components/MessageForm";
export const metadata: Metadata = { title: "Contact" };

export default async function Contact({ searchParams }: { searchParams: Promise<{ topic?: string }> }) {
  const demo = (await searchParams).topic === "demo";
  return (
    <section className="sec"><div className="wrap grid2 items-start">
      <div><h1 className="h-l">{demo ? "Book a team demo" : "Talk to us"}</h1><p className="lead mt-[1.4em] max-w-[24em]">{demo ? "Tell us about your team, how many people write outbound email and what you want to improve." : "Questions about the product, billing or your data. We reply by email."}</p></div>
      <div className="card bg-[var(--violet)]"><MessageForm kind={demo ? "demo" : "contact"} button={demo ? "Request demo" : "Send message"} withName withMessage /></div>
    </div></section>
  );
}
