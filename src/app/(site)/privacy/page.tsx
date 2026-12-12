import type { Metadata } from "next";
import Link from "next/link";
export const metadata: Metadata = { title: "Privacy & security" };

const ITEMS = [
  ["We don't connect to your inbox.", "ReplyCoach sees only what you paste, type or upload."],
  ["We don't store your card details.", "Payment happens on your payment provider's own page."],
  ["We don't see your password.", "Supabase Auth stores a secure hash, not the password."],
  ["We wall off every account.", "Row level security in the database stops one account reading another's records."],
  ["AI only when you ask.", "Text goes to Google's Gemini API only when you press an AI button."],
  ["You can delete your data.", "Remove emails, templates and leads in the app, or ask us to delete the account."],
];

export default function Privacy() {
  return (
    <section className="sec">
      <div className="wrap !max-w-[66em]">
        <h1 className="h-l">Privacy<br />+ Security</h1>
        <p className="lead mt-[1.4em]">Email is personal. We aim to hold as little as the job needs. The short version is below.</p>
        {ITEMS.map(([t, d], i) => <div key={t} className="mt-[3em] grid gap-[1em] border-t-2 border-black pt-[2em] min-[768px]:grid-cols-[8em_1fr]"><p className="h-m text-[var(--primary)]">0{i + 1}.</p><div><h2 className="h-m">{t}</h2><p className="body-l mt-[.6em]">{d}</p></div></div>)}
        <p className="lead mt-[3em]">More detail: <Link href="/privacy-policy" className="underline">privacy policy</Link> and <Link href="/terms" className="underline">terms of service</Link>.</p>
      </div>
    </section>
  );
}
