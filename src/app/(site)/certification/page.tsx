import type { Metadata } from "next";
import Link from "next/link";
import Quiz from "@/components/Quiz";
export const metadata: Metadata = { title: "Sales email certification" };

export default function Page() {
  return (
    <section className="sec bg-[var(--violet)]"><div className="wrap !max-w-[56em]">
      <h1 className="h-l">Sales email certification</h1>
      <p className="lead my-[1.4em]">Read the <Link className="underline" href="/playbook">playbook</Link>, then answer five questions. Four correct earns the certificate. Free.</p>
      <Quiz />
    </div></section>
  );
}
