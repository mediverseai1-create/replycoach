import type { Metadata } from "next";
import Link from "next/link";
import { CardMock, Envelope, Sparkle } from "@/components/Art";
export const metadata: Metadata = { title: "Scout, your AI outreach agent" };

function Block({ n, t, d, chip, lines }: { n: string; t: string; d: string; chip: string; lines: string[] }) {
  return (
    <div className="grid2 items-center">
      <div>
        <p className="font-extrabold text-[var(--lavender)]">{n}</p>
        <h3 className="h-m mt-2">{t}</h3>
        <p className="body-l mt-[1em] max-w-[26em] opacity-85">{d}</p>
        <Link href="/help" className="btn btn-ghost mt-[1.6em]">See how</Link>
      </div>
      <CardMock chip={chip} title={t} lines={lines} />
    </div>
  );
}

export default function Scout() {
  return (
    <div className="bg-[#1b0a3d] text-white">
      <section className="relative overflow-hidden bg-[radial-gradient(ellipse_at_top,#5318cc,#1b0a3d_70%)] py-[8em]">
        <div className="stars absolute inset-0" aria-hidden />
        <div className="wrap grid2 relative items-center">
          <div>
            <h1 className="h-xl">Hello,<br />I&apos;m Scout</h1>
            <p className="lead mt-[1.5em] max-w-[24em]">Your AI outreach agent. It works from the lead notes you supply and writes a personal, scored email for each person, ready for you to approve.</p>
            <Link href="/app/scout" className="btn btn-light mt-[2em]">Start building free</Link>
          </div>
          <Envelope className="float mx-auto w-[24em] max-w-full" />
        </div>
      </section>
      <section className="sec">
        <div className="wrap grid gap-[7em]">
          <div className="text-center"><h2 className="h-l">Want the deep dive?</h2><p className="lead mt-4">Scout is built to work like a careful rep.</p></div>
          <Block n="01 /" t="Upload your lead list" d="Import a CSV with names, roles, companies and whatever you already know about each person. Exports from most CRMs work." chip="Leads" lines={["name, email, title, company, notes", "Sam Lee, sam@example.com, VP Sales, Acme, hiring 4 reps"]} />
          <Block n="02 /" t="Train your agent" d="Describe what you sell and the proof you can stand behind. Scout is told to use only the claims you have written down." chip="Training" lines={["What we offer", "Proof we can point to", "Who it helps"]} />
          <Block n="03 /" t="Give it instructions" d="Talk to it as you would to a new rep: tone, length, what to avoid and how to ask." chip="Instructions" lines={["Keep it under 80 words.", "Never mention pricing.", "End with a yes or no question."]} />
        </div>
      </section>
      <section className="sec bg-[var(--primary)] text-center">
        <div className="wrap">
          <h2 className="h-l">Scout scales what works in your emails</h2>
          <p className="lead mx-auto mt-4 max-w-[32em]">Every draft goes through the same checks as the Email Coach, so you can see the weak ones before you send.</p>
          <Link href="/signup" className="btn btn-green mt-[2em]"><Sparkle color="#000" /> Start building free</Link>
        </div>
      </section>
      <section className="sec">
        <div className="wrap">
          <h2 className="h-l text-center">Focused research</h2>
          <p className="lead mt-4 text-center">Scout organises what you know into three parts.</p>
          <div className="grid3 mt-[4em]">
            {[["The prospect", "Role, priorities and what they have said, drawn from your notes."], ["The company", "What it does, who it serves and what is changing, as far as your data says."], ["The angle", "Why them, why now, and which of your proof points fits."]].map(([t, d]) => <div key={t} className="card bg-white/10"><h3 className="h-m">{t}</h3><p className="body-l mt-[1em] opacity-85">{d}</p></div>)}
          </div>
          <p className="mt-[2em] text-center opacity-70">Scout does not browse the web or your inbox, and it does not send email. It reasons over the data you upload and says when that is thin.</p>
        </div>
      </section>
      <section className="sec bg-[radial-gradient(ellipse_at_bottom,#5318cc,#1b0a3d_70%)]">
        <div className="wrap grid2 items-center">
          <div><h2 className="h-l">Reasoning before writing</h2><p className="body-l mt-[1.5em] max-w-[28em]">Anyone can pile up data. Scout first picks the one fact that matters, explains why, then writes.</p><Link href="/crm" className="btn btn-light mt-[2em]">Enrich your CRM</Link></div>
          <CardMock chip="Reasoning" title="Why this angle" lines={["Fact used: hiring four reps", "Why now: ramp time matters", "Ask: would an example help?"]} />
        </div>
      </section>
      <section id="pricing" className="sec scroll-mt-[5em] text-center">
        <div className="wrap">
          <h2 className="h-l">Pricing</h2>
          <p className="lead mt-4">Scout is part of every ReplyCoach plan.</p>
          <div className="grid3 mt-[3em] text-black">
            {[["Build for free", "$0", "5 leads a month on Basic"], ["Starter", "$27", "50 leads a month, billed yearly"], ["Pro and Team", "$45+", "1,000 leads a month per person"]].map(([t, p, d]) => <div key={t} className="card bg-white"><p className="font-extrabold text-[var(--primary)]">{t}</p><p className="display my-4 text-[5em]">{p}</p><p>{d}</p></div>)}
          </div>
          <div className="row mt-[2.5em] justify-center"><Link href="/signup" className="btn btn-green">Start building free</Link><Link href="/contact?topic=demo" className="btn btn-ghost">Talk to sales</Link></div>
        </div>
      </section>
    </div>
  );
}
