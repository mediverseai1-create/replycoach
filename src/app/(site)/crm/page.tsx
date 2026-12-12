import type { Metadata } from "next";
import Link from "next/link";
import { CardMock } from "@/components/Art";
export const metadata: Metadata = { title: "CRM enrichment" };

const ROWS: [string, string, string, string[]][] = [
  ["Stop hopping between sources", "Sellers need two answers: why this person, and why now. Keep your notes with the lead and Scout turns them into both, so selling time goes on selling.", "Why them · why now", ["Why them: owns onboarding", "Why now: team is growing"]],
  ["Warm up your cold calls", "Open a call with a reason. Each researched lead carries a short angle you can glance at before you dial.", "Call notes", ["Angle: ramp time", "Ask: how long until a first meeting?"]],
  ["Prioritise your accounts", "When the reasons are written down, the order is clearer. Export the results with scores and sort your list.", "Export", ["company, why_now, score", "Acme, hiring, 92"]],
];

export default function Crm() {
  return (
    <>
      <section className="bg-[radial-gradient(ellipse_at_top,#5318cc,#1b0a3d_70%)] py-[10em] text-center text-white">
        <div className="wrap">
          <h1 className="h-l mx-auto max-w-[12em]">Enrich your CRM with reasoned research</h1>
          <p className="lead mx-auto mt-[1.5em] max-w-[26em] font-bold">Scout filters and reasons through your lead data for you.</p>
          <p className="body-l mx-auto mt-[1em] max-w-[28em] opacity-85">Export a CSV from Salesforce, HubSpot or any CRM, enrich it here, and import the results back.</p>
          <Link href="/app/scout" className="btn btn-light mt-[2em]">Start building free</Link>
        </div>
      </section>
      <section className="sec">
        <div className="wrap grid gap-[6em]">
          {ROWS.map(([t, d, chip, lines], i) => (
            <div key={t} className="grid2 items-center">
              <div className={i % 2 ? "min-[768px]:order-2" : ""}><p className="font-extrabold">0{i + 1} /</p><h2 className="h-m mt-2">{t}</h2><p className="body-l mt-[1.2em] max-w-[28em]">{d}</p></div>
              <CardMock chip={chip} title={t} lines={lines} />
            </div>
          ))}
        </div>
      </section>
      <section className="sec bg-[var(--violet)] text-center">
        <div className="wrap">
          <h2 className="h-l">Want these insights in your CRM?</h2>
          <div className="row mt-[2em] justify-center"><Link href="/contact?topic=demo" className="btn btn-dark">Schedule a demo</Link><Link href="/signup" className="btn btn-light">Try free</Link><Link href="/help" className="btn btn-ghost">Learn about CSV import</Link></div>
        </div>
      </section>
    </>
  );
}
