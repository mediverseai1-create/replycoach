import type { Metadata } from "next";
import MessageForm from "@/components/MessageForm";
export const metadata: Metadata = { title: "Free access" };

export default function FreeAccess() {
  return (
    <section className="sec"><div className="wrap grid2 items-start">
      <div><h1 className="h-l">Free for students, job seekers and bootstrappers</h1>
        <ol className="body-l mt-[1.6em] grid gap-3"><li>1. Create a free account.</li><li>2. Send this form from the same email address.</li><li>3. Tell us which group you are in and what you are writing.</li><li>4. We review each request and reply by email.</li></ol></div>
      <div className="card bg-[var(--cream)]"><MessageForm kind="free-access" button="Request access" withName withMessage /></div>
    </div></section>
  );
}
