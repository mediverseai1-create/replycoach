import type { Metadata } from "next";
import MessageForm from "@/components/MessageForm";
export const metadata: Metadata = { title: "Weekly session" };

export default function Weekly() {
  return (
    <>
      <section className="bg-[var(--primary)] py-[7em] text-center text-white"><div className="wrap"><h1 className="h-l">Join us for<br />group sessions</h1><p className="lead mx-auto mt-[1.4em] max-w-[30em]">A 30 minute small-group tour of the coach and Scout, with time for your questions. Ask for a place and we will email you the next dates.</p></div></section>
      <section className="sec"><div className="wrap grid2 items-start">
        <ul className="grid gap-[1em]">{["Learn where your emails can improve, and how.", "Understand every tool in the product.", "Work towards a score of 90 or above.", "Get your own questions answered."].map((t) => <li key={t} className="card !py-[1.6em] bg-[var(--gray)] body-l">✓ {t}</li>)}</ul>
        <div className="card bg-[var(--violet)]"><h2 className="h-m mb-[1em]">Save me a place</h2><MessageForm kind="session" button="Request a place" withName /></div>
      </div></section>
    </>
  );
}
